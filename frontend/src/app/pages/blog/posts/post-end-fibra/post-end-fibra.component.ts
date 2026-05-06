import { Component, AfterViewInit, ElementRef, HostListener, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-post-end-fibra',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './post-end-fibra.component.html',
  styleUrls: ['../../blog-post/blog-post.component.scss']
})
export class PostEndFibraComponent implements OnInit, AfterViewInit {
  readProgress: string = '0%';

  constructor(
    private titleService: Title,
    private metaService: Meta,
    private el: ElementRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.titleService.setTitle('Métodos de ensayos no destructivos en estructuras aeronáuticas de fibra de carbono | INGECONSULT');
    this.metaService.updateTag({ name: 'description', content: 'Análisis técnico de métodos de ensayos no destructivos en estructuras aeronáuticas de fibra de carbono: ultrasonido, termografía, shearography, rayos X, CT, métodos no contacto, SHM y criterios de selección para aeronaves.' });
    this.metaService.updateTag({ name: 'keywords', content: 'ensayos no destructivos fibra de carbono, NDT CFRP aeronáutica, ultrasonido compuestos, termografía CFRP, shearography aeronáutica, rayos X compuestos, SHM compuestos, FAA AC 20-107B, INGECONSULT' });
    this.metaService.updateTag({ name: 'author', content: 'INGECONSULT — Ingeniería, Tecnología e Innovación' });
    this.metaService.updateTag({ name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large' });

    this.metaService.updateTag({ property: 'og:type', content: 'article' });
    this.metaService.updateTag({ property: 'og:title', content: 'Métodos de ensayos no destructivos en estructuras aeronáuticas de fibra de carbono' });
    this.metaService.updateTag({ property: 'og:description', content: 'Análisis técnico de métodos de ensayos no destructivos en estructuras aeronáuticas de fibra de carbono: ultrasonido, termografía, shearography, rayos X, CT, métodos no contacto, SHM y criterios de selección para aeronaves.' });
    this.metaService.updateTag({ property: 'og:url', content: 'https://ingeconsult.com/blog/metodos-end-estructuras-aeronauticas-fibra-carbono/' });
    this.metaService.updateTag({ property: 'og:site_name', content: 'INGECONSULT' });
    this.metaService.updateTag({ property: 'og:locale', content: 'es_VE' });
    this.metaService.updateTag({ property: 'article:published_time', content: '2026-03-26T08:00:00-04:00' });
    this.metaService.updateTag({ property: 'article:author', content: 'INGECONSULT' });
    this.metaService.updateTag({ property: 'article:section', content: 'Mantenimiento Aeronáutico y Materiales Compuestos' });

    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:title', content: 'Métodos de ensayos no destructivos en estructuras aeronáuticas de fibra de carbono' });
    this.metaService.updateTag({ name: 'twitter:description', content: 'Análisis técnico de métodos de ensayos no destructivos en estructuras aeronáuticas de fibra de carbono: ultrasonido, termografía, shearography, rayos X, CT, métodos no contacto, SHM y criterios de selección para aeronaves.' });
    this.metaService.updateTag({ name: 'twitter:site', content: '@INGECONSULT1975' });
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const anchors = this.el.nativeElement.querySelectorAll('a[href^="#"]');
      anchors.forEach((anchor: any) => {
        anchor.addEventListener('click', (e: Event) => {
          e.preventDefault();
          const targetElement = this.el.nativeElement.querySelector(anchor.getAttribute('href'));
          if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });

      const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).style.opacity = '1';
            (e.target as HTMLElement).style.transform = 'translateY(0)';
          }
        });
      }, { threshold: 0.1 });

      const faders = this.el.nativeElement.querySelectorAll('h2, .stat-card, .tech-card, .answer-box');
      faders.forEach((el: HTMLElement) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
      });
    }
  }

  @HostListener('window:scroll', ['$event'])
  onScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      const el = document.documentElement;
      const scrolled = el.scrollTop || document.body.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      const pct = Math.round((scrolled / total) * 100);
      this.readProgress = pct + '%';
    }
  }
}
