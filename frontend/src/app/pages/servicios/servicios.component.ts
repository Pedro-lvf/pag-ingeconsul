import { Component } from '@angular/core';
import { CommonModule, ViewportScroller } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ServiceDetail } from '../../core/models/service.model';
import { SERVICES_DATA } from '../../core/data/services.data';
import { HeaderComponent } from '../../core/components/header/header.component';
import { FooterComponent } from '../../core/components/footer/footer.component';

export interface Differentiator {
  id: string;
  title: string;
  description: string;
  iconPath: string; // SVG Path data
}

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent],
  templateUrl: './servicios.component.html',
  styleUrls: ['./servicios.component.scss']
})
export class ServiciosComponent {
  services: ServiceDetail[] = SERVICES_DATA;
  activeService: ServiceDetail | null = null;

  differentiators: Differentiator[] = [
    {
      id: 'garantia',
      title: 'Garantía de satisfacción',
      description: 'Tu tranquilidad es nuestra prioridad. Si el resultado no es el esperado, trabajamos hasta que lo sea.',
      iconPath: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' // Shield
    },
    {
      id: 'compromiso',
      title: 'Sin compromiso',
      description: 'Explora nuestras soluciones con libertad. Te asesoramos y presupuestamos sin ninguna obligación.',
      iconPath: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z' // Lightning bolt (free/fast) - adjusted later to better fit
    },
    {
      id: 'atencion',
      title: 'Atención personalizada',
      description: 'No eres un número más. Diseñamos estrategias específicas adaptadas a tus retos reales.',
      iconPath: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2.M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z' // User
    },
    {
      id: 'tecnologia',
      title: 'Tecnología de vanguardia',
      description: 'Impulsamos tu proyecto con las herramientas más avanzadas para garantizar eficiencia y precisión.',
      iconPath: 'M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83' // Circle/Chip lines
    },
    {
      id: 'disponibilidad',
      title: 'Disponibilidad inmediata',
      description: 'El tiempo es oro. Estamos listos para actuar y responder a tus necesidades justo cuando surjan.',
      iconPath: 'M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0z' // Clock
    },
    {
      id: 'acceso',
      title: 'Acceso prioritario',
      description: 'Disfruta de atención preferente y canales de comunicación exclusivos para que nunca tengas que esperar.',
      iconPath: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z' // Shield version for priority
    },
    {
      id: 'acompanamiento',
      title: 'Acompañamiento integral',
      description: 'Estamos contigo desde la idea inicial hasta el éxito final. Un aliado en cada etapa del proceso.',
      iconPath: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2.M23 21v-2a4 4 0 0 0-3-3.87.M16 3.13a4 4 0 0 1 0 7.75' // Users/Group
    }
  ];

  activeDiffIndex = 0; // Default to first one
  
  constructor(private viewportScroller: ViewportScroller) {}

  setDiff(index: number) {
    this.activeDiffIndex = index;
  }

  selectService(service: ServiceDetail) {
    if (this.activeService?.id === service.id) {
      // Toggle off when clicking same service
      this.activeService = null;
    } else {
      // Update active service
      this.activeService = service;
      
      // We will scroll to the detail container with a slight delay so DOM updates first
      setTimeout(() => {
        // the ID in the html for the expanded container will be #serviceDetail
        const element = document.getElementById('serviceDetail');
        if (element) {
           const yOffset = -80; // slightly above to account for fixed header
           const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
           window.scrollTo({top: y, behavior: 'smooth'});
        }
      }, 50);
    }
  }
}
