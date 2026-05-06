import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  activeForm: 'contact' | 'quote' = 'contact';
  uploadedFiles: File[] = [];

  switchForm(type: 'contact' | 'quote') {
    this.activeForm = type;
  }

  onFileChange(event: any) {
    if (event.target.files && event.target.files.length) {
      const files = Array.from(event.target.files) as File[];
      
      if (this.uploadedFiles.length + files.length > 3) {
        alert("Política estricta: Máximo 3 archivos permitidos.");
        return;
      }

      files.forEach(file => {
        // Validar tamaño individual (10MB)
        if (file.size > 10 * 1024 * 1024) {
          alert(`El archivo ${file.name} supera los 10MB máximos permitidos de carga.`);
        } else {
          this.uploadedFiles.push(file);
        }
      });
    }
  }

  removeFile(index: number) {
    this.uploadedFiles.splice(index, 1);
  }

  submit() {
    // Falsa llamada al backend Laravel por ahora
    alert(`La solicitud en modo "${this.activeForm}" y ${this.uploadedFiles.length} adjuntos ha sido validada.`);
  }
}
