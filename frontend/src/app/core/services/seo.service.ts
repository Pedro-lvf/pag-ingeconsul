import { Injectable, Inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  constructor(
    private titleService: Title,
    private metaService: Meta,
    @Inject(DOCUMENT) private doc: Document
  ) {}

  /**
   * Generador de Metadatos de alta exigencia (AEO/SEO Manual Compliance)
   * Enforza tamaños óptimos anti-truncamiento de Google (Title 55-65, Desc 150-160)
   */
  generateTags(config: { title: string, description: string, image?: string, route?: string }) {
    // 1. Algoritmo recortador del Title
    const brandName = 'Inge Consult';
    let optimizedTitle = config.title;
    
    // Si el título es el nombre de la marca, no añadimos sufijo
    const baseTitle = (optimizedTitle === brandName || !optimizedTitle) ? '' : ` | ${brandName}`;
    
    if (optimizedTitle && optimizedTitle !== brandName) {
      // Si el texto supera los 65 caracteres globales, lo recortamos
      if (optimizedTitle.length + baseTitle.length > 65) {
        optimizedTitle = optimizedTitle.substring(0, 65 - baseTitle.length - 3) + '...';
      }
      this.titleService.setTitle(optimizedTitle + baseTitle);
    } else {
      this.titleService.setTitle(brandName);
    }

    // 2. Algoritmo recortador de Description
    let optimizedDesc = config.description;
    if (optimizedDesc.length > 160) {
      optimizedDesc = optimizedDesc.substring(0, 157) + '...';
    }
    
    // Asignación de Standard Tags
    this.metaService.updateTag({ name: 'description', content: optimizedDesc });
    this.metaService.updateTag({ name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' });
    
    // Construcción Open Graph (Redes Sociales y WhatsApp Rich previews)
    this.metaService.updateTag({ property: 'og:title', content: optimizedTitle });
    this.metaService.updateTag({ property: 'og:description', content: optimizedDesc });
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    if (config.image) {
      this.metaService.updateTag({ property: 'og:image', content: config.image });
    }
    if (config.route) {
        this.metaService.updateTag({ property: 'og:url', content: `https://ingeconsult.com/${config.route}` });
    }
  }

  /**
   * Creador de Fragmentos Estructurados JSON-LD (Web Semántica)
   * Fundamental para el AEO (Answer Engine Optimization) de GPT, Perplexity, etc.
   */
  setJsonLd(schemaType: 'Organization' | 'Course' | 'Article' | 'FAQPage', data: any) {
    let schemaObj: any = {
      "@context": "https://schema.org",
      "@type": schemaType,
      ...data
    };

    const scriptId = 'json-ld-structured-data';
    let script = this.doc.getElementById(scriptId) as HTMLScriptElement;
    
    if (script) {
      script.text = JSON.stringify(schemaObj);
    } else {
      script = this.doc.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.text = JSON.stringify(schemaObj);
      this.doc.head.appendChild(script);
    }
  }
}
