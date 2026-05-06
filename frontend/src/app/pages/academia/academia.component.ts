import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HeaderComponent } from '../../core/components/header/header.component';

interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface Course {
  id: string;
  title: string;
  duration: string;
  instructor: string;
  instructors?: string[];   // para cursos con más de un instructor
  groupPhoto?: string;      // foto grupal cuando hay más de un instructor
  image: string;
  category: string;
  price?: string;
  colorScheme: number; // 1-8, maps to gradient palette
}

@Component({
  selector: 'app-academia',
  standalone: true,
  imports: [CommonModule, HeaderComponent],
  templateUrl: './academia.component.html',
  styleUrl: './academia.component.scss'
})
export class AcademiaComponent implements OnInit, OnDestroy {
  // Categorías y cursos agrupados para evitar recálculos excesivos (mejora rendimiento y renderizado)
  categories: string[] = [];
  groupedCourses: Record<string, Course[]> = {};
  features: Feature[] = [
    {
      title: 'Acompañamiento de Expertos',
      description: 'Nunca estarás solo. Contamos con instructores certificados que te guiarán paso a paso, resolviendo tus dudas y compartiendo estrategias para asegurar tu éxito.',
      icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2.M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'
    },
    {
      title: 'Contenido 100% Actualizado',
      description: 'El mundo cambia y los métodos de evaluación también. Nuestros cursos se revisan constantemente para incluir las últimas tendencias, normativas y requisitos del sector.',
      icon: 'M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15'
    },
    {
      title: 'Metodología Probada',
      description: 'No dejes tu futuro al azar. Nuestro sistema de enseñanza ha sido validado por cientos de alumnos que ya han alcanzado sus metas profesionales.',
      icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
    },
    {
      title: 'Expertos en la Materia',
      description: 'Aprende de los mejores. Nuestros instructores no solo enseñan teoría, sino que comparten su experiencia real y los "trucos" del sector.',
      icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5'
    },
    {
      title: 'Resolución de Dudas Prioritaria',
      description: 'Nunca te detengas. Contamos con un equipo de soporte técnico y académico listo para responder tus consultas en tiempo récord.',
      icon: 'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-7.6 8.38 8.38 0 0 1 3.8.9L21 3l-3 9z'
    }
  ];

  // Palette:
  // 1 => #1D4C94 → #3A7BD5  (Azul Real)
  // 2 => #0070C0 → #48CAE4  (Azul Cielo)
  // 3 => #073846 → #126E82  (Petróleo)
  // 4 => #0B1433 → #283D70  (Azul Noche)
  // 5 => #0A6971 → #17B2B2  (Teal)
  // 6 => #082E53 → #1B5DA0  (Azul Marino)
  // 7 => #BC320D → #E85D04  (Naranja)
  // 8 => #379B41 → #80B918  (Verde)
  courses: Course[] = [
    {
      id: 'cert-no-aeronauticos',
      title: 'Certificación de Productos No Aeronáuticos',
      duration: '16 horas académicas',
      instructor: 'Ing. José Segovia, Esp. MSc.',
      image: 'assets/cursos/course_cert_aero.png',
      category: 'Certificación',
      colorScheme: 2
    },
    {
      id: 'gerencia-proyectos',
      title: 'Fundamentos de Gerencia de Proyectos',
      duration: '16 horas académicas',
      instructor: 'Ing. José Segovia, Esp. MSc.',
      image: 'assets/cursos/gerencia_theme.png',
      category: 'Gerencia',
      colorScheme: 1
    },
    {
      id: 'gerencia-ia',
      title: 'Fundamentos de Gerencia de Proyectos con IA',
      duration: '16 horas académicas',
      instructor: 'Ing. José Segovia, Esp. MSc.',
      image: 'assets/cursos/gerencia_theme.png',
      category: 'Gerencia',
      colorScheme: 6
    },
    {
      id: 'requisitos-integral',
      title: 'Fundamentos de Ingeniería de Requisitos<br>(Versión Integral)',
      duration: '24 horas académicas',
      instructor: 'Ing. José Segovia, Esp. MSc.',
      image: 'assets/cursos/ingenieria_theme.png',
      category: 'Ingeniería',
      colorScheme: 4
    },
    {
      id: 'requisitos-p1',
      title: 'Fundamentos de Ingeniería de Requisitos y Aplicaciones<br>(Parte I)',
      duration: '16 horas académicas',
      instructor: 'Ing. José Segovia, Esp. MSc.',
      image: 'assets/cursos/ingenieria_theme.png',
      category: 'Ingeniería',
      colorScheme: 3
    },
    {
      id: 'requisitos-p2',
      title: 'Fundamentos de Ingeniería de Requisitos y Aplicaciones<br>(Parte II)',
      duration: '16 horas académicas',
      instructor: 'Ing. José Segovia, Esp. MSc.',
      image: 'assets/cursos/ingenieria_theme.png',
      category: 'Ingeniería',
      colorScheme: 5
    },
    {
      id: 'ia-fundamentos',
      title: 'Fundamentos de Inteligencia Artificial',
      duration: '06 horas académicas',
      instructor: 'Ing. José Segovia, Esp. MSc.',
      image: 'assets/cursos/ia_theme.png',
      category: 'Inteligencia Artificial',
      colorScheme: 4
    },
    {
      id: 'prompt-engineering-trends',
      title: 'Prompt Engineering: Actualizaciones y nuevas tendencias',
      duration: '06 horas académicas',
      instructor: 'Ing. José Segovia, Esp. MSc.',
      image: 'assets/cursos/ia_theme.png',
      category: 'Inteligencia Artificial',
      colorScheme: 6
    },
    {
      id: 'prompt-engineering-impact',
      title: 'Prompt Engineering: Marcos de Trabajo de Alto Impacto',
      duration: '06 horas académicas',
      instructor: 'Ing. José Segovia, Esp. MSc.',
      image: 'assets/cursos/ia_theme.png',
      category: 'Inteligencia Artificial',
      colorScheme: 1
    },
    {
      id: 'mantenimiento-omac',
      title: 'Fundamentos de Mantenimiento Aplicado a Organizaciones (OMAC)',
      duration: '36 horas académicas',
      instructor: 'Ing. José Segovia / Ing. Oscar Molina',
      instructors: ['Ing. José Segovia, Esp. MSc.', 'Ing. Oscar Molina'],
      image: 'assets/cursos/mantenimiento_theme.png',
      category: 'Mantenimiento',
      price: '110 USD',
      colorScheme: 8,
      groupPhoto: 'cursos/instructors_segovia_molina.png'
    }
  ];

  sortedCourses: Course[] = [];

  initializeCourses() {
    this.sortedCourses = [...this.courses].sort((a, b) => {
      // Mover los cursos con múltiples instructores al final
      if (a.groupPhoto && !b.groupPhoto) return 1;
      if (!a.groupPhoto && b.groupPhoto) return -1;

      // Ordenar por categoría y título
      if (a.category !== b.category) {
        return a.category.localeCompare(b.category);
      }
      return a.title.localeCompare(b.title);
    });
  }

  activeIndex = 2;
  private intervalId: any;
  private isPaused = false;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {
    this.initializeCourses();
    if (isPlatformBrowser(this.platformId)) {
      this.startAutoRotate();
    }
  }

  ngOnDestroy() {
    this.stopAutoRotate();
  }

  startAutoRotate() {
    if (isPlatformBrowser(this.platformId)) {
      this.stopAutoRotate();
      this.intervalId = setInterval(() => {
        if (!this.isPaused) {
          this.prev();
        }
      }, 8000);
    }
  }

  stopAutoRotate() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  next() {
    this.activeIndex = (this.activeIndex + 1) % this.features.length;
    this.resetTimer();
  }

  prev() {
    this.activeIndex = (this.activeIndex - 1 + this.features.length) % this.features.length;
    this.resetTimer();
  }

  resetTimer() {
    this.stopAutoRotate();
    this.startAutoRotate();
  }

  pause() {
    this.isPaused = true;
  }

  resume() {
    this.isPaused = false;
  }

  getRelativeIndex(index: number): number {
    let diff = index - this.activeIndex;
    const len = this.features.length;
    
    // Normalize difference for circular wrap-around (-2 to 2)
    while (diff > 2) diff -= len;
    while (diff < -2) diff += len;
    
    return diff;
  }
}
