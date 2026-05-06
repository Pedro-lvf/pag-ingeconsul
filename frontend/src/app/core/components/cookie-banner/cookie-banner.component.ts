import { Component, signal, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-cookie-banner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cookie-banner.component.html',
  styleUrl: './cookie-banner.component.scss'
})
export class CookieBannerComponent implements OnInit {
  // Inicializamos en 'false' para evitar parpadeos en el SSR (Server-Side Rendering)
  isVisible = signal<boolean>(false);
  showPreferences = signal<boolean>(false);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {
    // Verificamos si estamos realmente corriendo en el navegador del cliente
    if (isPlatformBrowser(this.platformId)) {
      const consent = localStorage.getItem('cookieConsent');
      if (!consent) {
        this.isVisible.set(true); // Solo se muestra si comprobamos que no hay consentimiento en el Storage
      }
    }
  }

  acceptAll() {
    this.saveConsent('all');
  }

  rejectAll() {
    this.saveConsent('rejected');
  }

  acceptTechnical() {
    this.saveConsent('technical');
  }

  togglePreferences() {
    this.showPreferences.update(val => !val);
  }

  savePreferences() {
    this.saveConsent('custom');
  }

  private saveConsent(type: string) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('cookieConsent', type);
    }
    this.isVisible.set(false);
  }
}
