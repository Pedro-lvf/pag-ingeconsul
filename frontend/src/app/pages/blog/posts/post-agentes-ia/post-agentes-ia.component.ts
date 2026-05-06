import { Component, AfterViewInit, ElementRef, HostListener, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-post-agentes-ia',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './post-agentes-ia.component.html',
  styleUrls: ['../../blog-post/blog-post.component.scss']
})
export class PostAgentesIaComponent implements OnInit, AfterViewInit {
  readProgress: string = '0%';

  constructor(
    private titleService: Title,
    private metaService: Meta,
    private el: ElementRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.titleService.setTitle('Agentes de IA para consultoría industrial y de ingeniería | INGECONSULT');
    this.metaService.updateTag({ name: 'description', content: 'Análisis técnico sobre agentes de IA y sus aplicaciones en consultoría industrial y de ingeniería: arquitectura agentic, casos de uso, riesgos, gobernanza, automatización y mejores prácticas de implementación.' });
    this.metaService.updateTag({ name: 'keywords', content: 'agentes de IA, agentic AI, consultoría industrial, consultoría de ingeniería, agentes de inteligencia artificial, automatización industrial, multiagente, workflows agentic, gobernanza de IA, INGECONSULT' });
    this.metaService.updateTag({ name: 'author', content: 'INGECONSULT — Ingeniería, Tecnología e Innovación' });
    this.metaService.updateTag({ name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large' });

    this.metaService.updateTag({ property: 'og:type', content: 'article' });
    this.metaService.updateTag({ property: 'og:title', content: 'Agentes de IA para consultoría industrial y de ingeniería' });
    this.metaService.updateTag({ property: 'og:description', content: 'Análisis técnico sobre agentes de IA y sus aplicaciones en consultoría industrial y de ingeniería.' });
    this.metaService.updateTag({ property: 'og:url', content: 'https://ingeconsult.com/blog/agentes-ia-consultoria-industrial-ingenieria/' });
    this.metaService.updateTag({ property: 'og:site_name', content: 'INGECONSULT' });
    this.metaService.updateTag({ property: 'og:locale', content: 'es_VE' });
    this.metaService.updateTag({ property: 'article:published_time', content: '2026-03-26T08:00:00-04:00' });
    this.metaService.updateTag({ property: 'article:author', content: 'INGECONSULT' });
    this.metaService.updateTag({ property: 'article:section', content: 'Transformación Digital e Ingeniería' });

    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:title', content: 'Agentes de IA en consultoría | INGECONSULT' });
    this.metaService.updateTag({ name: 'twitter:description', content: 'Análisis técnico sobre agentes de IA y sus aplicaciones en consultoría industrial y de ingeniería.' });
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
