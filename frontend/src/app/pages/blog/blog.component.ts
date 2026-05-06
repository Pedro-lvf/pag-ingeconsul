import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID, ElementRef, ViewChild } from '@angular/core';
import { CommonModule, isPlatformBrowser, ViewportScroller } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

// Importación de componentes de artículos para el sistema de expansión
import { PostIsoAutomatizacionesComponent } from './posts/post-iso-automatizaciones/post-iso-automatizaciones.component';
import { PostEndFibraComponent } from './posts/post-end-fibra/post-end-fibra.component';
import { PostAgentesIaComponent } from './posts/post-agentes-ia/post-agentes-ia.component';
import { BlogPostComponent as OriginalBlogPostComponent } from './blog-post/blog-post.component';

interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  tags: string[];
  image: string;
  slug: string;
  category: string;
  author: string;
  timestamp: Date;
}

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    FormsModule,
    PostIsoAutomatizacionesComponent,
    PostEndFibraComponent,
    PostAgentesIaComponent,
    OriginalBlogPostComponent
  ],
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss']
})
export class BlogComponent implements OnInit, OnDestroy {
  @ViewChild('explorerSection') explorerSection!: ElementRef;
  @ViewChild('articleDetail') articleDetail!: ElementRef;

  // Estados de Carrusel
  recentIndex = 0;
  popularIndex = 0;
  itemsPerView = 3;
  private recentTimer: any;
  private popularTimer: any;
  private readonly AUTO_SLIDE_DELAY = 8000;

  // Estados de Filtrado y Búsqueda
  searchQuery: string = '';
  selectedCategory: string = 'Todas';
  selectedTag: string = 'Todas';
  selectedAuthor: string = 'Todos';
  
  // Filtros de Fecha
  filterMode: 'dia' | 'periodo' | 'none' = 'none';
  selectedDate: string = '';
  dateFrom: string = '';
  dateTo: string = '';

  // Artículo Activo (Expansión)
  activePost: BlogPost | null = null;

  // Listas Dinámicas para Filtros
  allCategories: string[] = ['Todas'];
  allTags: string[] = ['Todas'];
  allAuthors: string[] = ['Todos'];

  // Datos de los artículos
  allPosts: BlogPost[] = [
    { 
      id: '1', 
      title: 'Agentes de IA para consultoría industrial y de ingeniería', 
      date: '26 Mar 2026', 
      timestamp: new Date(2026, 2, 26),
      readTime: '16 min', 
      tags: ['IA', 'Ingeniería', 'Automatización'], 
      image: '/blog/agentes_ia_consultoria_industrial.png', 
      slug: 'agentes-ia-consultoria-industrial-ingenieria',
      category: 'Tecnología',
      author: 'Ing. Pedro Villalba'
    },
    { 
      id: '2', 
      title: 'Métodos de ensayos no destructivos en estructuras aeronáuticas de fibra de carbono', 
      date: '25 Mar 2026', 
      timestamp: new Date(2026, 2, 25),
      readTime: '14 min', 
      tags: ['END', 'Fibra de Carbono', 'Aeronáutica'], 
      image: '/blog/fibra_carbono_aeronautica.png', 
      slug: 'metodos-end-estructuras-aeronauticas-fibra-carbono',
      category: 'Ensayos No Destructivos',
      author: 'Ing. Pedro Villalba'
    },
    { 
      id: '3', 
      title: 'Automatizaciones para certificación y verificación de calidad en ISO 9001, 14001 y 45001', 
      date: '24 Mar 2026', 
      timestamp: new Date(2026, 2, 24),
      readTime: '13 min', 
      tags: ['ISO', 'Calidad', 'Gestión'], 
      image: '/blog/automatizaciones_iso_integrado.png', 
      slug: 'automatizaciones-certificacion-calidad-iso-9001-14001-45001',
      category: 'Sistemas Integrados',
      author: 'Ing. Pedro Villalba'
    },
    { 
      id: '4', 
      title: 'Ensayos No Destructivos en Aviación: IA, Big Data y Gemelos Digitales', 
      date: '21 Mar 2026', 
      timestamp: new Date(2026, 2, 21),
      readTime: '14 min', 
      tags: ['Aviación', 'IA', 'Gemelos Digitales', 'END'], 
      image: '/blog/ensayos_no_destructivos_en_aviacion.png', 
      slug: 'ensayos-no-destructivos-aviacion-inteligencia-artificial',
      category: 'Innovación',
      author: 'Ing. Pedro Villalba'
    }
  ];

  recentPosts: BlogPost[] = [];
  popularPosts: BlogPost[] = [];
  filteredPosts: BlogPost[] = [];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private viewportScroller: ViewportScroller
  ) {}

  ngOnInit(): void {
    // Inicializar listas de carrusel (los 3 más recientes y populares)
    this.recentPosts = [...this.allPosts].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()).slice(0, 4);
    this.popularPosts = [...this.allPosts].slice(0, 4); 
    this.filteredPosts = [...this.allPosts];

    // Extraer filtros dinámicamente
    this.extractFilterOptions();

    if (isPlatformBrowser(this.platformId)) {
      this.checkResponsive();
      this.startAutoSlide();
      window.addEventListener('resize', () => this.checkResponsive());
    }
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  extractFilterOptions() {
    const cats = new Set<string>();
    const tags = new Set<string>();
    const authors = new Set<string>();

    this.allPosts.forEach(post => {
      cats.add(post.category);
      authors.add(post.author);
      post.tags.forEach(t => tags.add(t));
    });

    this.allCategories = ['Todas', ...Array.from(cats).sort()];
    this.allTags = ['Todas', ...Array.from(tags).sort()];
    this.allAuthors = ['Todos', ...Array.from(authors).sort()];
  }

  // Lógica de Filtrado en Tiempo Real
  applyFilters() {
    this.filteredPosts = this.allPosts.filter(post => {
      // 1. Búsqueda por Texto
      const matchesSearch = this.searchQuery === '' || 
        post.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        post.category.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        post.tags.some(t => t.toLowerCase().includes(this.searchQuery.toLowerCase()));

      // 2. Dropdowns
      const matchesCategory = this.selectedCategory === 'Todas' || post.category === this.selectedCategory;
      const matchesTag = this.selectedTag === 'Todas' || post.tags.includes(this.selectedTag);
      const matchesAuthor = this.selectedAuthor === 'Todos' || post.author === this.selectedAuthor;

      // 3. Fechas
      let matchesDate = true;
      if (this.filterMode === 'dia' && this.selectedDate) {
        const sel = new Date(this.selectedDate);
        matchesDate = post.timestamp.toDateString() === sel.toDateString();
      } else if (this.filterMode === 'periodo' && this.dateFrom && this.dateTo) {
        const from = new Date(this.dateFrom);
        const to = new Date(this.dateTo);
        matchesDate = post.timestamp >= from && post.timestamp <= to;
      }

      return matchesSearch && matchesCategory && matchesTag && matchesAuthor && matchesDate;
    });
  }

  resetFilters() {
    this.searchQuery = '';
    this.selectedCategory = 'Todas';
    this.selectedTag = 'Todas';
    this.selectedAuthor = 'Todos';
    this.filterMode = 'none';
    this.applyFilters();
  }

  // Selección y Expansión de Artículo
  selectPost(post: BlogPost) {
    if (this.activePost?.id === post.id) {
      this.activePost = null;
    } else {
      this.activePost = post;
      // Scroll suave hacia el detalle expandido
      setTimeout(() => {
        if (this.articleDetail) {
          const yOffset = -100;
          const element = this.articleDetail.nativeElement;
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 100);
    }
  }

  closePost() {
    this.activePost = null;
    // Volver a la sección explorer
    if (this.explorerSection) {
      this.explorerSection.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Auxiliares para el contador x-y de z
  get startResult(): number {
    return this.filteredPosts.length > 0 ? 1 : 0;
  }
  
  get endResult(): number {
    return this.filteredPosts.length;
  }

  // --- Lógica del Carrusel (Existente) ---
  checkResponsive() {
    if (isPlatformBrowser(this.platformId)) {
      if (window.innerWidth < 768) this.itemsPerView = 1;
      else if (window.innerWidth < 1024) this.itemsPerView = 2;
      else this.itemsPerView = 3;
    }
  }

  startAutoSlide(): void {
    if (isPlatformBrowser(this.platformId)) {
      if (this.recentPosts.length > this.itemsPerView) {
        this.recentTimer = setInterval(() => this.nextRecent(), this.AUTO_SLIDE_DELAY);
      }
      if (this.popularPosts.length > this.itemsPerView) {
        this.popularTimer = setInterval(() => this.nextPopular(), this.AUTO_SLIDE_DELAY);
      }
    }
  }

  stopAutoSlide(): void {
    if (this.recentTimer) clearInterval(this.recentTimer);
    if (this.popularTimer) clearInterval(this.popularTimer);
  }

  pauseAutoSlide(): void { this.stopAutoSlide(); }
  resumeAutoSlide(): void { this.startAutoSlide(); }

  nextRecent(): void {
    if (this.recentPosts.length <= this.itemsPerView) return;
    this.recentIndex = (this.recentIndex + 1) % (this.recentPosts.length - this.itemsPerView + 1);
  }
  prevRecent(): void {
    if (this.recentPosts.length <= this.itemsPerView) return;
    this.recentIndex = (this.recentIndex - 1 + (this.recentPosts.length - this.itemsPerView + 1)) % (this.recentPosts.length - this.itemsPerView + 1);
  }

  nextPopular(): void {
    if (this.popularPosts.length <= this.itemsPerView) return;
    this.popularIndex = (this.popularIndex + 1) % (this.popularPosts.length - this.itemsPerView + 1);
  }
  prevPopular(): void {
    if (this.popularPosts.length <= this.itemsPerView) return;
    this.popularIndex = (this.popularIndex - 1 + (this.popularPosts.length - this.itemsPerView + 1)) % (this.popularPosts.length - this.itemsPerView + 1);
  }

  // --- Boletín Técnico (Newsletter) ---
  newsletterEmail: string = '';
  newsletterConsent: boolean = false;
  reCaptchaPassed: boolean = false;

  get isNewsletterValid(): boolean {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailPattern.test(this.newsletterEmail) && this.newsletterConsent && this.reCaptchaPassed;
  }

  submitNewsletter() {
    if (this.isNewsletterValid) {
      console.log('Suscripción exitosa:', this.newsletterEmail);
      alert('¡Gracias por suscribirte al Boletín Técnico de Inge Consult!');
      this.newsletterEmail = '';
      this.newsletterConsent = false;
      this.reCaptchaPassed = false;
    }
  }
}
