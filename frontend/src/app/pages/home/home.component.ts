import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';

interface SwiperSlide {
  image: string;
  title: string;
  subtitle: string;
}

interface TeamMember {
  name: string;
  role: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, OnDestroy {
  slides: SwiperSlide[] = [
    {
      image: 'assets/carousel/slide1.png',
      title: 'Impulsamos tu negocio',
      subtitle: 'Estrategias que generan resultados con visión de futuro.'
    },
    {
      image: 'assets/carousel/slide2.png',
      title: 'Esfuerzo y Dedicación',
      subtitle: 'Soluciones integrales para la industria y la educación.'
    },
    {
      image: 'assets/carousel/slide3.png',
      title: 'Vanguardia Tecnológica',
      subtitle: 'Innovación constante en consultoría e ingeniería.'
    },
    {
      image: 'assets/carousel/slide4.png',
      title: 'Crecimiento Estratégico',
      subtitle: 'Conectamos tus desafíos con el éxito empresarial.'
    }
  ];

  currentSlide = 0;
  showFullAbout = false;
  private intervalId: any;

  // Datos de Equipo de Trabajo
  currentTeamIndex = 0;
  teamMembers: TeamMember[] = [
    {
      name: 'Ing. Carlos Méndez',
      role: 'Especialista en END Nivel III',
      description: 'Líder técnico con más de 15 años en el sector industrial. Especialista en métodos de inspección avanzada (Ultrasonido Phased Array, TOFD) y consultoría en normativas ASME/API.',
      image: 'assets/team-carlos.png'
    },
    {
      name: 'Dra. Elena Rossi',
      role: 'Consultora de Calidad e ISO',
      description: 'Experta en la arquitectura de sistemas de gestión integrados. Ha liderado procesos de certificación internacional para empresas de manufactura y servicios globales.',
      image: 'assets/team-default.png'
    },
    {
      name: 'Ing. Javier Morales',
      role: 'Director de Ingeniería Estructural',
      description: 'Visionario en integridad estructural. Su trabajo se enfoca en el análisis de fallas y la extensión de vida útil de activos críticos en plantas industriales de gran escala.',
      image: 'assets/team-default.png'
    },
    {
      name: 'Msc. Amanda Vega',
      role: 'Directora Académica',
      description: 'Comprometida con la transferencia de conocimiento de alto nivel. Supervisa los programas de certificación para inspectores, garantizando estándares ASNT de clase mundial.',
      image: 'assets/team-default.png'
    },
    {
      name: 'Ing. Roberto Guzmán',
      role: 'Gestor de Proyectos Senior',
      description: 'Coordinador estratégico que asegura que cada solución técnica de Inge Consult se ejecute con precisión, seguridad y dentro de los plazos establecidos.',
      image: 'assets/team-default.png'
    }
  ];

  nextMember() {
    this.currentTeamIndex = (this.currentTeamIndex + 1) % this.teamMembers.length;
  }

  prevMember() {
    this.currentTeamIndex = (this.currentTeamIndex - 1 + this.teamMembers.length) % this.teamMembers.length;
  }

  constructor(
    private seo: SeoService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    this.seo.generateTags({
      title: 'Inge Consult',
      description: 'Firma internacional líder en Ingeniería Aplicada, Auditoría Analítica y Academia certificadora en Ensayos No Destructivos (END) y normativas ASME.',
      route: ''
    });

    // Solo iniciar el carrusel si estamos en el navegador
    if (isPlatformBrowser(this.platformId)) {
      this.startAutoPlay();
    }
  }

  ngOnDestroy() {
    this.stopAutoPlay();
  }

  startAutoPlay() {
    if (isPlatformBrowser(this.platformId)) {
      this.intervalId = setInterval(() => {
        this.nextSlide();
      }, 7500); // 7.5 segundos según requerimiento actualizado
    }
  }

  stopAutoPlay() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
    this.stopAutoPlay();
    this.startAutoPlay();
  }

  toggleAbout() {
    this.showFullAbout = !this.showFullAbout;
  }
}
