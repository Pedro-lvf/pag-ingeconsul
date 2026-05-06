import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  currentDateTime = new Date().toLocaleString();

  stats = [
    { label: 'Tráfico del Mes', value: '12,450', trend: '+15.2%', positive: true },
    { label: 'Leads Pendientes', value: '18', trend: '+5.0%', positive: true },
    { label: 'Tasa de Conversión (LMS)', value: '8.4%', trend: '-1.2%', positive: false },
    { label: 'Interacción Blog (Sesiones largas)', value: '62%', trend: '+12.4%', positive: true }
  ];

  recentActivities = [
    { user: 'Ing. Carlos Medina', action: 'Solicitud de Presupuesto (END API-653)', time: 'Hace 5 min' },
    { user: 'Sistema Automático', action: 'Generación y envío del sitemap.xml', time: 'Hace 1 hora' },
    { user: 'Admin', action: 'Publicación: "Caso de Éxito Petroquímico"', time: 'Hace 3 horas' },
    { user: 'María Silva', action: 'Suscripción interactiva completada (LMS)', time: 'Ayer' }
  ];
}
