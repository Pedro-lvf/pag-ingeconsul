import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PRODUCTS_DATA } from '../../core/data/products.data';
import { ServiceDetail } from '../../core/models/service.model';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.scss'
})
export class ProductosComponent {
  products: ServiceDetail[] = PRODUCTS_DATA;
  activeProduct: ServiceDetail | null = null;

  selectProduct(product: ServiceDetail) {
      if (this.activeProduct && this.activeProduct.id === product.id) {
          this.activeProduct = null;
          // Smooth scroll to original position or do nothing
      } else {
          this.activeProduct = product;
          setTimeout(() => {
              const el = document.getElementById('productDetail');
              if (el) {
                  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
          }, 50);
      }
  }

  movers: { titleLine1: string; titleLine2: string; description: string; icon: string; hovered: boolean }[] = [
    {
      titleLine1: 'Estándares',
      titleLine2: 'Certificados',
      description: 'Sometemos cada producto a rigurosas pruebas de control para garantizar un rendimiento técnico impecable y seguro.',
      icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
      hovered: false
    },
    {
      titleLine1: 'Única y',
      titleLine2: 'Exclusiva',
      description: 'Soluciones únicas que no encontrarás en otro lugar. Una ventaja competitiva diseñada exclusivamente para ti.',
      icon: 'M6 5c7.18 0 13 5.82 13 13M6 11c3.866 0 7 3.134 7 7m-7-1v.01',
      hovered: false
    },
    {
      titleLine1: 'Resultados',
      titleLine2: 'Garantizados',
      description: 'Diseñado con un objetivo claro: ofrecerte soluciones visibles y efectivas desde el primer día de uso.',
      icon: 'M13 10V3L4 14h7v7l9-11h-7z',
      hovered: false
    },
    {
      titleLine1: 'Sustentable',
      titleLine2: '',
      description: 'Procesos y materiales eco-amigables que reducen el impacto ambiental sin comprometer la calidad del producto.',
      icon: 'M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4',
      hovered: false
    },
    {
      titleLine1: 'Producción',
      titleLine2: 'Local',
      description: 'Apoyamos el talento de casa. Productos fabricados con mano de obra cercana, garantizando frescura y trato ético.',
      icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
      hovered: false
    }
  ];
}
