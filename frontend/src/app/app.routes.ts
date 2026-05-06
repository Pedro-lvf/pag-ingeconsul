import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { AcademiaComponent } from './pages/academia/academia.component';
import { BlogComponent } from './pages/blog/blog.component';
import { BlogPostComponent } from './pages/blog/blog-post/blog-post.component';
import { ContactComponent } from './pages/contact/contact.component';
import { ServiciosComponent } from './pages/servicios/servicios.component';
import { LoginComponent } from './pages/admin/login/login.component';
import { DashboardComponent } from './pages/admin/dashboard/dashboard.component';
import { LeadsComponent } from './pages/admin/leads/leads.component';

import { ProductosComponent } from './pages/productos/productos.component';
import { PostIsoAutomatizacionesComponent } from './pages/blog/posts/post-iso-automatizaciones/post-iso-automatizaciones.component';
import { PostEndFibraComponent } from './pages/blog/posts/post-end-fibra/post-end-fibra.component';
import { PostAgentesIaComponent } from './pages/blog/posts/post-agentes-ia/post-agentes-ia.component';

export const routes: Routes = [
    { path: '', component: HomeComponent, title: 'Inge Consult | Inicio' },
    { path: 'about', component: AboutComponent, title: 'Inge Consult | Nosotros' },
    { path: 'servicios', component: ServiciosComponent, title: 'Inge Consult | Servicios' },
    { path: 'productos', component: ProductosComponent, title: 'Inge Consult | Productos' },
    { path: 'academia', component: AcademiaComponent, title: 'Inge Consult | Academia' },
    { path: 'blog', component: BlogComponent, title: 'Inge Consult | Conocimiento' },
    { path: 'blog/ensayos-no-destructivos-aviacion-inteligencia-artificial', component: BlogPostComponent, title: 'Inge Consult | Artículo' },
    { path: 'blog/automatizaciones-certificacion-calidad-iso-9001-14001-45001', component: PostIsoAutomatizacionesComponent, title: 'Inge Consult | Artículo' },
    { path: 'blog/metodos-end-estructuras-aeronauticas-fibra-carbono', component: PostEndFibraComponent, title: 'Inge Consult | Artículo' },
    { path: 'blog/agentes-ia-consultoria-industrial-ingenieria', component: PostAgentesIaComponent, title: 'Inge Consult | Artículo' },
    { path: 'blog/:slug', component: BlogPostComponent, title: 'Inge Consult | Artículo' }, // Fallback para URLs antiguas
    { path: 'contact', component: ContactComponent, title: 'Inge Consult | Contacto/Presupuesto' },
    
    // Panel Administrativo Routes
    { path: 'admin/login', component: LoginComponent, title: 'Inge Consult | Admin Login' },
    { path: 'admin/dashboard', component: DashboardComponent, title: 'Inge Panel | Dashboard' },
    { path: 'admin/leads', component: LeadsComponent, title: 'Inge Panel | Solicitudes' },
];
// Rebuild trigger after component generation

