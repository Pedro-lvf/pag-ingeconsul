import { Component, AfterViewInit, ElementRef, HostListener, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-blog-post',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './blog-post.component.html',
  styleUrls: ['./blog-post.component.scss']
})
export class BlogPostComponent implements OnInit, AfterViewInit {
  readProgress: string = '0%';

  constructor(
    private titleService: Title,
    private metaService: Meta,
    private el: ElementRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    // Inject SEO Meta Tags natively via Angular Platform Services
    this.titleService.setTitle('Ensayos No Destructivos en Aviación: IA, Big Data y Gemelos Digitales | INGECONSULT');
    this.metaService.updateTag({ name: 'description', content: 'Los Ensayos No Destructivos (END) en aviación evolucionan con Inteligencia Artificial, Machine Learning, Big Data y Gemelos Digitales. Descubre cómo estas tecnologías disruptivas transforman la inspección aeronáutica y el mantenimiento predictivo.' });
    this.metaService.updateTag({ name: 'keywords', content: 'ensayos no destructivos aviación, END inteligencia artificial, NDT machine learning, gemelos digitales mantenimiento aeronáutico, big data inspección aeronáutica, mantenimiento predictivo IA, inspección no destructiva aeronaves, ultrasonido IA aviación, INGECONSULT' });
    this.metaService.updateTag({ name: 'author', content: 'INGECONSULT — Ingeniería, Tecnología e Innovación' });
    this.metaService.updateTag({ name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large' });

    // Open Graph
    this.metaService.updateTag({ property: 'og:type', content: 'article' });
    this.metaService.updateTag({ property: 'og:title', content: 'Ensayos No Destructivos en Aviación: IA, Big Data y Gemelos Digitales' });
    this.metaService.updateTag({ property: 'og:description', content: 'Cómo la Inteligencia Artificial, el Machine Learning y los Gemelos Digitales están revolucionando los END en la industria aeronáutica. Análisis técnico por INGECONSULT.' });
    this.metaService.updateTag({ property: 'og:url', content: 'https://ingeconsult.com/blog/ensayos-no-destructivos-aviacion-inteligencia-artificial/' });
    this.metaService.updateTag({ property: 'og:site_name', content: 'INGECONSULT' });
    this.metaService.updateTag({ property: 'og:locale', content: 'es_VE' });
    this.metaService.updateTag({ property: 'article:published_time', content: '2026-03-21T08:00:00-04:00' });
    this.metaService.updateTag({ property: 'article:author', content: 'INGECONSULT' });
    this.metaService.updateTag({ property: 'article:section', content: 'Mantenimiento Aeronáutico' });
    this.metaService.updateTag({ property: 'article:tag', content: 'END, NDT, Inteligencia Artificial, Aviación, Machine Learning, Gemelos Digitales' });

    // Twitter Card
    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:title', content: 'END en Aviación + IA: La Revolución de la Inspección Aeronáutica' });
    this.metaService.updateTag({ name: 'twitter:description', content: 'INGECONSULT analiza cómo la IA, Big Data y Gemelos Digitales transforman los Ensayos No Destructivos en la aviación moderna.' });
    this.metaService.updateTag({ name: 'twitter:site', content: '@INGECONSULT1975' });
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Smooth Scroll Logic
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

      // Fade In Observer Logic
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
