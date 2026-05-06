# Estructura Lógica y Base de Datos - Inge Consult

Esta documentación define la arquitectura de la base de datos MySQL requerida para soportar el Panel Administrativo (Laravel JWT), Módulo Académico, Blog, Formularios y el Sistema de Gestión de Cookies.

## 1. Esquema Principal (Core)

### Tabla `users` (Administradores)
- `id` (PK, bigint)
- `name` (varchar)
- `email` (varchar, unique)
- `password` (varchar)
- `two_factor_secret` (text, nullable) -> Para 2FA (Google Auth o Email)
- `two_factor_recovery_codes` (text, nullable)
- `role` (enum: 'super_admin', 'editor', 'instructor')
- `created_at`, `updated_at`

### Tabla `courses` (Módulo Académico)
- `id` (PK, bigint)
- `slug` (varchar, unique) -> Ej. 'prompt-engineering'
- `title` (json) -> Formato `{"es": "Título", "en": "Title"}` usando spatie/laravel-translatable
- `description` (json) -> Descripciones en ES/EN
- `instructor_id` (FK -> users.id) -> Perfil del instructor (Ej. Ing. José Segovia)
- `image_path` (varchar) -> Ruta de la portada del curso (WebP)
- `created_at`, `updated_at`

### Tabla `blog_categories`
- `id` (PK, bigint)
- `slug` (varchar, unique)
- `name` (json) -> `{"es": "Noticias", "en": "News"}`

### Tabla `blog_posts` (Centro de Conocimiento)
- `id` (PK, bigint)
- `slug` (varchar, unique)
- `title` (json)
- `content` (json) -> Contenido enriquecido WYSIWYG en ES/EN
- `excerpt` (json) -> Resumen corto
- `category_id` (FK -> blog_categories.id)
- `author_id` (FK -> users.id)
- `reading_time` (int) -> Tiempo en minutos calculado automáticamente en Laravel al guardar o en Angular
- `featured_image` (varchar)
- `status` (enum: 'draft', 'published')
- `published_at` (timestamp, nullable)
- `created_at`, `updated_at`

## 2. Gestión de Leads y Presupuestos

### Tabla `inquiries` (Formulario Híbrido)
- `id` (PK, bigint)
- `type` (enum: 'contact', 'quote') -> Define si es Contacto o Presupuesto
- `company` (varchar)
- `first_name` (varchar)
- `last_name` (varchar)
- `email` (varchar)
- `phone` (varchar)
- `country` (varchar)
- `industry` (varchar, nullable) -> Solo para Presupuesto
- `job_title` (varchar, nullable) -> Solo para Presupuesto
- `contact_method` (enum: 'email', 'phone', nullable)
- `subject` (varchar, nullable) -> Solo para Contacto
- `message` (text)
- `privacy_accepted` (boolean)
- `newsletter_opt_in` (boolean) -> Casilla "Quiero mantenerme informado"
- `created_at` (timestamp)

### Tabla `attachments` (Archivos de los Leads)
- `id` (PK, bigint)
- `inquiry_id` (FK -> inquiries.id)
- `file_path` (varchar) -> Ruta en S3 o storage local
- `file_name` (varchar) -> Nombre original (Ej. plano_arquitectura.cad)
- `file_type` (varchar) -> Mime type (pdf, cad, png)
- `file_size` (int) -> Tamaño en bytes (<10MB)
- `created_at`

### Tabla `subscribers` (Boletín/Newsletter)
- `id` (PK, bigint)
- `email` (varchar, unique)
- `source` (enum: 'blog_banner', 'form_opt_in')
- `status` (enum: 'active', 'unsubscribed')
- `created_at`, `updated_at`

---

## 3. Estructura Lógica y Gestión de Cookies (Consents)

Para cumplir con normativas modernas, es esencial no solo mostrar un banner, sino registrar la decisión del usuario si este interactúa con elementos críticos.

### Flujo Lógico Angular (Frontend):
1. Angular verifica el `localStorage` (`inge_cookie_consent`).
2. Si no existe, bloquea la carga de Google Analytics o scripts de marketing y lanza el Banner (Sticky Bottom).
3. Si el usuario acepta, se guarda en el estado local de Angular (NgRx/Signals) y se hace una petición POST silente a Laravel (`/api/cookies/consent`).

### Tabla `cookie_consents` (Backend Laravel)
Esta tabla actúa como bitácora o registro de auditoría legal de los consentimientos otorgados por los navegantes.
- `id` (PK, bigint)
- `ip_address` (varchar) -> Hashed/Anonimizada por privacidad legal (`hash('sha256', $ip)`)
- `user_agent` (varchar) -> Identificador del navegador (Chrome, Safari, etc.)
- `consent_uuid` (varchar) -> ID único generado en el frontend guardado en cookie técnica
- `status` (enum: 'accepted_all', 'essential_only', 'custom', 'rejected')
- `preferences` (json) -> Especifica si aceptó: `{"analytics": true, "marketing": false}`
- `expires_at` (timestamp) -> Generalmente 6 o 12 meses después de aceptado.
- `created_at`, `updated_at`

### Consideraciones Frontend: Guardias y Políticas
Las "Cookies Estrictamente Necesarias" incluyen:
- Token JWT (Almacenado seguro en memoria o Cookies HttpOnly).
- CSRF Token y Session Data de Laravel Sanctum (Si se usa en vez de JWT plano).
- Preferencia de idioma (Ej. `lang=en` o `lang=es`).
Estas no requieren consentimiento activo, pero deben informarse en la Política de Privacidad.
