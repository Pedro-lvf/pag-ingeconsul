import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-leads',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './leads.component.html',
  styleUrl: './leads.component.scss'
})
export class LeadsComponent {
  leads = [
    {
      id: "REQ-0042",
      type: "quote",
      name: "Ing. Carlos Medina",
      company: "Petroquímica del Sur S.A.",
      email: "cmedina@petrosur.com",
      status: "new",
      date: "Hoy, 10:30 AM",
      message: "Saludos, requerimos cotización de urgencia para la inspección END (Ultrasonido Phased Array / Líquidos Penetrantes) en el parque de tanques API-653. Adjunto planos isométricos y memoria descriptiva del proyecto para pronta auditoría técnica.",
      files: [
        { name: "Planos_Tanques_TK-401.dwg", type: "dwg", size: "4.2 MB" },
        { name: "Memoria_Tecnica_Descriptiva.pdf", type: "pdf", size: "1.5 MB" }
      ]
    },
    {
      id: "REQ-0041",
      type: "contact",
      name: "Ing. Andrea Vivas",
      company: "-",
      email: "andrea.v.ing@gmail.com",
      status: "read",
      date: "Ayer, 16:45 PM",
      message: "Buenas tardes al equipo de Inge Consult, quisiera solicitar las fechas de postulación para el próximo curso de Inspector Internacional de Soldaduras (CWI) AWS D1.1 en formato digital. Gracias.",
      files: []
    }
  ];

  selectedLead: any = null;
  activeViewer: 'pdf' | 'cad' | null = null;
  activeFile: string = '';

  viewLead(lead: any) {
    this.selectedLead = lead;
    this.activeViewer = null;
  }

  closeReader() {
    this.selectedLead = null;
  }

  openViewer(filePattern: any) {
    if (filePattern.type === 'pdf') {
      this.activeViewer = 'pdf';
    } else {
      this.activeViewer = 'cad';
    }
    this.activeFile = filePattern.name;
  }
}
