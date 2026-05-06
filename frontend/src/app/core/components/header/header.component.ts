import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  isScrolled = false;
  isMobileMenuOpen = false;
  isSearchOpen = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 40;
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  toggleSearch() {
    this.isSearchOpen = !this.isSearchOpen;
    if (this.isSearchOpen) {
      // Pequeño delay para asegurar que el input sea visible antes de darle foco
      setTimeout(() => {
        const input = document.querySelector('.search-box input') as HTMLInputElement;
        if (input) input.focus();
      }, 100);
    }
  }

  onSearchBlur() {
    // Cerramos tras un breve delay por si se hizo clic en el botón de buscar
    setTimeout(() => {
      this.isSearchOpen = false;
    }, 200);
  }

  onSearchEnter(event: any) {
    console.log('Buscando:', event.target.value);
    this.isSearchOpen = false;
    // Aquí iría la redirección a la página de resultados
  }
}
