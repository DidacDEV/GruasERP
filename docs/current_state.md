# Current State Documentation

> **Todo lo pendiente está en la sección "What's Left" (actualizada 2026-09-25).** Desplegado en
> Render (`render.yaml`) y con dominio propio, `https://gruassanfer.es` (2026-09-25); guía y forma
> de publicar cambios en `docs/deployment_checklist.md`.

## Overview
This document summarizes the work completed on the GruasERP project. The project includes a corporate website (frontend) with plans for an internal ERP, backend API, PostgreSQL database, and future mobile features. The current focus has been on completing the corporate website with proper Next.js App Router architecture, SEO optimization, and responsive design.

## Executive Summary (2026-08-04)

- **Public website: practically finished.** All planned pages exist (Home, Services, About Us,
  Contact, Presupuestos, Privacy Policy, Terms & Conditions), populated with the real company data
  from `docs/company_information.md`, with working forms, SEO metadata, and a working quote
  calculator. Remaining work here is incremental polish (real photos, insurer names, real customer
  reviews), not new pages or structure — see "What's Left" below.
- **Backend: FastAPI + PostgreSQL, now covering both the website and the ERP core.** Originally
  scoped to just what the public site collects (contact messages, reviews); as of 2026-08-04 it
  also implements the Phase 2 ERP entities (customers, vehicles, drivers, services, documents,
  invoices) and a Phase 3 driver-facing API. See `docs/database.md` for the schema and the repo
  root `README.md` for how it fits together.
- **`/admin` is one panel with everything, including the driver's field work.** Still protected by
  HTTP Basic Auth (the single admin login), it's a tabbed shell: `Mis servicios`, `Resumen`,
  `Servicios`, `Clientes`, `Vehículos`, `Conductores`, `Facturas`, `Formularios`, `Reseñas`. There
  is no separate driver login — Jorge is both the administrator and the only driver, so `/driver`
  (which briefly existed as its own login) now just redirects to `/admin`. See "Panel único" in
  `docs/decisions.md`. `Mis servicios` has the field-oriented actions: accept a service, upload
  photos, capture the customer's signature on a canvas, get a Google Maps navigation link.
- **New services are assigned automatically.** When there's exactly one active driver (the normal
  case for this company), a new service — created directly or converted from a contact message —
  is assigned to them immediately instead of needing a manual assignment step.
- **The driver gets a real push notification when a new contact-form submission arrives** (Web
  Push / VAPID + service worker, 2026-09-21), even with the panel or browser closed — the old
  polling-based in-app/browser notification is gone. `/admin` is also now installable on a phone
  (`app/manifest.ts`). See `docs/CHANGELOG.md`.
- **The public contact form feeds the ERP.** A "Crear servicio" button on each contact message in
  `/admin → Formularios` converts it into a real `Customer` + `Service` (matched/created by phone
  number, auto-assigned per above), keeping a link back to the original message
  (`contact_message_id`) — this was an explicit requirement, not to make the customer re-enter
  data the website already collected.
- **`/admin` lists are now searchable instead of plain tables/selects (2026-08-11).** Client and
  vehicle pickers in the service form are a filter-as-you-type combobox (`SearchSelect.tsx`,
  matching by name/DNI or plate), with a "+ Añadir cliente" option that opens a quick-create modal
  instead of leaving the form. The Clientes and Servicios tabs got a filter box over what's already
  loaded (no new backend query params — client-side filtering, in line with the one-truck scale of
  this business). Each customer now has its own profile page, `/admin/clientes/[id]` (the
  "cartilla"): editable contact info, vehicles with insurance, and a compact service history that
  opens the existing `ServiceExpediente.tsx` for full detail. Pickup/delivery addresses in the
  service form use the same `AddressAutocomplete` as the public quote calculator, which was also
  fixed to understand road-km addresses ("Carretera N-240 km 45") and gained a "use my location"
  button (`/api/reverse-geocode`). See the Changelog for the full breakdown.
- **What's complete:** corporate website, backend + database for website data, ERP core (Phase 2),
  driver workflow consolidated into `/admin` (Phase 3), SEO basics, real company content
  integration.
- **What's left (in priority order, per `docs/roadmap.md`):** refinement of Phase 2/3 (PDF
  invoices, richer document handling), and offline support to finish Phase 4 (installability and
  push notifications are already done, see below). No native mobile app will be built — see
  `docs/decisions.md` ("Mobile Access").

## Technology Stack Implemented

### Frontend
- **Framework**: Next.js 13+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: GSAP (GreenSock Animation Platform) and ScrollTrigger
- **Components**: React functional components with proper separation of concerns
- **Images**: Next.js Image component for optimization
- **Maps**: Custom GoogleMapEmbed component using embed URLs (no API key required)

### Backend (Implemented — website data + ERP core)
- **Framework**: FastAPI
- **Language**: Python
- **Database**: PostgreSQL with SQLAlchemy and Alembic migrations
- **API**: RESTful endpoints for contact messages, reviews, `/admin` moderation, the ERP
  (customers, vehicles, drivers, services, documents, invoices, stats), and a driver-facing API
  under `/driver` (see `docs/database.md` and the repo root `README.md`)
- Not yet built: an `expenses` table (see `docs/roadmap.md`).

## Work Completed

### 1. Home Page (`app/page.tsx`)
- Restructured navbar layout for proper centering of navigation links
- Fixed logo positioning using `flex-shrink-0` to push it to the left edge
- Improved hover effects with animated underline transitions
- Added proper entrance animations using `transition-all duration-300`
- Added SEO metadata:
  ```typescript
  export const metadata: Metadata = {
    title: "Gruas Sanfer - Servicio de Grúas y Asistencia en Carretera",
    description: "Servicio confiable de grúas y asistencia en carretera para emergencias vehiculares. Disponibles 24/7 con respuesta rápida y precios transparentes.",
    keywords: "grúa, asistencia en carretera, servicio de grúa, remolque, auxilio mecánico, ayuda vehicular, emergencia vial, gruas sanfer",
  };
  ```

### 2. About Us Page (`app/about-us/page.tsx` + `app/about-us/AboutUsContent.tsx`)
- Separated concerns to comply with Next.js App Router: page remains a Server Component (exporting `metadata`) while animations and interactive logic live in a client component (`AboutUsContent.tsx`) loaded via `<Suspense>`
- Added SEO metadata:
  ```typescript
  export const metadata: Metadata = {
    title: "Sobre Nosotros - Gruas Sanfer",
    description: "Conoce nuestra historia, nuestra filosofía y el corazón detrás de Gruas Sanfer. Una empresa familiar que cree en la cercanía, no en el tamaño.",
    keywords: "sobre nosotros, empresa de grúas, historia familiar, filosofía empresarial, valores personales, compromiso humano",
  };
  ```
- Implemented rich visual storytelling with:
  * Hero section featuring heading, paragraph, and badges representing core values (corazón familiar, servicio personal, compromiso real) with hover effects
  * Image placeholder for the truck with hover-to-reveal button to view owner's photo, plus decorative floating elements
  * Timeline of company history (2020‑2024) with animated milestones using GSAP and ScrollTrigger
  * Philosophy & Commitment section split into two columns describing small‑business ethos and concrete commitments (24/7 availability, personal treatment, human response)
  * Photos grid showcasing placeholders for truck, owner, team, workshop, community, and road, each with subtle hover lift and overlay captions
  * Values section with six cards (Confianza, Profesionalismo, Cercanía, Justicia, Pasión, Legado) each animated on scroll, featuring hover‑reveal descriptions
  * Call‑to‑action section with buttons to contact page and click‑to‑call phone number
- Added smooth GSAP‑driven entrance animations (fade‑up, elastic, staggered) and scroll‑triggered animations for story, timeline, photos, and value cards
- Used `next/image` for optimized placeholder images
- Created separate client component `AboutUsContent.tsx` that isolates all `useEffect`, GSAP, and ScrollTrigger logic, keeping the page file as a pure server component

### 3. Services Page (`app/services/page.tsx`)
- Added SEO metadata:
  ```typescript
  export const metadata: Metadata = {
    title: "Nuestros Servicios - Gruas Sanfer",
    description: "Descubre nuestros servicios de grúa y asistencia en carretera: asistencia vehicular, servicios de grúa, traslado de vehículos, rescate y más.",
    keywords: "servicios de grúa, asistencia en carretera, traslado de vehículos, rescate vehicular, asistencia en accidentes, servicio de emergencia 24/7",
  };
  ```

### 4. Contact Page Refactoring (`app/contact/page.tsx` + `app/contact/ContactForm.tsx`)
**Original Issue**: The contact page violated Next.js App Router architecture by having both `metadata` export and `useState` hooks in the same file.

**Solution**: Separated concerns properly:
- `app/contact/page.tsx`: Server Component containing only metadata and layout
- `app/contact/ContactForm.tsx`: Client Component with form logic, state, and handlers

**ContactForm.tsx Features**:
- Form validation for all fields (name, email, phone, vehicle type, service type, location)
- Simulated form submission with success/error states
- Proper TypeScript typing for event handlers (including HTMLSelectElement)
- Accessible form elements with proper labels and focus states
- Responsive design using Tailwind CSS

### 5. Additional Pages
- **Privacy Policy** (`app/privacy-policy/page.tsx`)
- **Terms & Conditions** (`app/terms-conditions/page.tsx`)

### 6. Layout Improvements (`app/layout.tsx`)
- Updated metadata for global SEO:
  ```typescript
  export const metadata: Metadata = {
    title: {
      template: "%s | Gruas Sanfer",
      default: "Gruas Sanfer - Servicio de Grúas y Asistencia en Carretera",
    },
    description: "Servicio confiable de grúas y asistencia en carretera para emergencias vehiculares. Disponibles 24/7 con respuesta rápida y precios transparentes.",
    // ... Open Graph, Twitter card configuration
  };
  ```
- Changed `lang` attribute to "es" for Spanish localization
- Improved typography configuration

### 7. Styling Enhancements (`app/globals.css`)
- Added accessibility improvements:
  - Box-sizing border-box for all elements
  - Proper focus ring styling for keyboard navigation
  - Smooth scrolling behavior
- Fixed CSS syntax error (removed invalid `outline` property usage)
- Maintained Tailwind CSS integration

### 8. Components Developed
- **Navbar.tsx**: Responsive navigation bar with mobile menu toggle
- **Hero.tsx**: Main homepage hero section
- **MainServices.tsx**: Services overview section
- **HowWeWork.tsx**: Process explanation section
- **WhyChooseUs.tsx**: Value propositions with animated cards
- **TrustBar.tsx**: Trust indicators/logos section
- **CoverageArea.tsx**: Service area map visualization
- **ReviewsCarousel.tsx**: Customer testimonials slider
- **FloatingActionButton.tsx**: Persistent contact button
- **FinalCTA.tsx**: Final call-to-action section
- **AnimatedFeatureSection.tsx**: Animated feature showcase
- **ThreeDModelViewer.tsx**: 3D model viewer for truck visualization
- **GoogleMapEmbed.tsx**: Reusable Google Maps embed component (no API key required)
- **ContactForm.tsx**: Contact form with validation and submission handling

### 9. SEO Assets
**robots.txt** (`public/robots.txt`):
```
User-agent: *
Allow: /

# Disallow admin and private routes
Disallow: /admin/
Disallow: /api/

# Sitemap location
Sitemap: https://gruassanfer.cl/sitemap.xml
```

**sitemap.xml** (`public/sitemap.xml`):
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://gruassanfer.cl/</loc>
    <lastmod>2026-07-07</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <!-- Additional URLs for services, about-us, contact -->
</urlset>
```

## Technical Challenges and Solutions

### 1. Next.js Development Server Conflicts
**Error**: "Another next dev server is already running" with PID conflicts
**Solution**: Identified and terminated existing Node.js processes using:
```bash
taskkill //PID [process_id] //F
```

### 2. CSS Syntax Error
**Error**: "Unknown word outline" in globals.css
**Root Cause**: Invalid CSS property usage in focus ring styling
**Solution**: Corrected to use proper CSS variable syntax:
```css
:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}
```

### 3. TypeScript Errors in Contact Form
**Error**: Type mismatch for `onChange` handler on select elements
**Root Cause**: Handler typed only for input/textarea, not select elements
**Solution**: Expanded type to include HTMLSelectElement:
```typescript
const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
```

### 4. ESLint Warnings
**Warnings**: Unused variables in catch blocks
**Solution**: Either used the variable or replaced with underscore convention:
```typescript
} catch (_) {
  setSubmitStatus('error');
}
```

### 5. Google Maps Integration Issues
**Issues**: 
- Hardcoded Google Maps API key (security risk)
- Incorrect map center point (showing Lleida instead of Linyola)
- Broken map displays showing gray placeholders

**Solutions**:
- Created reusable `GoogleMapEmbed.tsx` Server Component using embed URLs (no API key required)
- Fixed map center to properly show Linyola, Lleida, Spain
- Removed hardcoded API key for security
- Used proper embed format: `https://maps.google.com/maps?q=…&z=…&output=embed`

### 6. Responsive Design Improvements
**Layout & Container Width**:
- Increased global container width in `app/globals.css`:
  ```css
  .max-w-5xl,
  .max-w-7xl {
    max-width: 120rem !important; /* 120 × 16px = 1920px */
  }
  ```
  This provides ~1920px usable width on large screens while preserving responsive padding (`px-4 sm:px-6 lg:px-8`)

**Navbar Font Size**:
- Updated `app/components/Navbar.tsx`:
  - Changed every `text-base` to `text-lg` for navigation links (desktop & mobile)
  - Added proper TypeScript typings to the `navLink` helper (`href: string, label: string, isActive: boolean`)
  - Result: Navigation items are now noticeably larger and easier to read

**Why Choose Us Section**:
- Refactored `app/components/WhyChooseUs.tsx`:
  - Replaced flex‑row with overflow‑x‑auto container by a responsive grid:
    ```tsx
    <div className="grid gap-6 text-center sm:grid-cols-2 lg:grid-cols-3 place-items-center">
    ```
  - The six feature icons/labels are now evenly spaced, centered, and fill available width on all screen sizes, eliminating left‑aligned clumping and irregular gaps

## Build & Development Status

### Verification
All pages return HTTP 200 status:
- Home page (`/`) - 200
- Services page (`/services`) - 200
- About Us page (`/about-us`) - 200
- Contact page (`/contact`) - 200
- Privacy Policy page (`/privacy-policy`) - 200
- Terms & Conditions page (`/terms-conditions`) - 200

### Build Success
```bash
npm run build
# Output: ✓ Generating static pages using 8 workers (7/7)
```

### Linting Success
```bash
npm run lint
# No output indicates success
```

## Project Structure
```
GruasERP/
├── backend/                  # Backend directory (to be implemented)
│   └── .venv/               # Python virtual environment
├── frontend/                 # Next.js frontend application
│   ├── app/                 # App router directory
│   │   ├── about-us/        # About us page
│   │   ├── contact/         # Contact page with form
│   │   ├── services/        # Services page
│   │   ├── privacy-policy/  # Privacy policy page
│   │   ├── terms-conditions/# Terms and conditions page
│   │   ├── components/      # Reusable components
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home page
│   │   └── globals.css      # Global styles
│   ├── public/              # Static assets
│   │   ├── images/          # Placeholder images
│   │   ├── media/           # Media files (videos, placeholder videos
│   │   ├── models/          # 3D models
│   │   ├── robots.txt       # SEO file
│   │   └── sitemap.xml      # SEO file
│   ├── package.json         # Dependencies and scripts
│   ├── tsconfig.json        # TypeScript configuration
│   └── next.config.ts       # Next.js configuration
├── docs/                    # Documentation
│   ├── current_state.md     # This file
│   ├── architecture.md      # System architecture
│   ├── business.md          # Business context
│   ├── coding_rules.md      # Development guidelines
│   └── ...                  # Other documentation files
├── AGENTS.md                # AI development guidelines
├── CLAUDE.md                # Project instructions (points to AGENTS.md)
├── package.json             # Root package.json
└── README.md                # Project overview
```

## Real Company Content Integration (2026-08-03)

The corporate website previously used placeholder/fictional business data (wrong company name spelling,
Chilean contact details, an invented founding story and timeline, and services that didn't match the
real business). This was replaced with the real data supplied by the owner in `docs/company_information.md`.

- Added `frontend/app/lib/company.ts` as the single source of truth for company data (name, phone,
  WhatsApp link, email, address, hours, coverage, payment methods, legal identification) and the real
  list of 5 services (auxilio en carretera, arranque de batería, cambio de ruedas, transporte de
  vehículos, baja de vehículos). Components import from here instead of hardcoding contact details.
- Corrected company identity across the site: "Grúas Sánfer" (was "Gruas Sanfer"), Spain/Lleida contact
  details (was Chile: `+56`, `es_CL`, Chilean jurisdiction in Terms), and the real domain/coverage
  (Cataluña, España, Internacional — no distance limit; was a fictional short list of nearby towns).
  Removed a personal email address that had leaked into the contact page.
  A general contact form and a specific quote-request form (with vehicle brand/model/weight/length and
  pickup/delivery address) are both requested by the owner; only the general form exists today.
  Building the quote-request form is intentionally deferred to a separate task.
- WhatsApp is now the primary contact CTA (navbar, floating action button, hero/footer/final CTA) per the
  owner's stated contact priority (WhatsApp > email > web form > phone calls); phone remains available as
  a secondary option.
- About Us: removed the invented 2020-2024 founding timeline (the owner explicitly asked not to show a
  founding year) and replaced it with a single narrative using only real quotes/facts. Replaced the
  fabricated "Team/Workshop/Community" photo placeholders (this is a 1-truck, 1-driver business) with the
  truck's actual real features (plataforma de dos pisos, cuchara de remolque).
  Removed 3 fabricated customer testimonials (fake names/ratings) from the homepage and replaced them
  with an honest "no reviews yet" placeholder.
- Legal pages (`privacy-policy`, `terms-conditions`) now include the real fiscal identification (Jorge
  Sánchez Campo, NIF 43541586-X, domicilio in Linyola) and reference Spanish law/jurisdiction instead of
  Chile's.

Real photos of the truck/founder, official logo colors, and insurance company names are still pending
the owner ("Pendiente de confirmar" in `docs/company_information.md`) — placeholders remain clearly
marked until that content is provided.

## What's Left — todo lo pendiente (actualizado 2026-09-25)

Lista única y ordenada de lo que falta. El despliegue se hace en Render siguiendo
`docs/deployment_checklist.md`. Las fases del proyecto siguen en `docs/roadmap.md`.

### 1. Antes de desplegar (tareas humanas)
- [x] Dominio `gruassanfer.es` comprado en IONOS (2026-09-25).
- [x] Elegir hosting: Render para todo, en Fráncfort (2026-09-24, ver `docs/decisions.md`).
- [x] Commit de los cambios del 2026-09-23 (hecho ese día en `main`, sin push).
- [x] **Subir `main` a GitHub** (2026-09-24, `git push --force-with-lease`). Antes se comprobó
      commit a commit que los 26 commits de GitHub tenían el mismo contenido que sus equivalentes
      locales salvo `node_modules/`. GitHub ya no tiene `node_modules/` en el historial. La rama
      local `backup-antes-de-reescribir-historial` (historial antiguo, no subida) se puede borrar
      cuando se quiera. **No hacer nunca `git pull`/merge de una copia antigua del repo**.
- [ ] Que el propietario lea los textos de las 5 páginas de servicio (`services` en
      `frontend/app/lib/company.ts`).
- [ ] Que una gestoría o un abogado revise `/aviso-legal` y `/politica-de-privacidad` (que ya
      nombra a Render como proveedor).

### 2. Despliegue (Render)
Pasos, variables y verificación en `docs/deployment_checklist.md`.
- [x] Preparado en el código (2026-09-24): `render.yaml` con base de datos, backend con disco
      persistente de 5 GB y migraciones automáticas, y web; `DATABASE_URL` de Render aceptada tal
      cual; uvicorn con `--proxy-headers --forwarded-allow-ips='*'`; `/docs` desactivado;
      política de privacidad con Render. HTTPS, copias diarias del disco y recuperación de la base
      de datos (3 días) vienen incluidas en Render.
- [x] Cuenta de Render y Blueprint creados (2026-09-24). Web en
      `https://gruassanfer-web.onrender.com`, API en `https://gruassanfer-api.onrender.com`.
- [x] Verificación técnica desde fuera (2026-09-24): `/health`, `/docs` cerrado (404), base de
      datos con migraciones, `/admin` exige login, CORS correcto, las páginas públicas, las
      redirecciones antiguas, `robots.txt`/`sitemap.xml`, el manifest solo en `/admin`, la clave
      VAPID pública correcta en la web y la portada sin aviso amarillo ni errores de consola.
      "Mi ubicación" (10/10) y la calculadora eligiendo sugerencia funcionan en Render.
- [x] **Direcciones con tilde en la calculadora: falsa alarma** (cerrado el 2026-09-25). El
      2026-09-24, `POST /api/route-distance` con destino `"Tàrrega"` devolvía
      `"Rruga Pjetër Budi, Tiranë"` (Albania, 2427,8 km). La causa era la herramienta de prueba, no
      la web: en Windows, curl (desde Git Bash o PowerShell) e `Invoke-RestMethod` envían la "à"
      escrita en la línea de comandos como un solo byte (`E0`, Latin-1) en vez de UTF-8
      (`C3 A0`). El servidor lo lee como el carácter de sustitución (`�`) y Photon, al buscar
      "T�rrega", devuelve "Rruga". El autocompletado sí funcionaba porque en su URL se escribió
      `%C3%A0` a mano. Comprobado el 2026-09-25 en producción: con los bytes `E0` sale el mismo
      resultado de Albania; con UTF-8, Tàrrega (30,6 km), Bellvís, Alcarràs y Castellserà salen
      bien; y en el navegador real (escribiendo "Tàrrega" sin elegir sugerencia) sale 30,6 km y
      27,54 €. Los navegadores siempre envían UTF-8, así que ningún cliente estaba afectado y no
      hubo que tocar el código. Cómo probar bien la API desde Windows: sección 8 del checklist.
- [ ] Pruebas funcionales del usuario en producción (sección 5 del checklist), sin hacer todavía,
      **siempre en `https://gruassanfer.es`**, no en `onrender.com`: la app instalada, las
      notificaciones y la contraseña guardada van ligadas a la dirección, y habría que repetirlas.
      Entrar en `/admin` con las credenciales nuevas; dar de alta a Jorge en Conductores (sin
      conductor activo no hay asignación automática); instalar `/admin` en su móvil y activar las
      notificaciones; enviar un formulario real de `/contacto` y comprobar que llega la
      notificación y el mensaje; subir una foto a un servicio de prueba, reiniciar el backend
      (Manual Deploy → Restart service) y comprobar que la foto sigue; borrar después los datos de
      prueba.
- [ ] Borrar `C:\Users\didac\Desktop\claves-vapid-produccion.txt` (claves VAPID de producción,
      fuera del repo) cuando se confirme que están bien en Render. La pública ya se comprobó en la
      web; la privada se valida con la prueba de notificaciones.
- [ ] Menor: al campo de contraseña de `/admin` le falta `autocomplete="current-password"` (aviso
      de Chrome); sin él, el móvil puede no ofrecer guardar la contraseña.
- [x] Dominio conectado (2026-09-25, sección 6 del checklist): DNS en IONOS (A `@` →
      `216.24.57.1`, sin AAAA, CNAME `www` → `gruassanfer-web.onrender.com`), certificado HTTPS
      de Render y `CORS_ORIGINS` con el dominio. Comprobado desde fuera: `http` y `www` redirigen
      a `https://gruassanfer.es`; las 12 URLs del sitemap responden 200 con su canónica en el
      dominio; las URLs antiguas redirigen con 308; `robots.txt` y `sitemap.xml` usan el dominio;
      el manifest solo aparece en `/admin`; no sale el aviso amarillo; y la API acepta el dominio
      en CORS y rechaza otros orígenes.
- [ ] Descargar una copia de la base de datos una vez al mes (sección 2 del checklist).

### 3. Justo después de desplegar: SEO fuera de la web (lo que más pesa para salir primero)
Detalle en `docs/seo.md` → "Checklist del lanzamiento". Ya se puede empezar: el dominio funciona
desde el 2026-09-25.
- [ ] Perfil de Empresa de Google (ficha de Google Maps) creado y verificado.
- [ ] Google Search Console y Bing Webmaster Tools, enviando `/sitemap.xml`.
- [ ] Validar los datos estructurados en https://search.google.com/test/rich-results.
- [ ] Pedir reseñas en Google a cada cliente.
- [ ] Mismos nombre, dirección y teléfono en Apple Maps, Bing Places, Páginas Amarillas, etc.
- [ ] Cuando existan la ficha de Google y las redes sociales, añadirlas como `sameAs` en
      `frontend/app/components/StructuredData.tsx`.

### 4. Propuestas pendientes de aprobación (repaso del 2026-09-23)
- [ ] Poblaciones cercanas y preguntas frecuentes en la portada (falta la lista de poblaciones del
      propietario; no inventarla).
- [ ] Versión en catalán de la web.
- [ ] Vídeo del hero más ligero (hoy 14 MB) con imagen de portada, y quitar la animación de entrada
      del hero (el texto aparece, desaparece y vuelve a aparecer al cargar). En Render, además,
      cada visita a la portada gasta 14 MB de los 5 GB/mes de tráfico incluidos.
- [ ] Portada con caché (ISR) en vez de generarse en cada visita por las reseñas.
- [x] Manifest de la PWA solo en `/admin` (2026-09-24): antes un cliente con Android podía
      instalar "Grúas Sánfer - Panel" desde la web pública.
- [ ] `/sobre-nosotros`: ocultar "Visor 3D en construcción" y las fotos "próximamente" hasta tener
      el contenido.
- [ ] Formulario de reseñas → botón "Déjanos tu reseña en Google" cuando exista la ficha.
- [ ] Mapa de Google Maps que solo se cargue al pulsarlo (evita sus cookies sin consentimiento).
- [ ] Borrar o sacar de `public/` los archivos pesados sin uso: 3 modelos `.glb` (70 MB), la imagen
      de Gemini (`.jfif`) y `media/00000.mp4`.
- [ ] "Ver ruta" en *Mis servicios* (`MyServicesSection.tsx`, `ServiceExpediente.tsx`): pasar
      primero por la recogida; hoy navega directamente a la entrega.
- [x] Desactivar en producción la documentación pública de la API (`/docs` de FastAPI)
      (2026-09-24, `ENABLE_API_DOCS=false` en `render.yaml`).
- [x] Calculadora de presupuestos: enseña qué direcciones ha entendido (2026-09-25). Antes solo
      mostraba los km y el precio, y con texto libre el primer resultado de Photon no siempre es el
      correcto (p. ej. "Gran Via 1, Madrid" → "Avenida de la Gran Vía del Este 1").
- [ ] Numeración de facturas: el año sale de la hora UTC (`create_invoice` en
      `backend/app/crud.py`), así que una factura emitida entre las 00:00 y la 01:00 del 1 de
      enero (hora española) llevaría número del año anterior. Visto el 2026-09-24; sin corregir.
- [ ] Fotos de la grúa: usar fotos reales sin retocar (las dos actuales muestran matrículas
      distintas, 5241/6241 FRC) y difuminar la matrícula del coche del cliente que se ve encima.

### 5. Contenido pendiente del propietario
- [ ] Fotos reales del fundador, la plataforma y la cuchara (hoy se muestra `ImagePlaceholder.tsx`).
- [ ] Nombres de las aseguradoras (`docs/company_information.md`, "Pendiente de confirmar").
- [ ] Precio por km definitivo de la calculadora: `pricing.transportPricePerKm` en
      `frontend/app/lib/company.ts` (hoy 0,90 €/km, provisional).
- [ ] Modelos 3D `.glb` definitivos para el visor de `/sobre-nosotros`.
- [ ] Crear la propiedad de GA4 y poner `NEXT_PUBLIC_GA_MEASUREMENT_ID` (opcional; sin ella no hay
      analítica ni aviso de cookies).
- [ ] Reseñas reales de clientes.

### 6. ERP (roadmap, sin fecha)
- [ ] Soporte offline de la PWA (lo que falta de la Fase 4).
- [ ] Tabla de gastos (`expenses`).
- [ ] Pestaña de datos fiscales del cliente, desglose de IVA en la factura y anulación de facturas
      en vez de borrado (`docs/pre_launch_audit.md`, 🟡 #6).
- [ ] Cobro con datáfono (hoy `payment_method` se anota a mano).
- [ ] Manejo más completo de fotos y documentos, si el actual se queda corto.

### Continuo
Pulido visual, SEO, accesibilidad y rendimiento se hacen dentro de cada fase, no como hito aparte.
Documentar cada cambio con una entrada fechada en este archivo y en `docs/CHANGELOG.md`.
`docs/business.md` todavía lista servicios genéricos: actualizarlo con los reales cuando se toque.

## Presupuestos Page and Coverage Map Simplification (2026-08-03)

- Added a new "Presupuestos" page (`frontend/app/presupuestos/`), linked in the navbar between
  "Servicios" and "Nosotros". Follows the established page/content split: `page.tsx` (Server
  Component, metadata) + `PresupuestosContent.tsx` (Client Component, tabs state).
  - The page uses a tabs layout so future quote types can be added; currently only one tab exists:
    **Transporte de vehículos**, built in `TransportQuoteForm.tsx`.
  - The transport tab lets the customer enter a pickup and delivery address. It calls a new route
    handler, `frontend/app/api/route-distance/route.ts`, which geocodes both addresses with
    Nominatim (OpenStreetMap) and computes the real driving distance with the public OSRM routing
    API — both free and keyless, matching the approach already used by `GoogleMapEmbed.tsx`. The
    estimated price is `distanceKm × pricing.transportPricePerKm`.
  - `pricing.transportPricePerKm` was added to `frontend/app/lib/company.ts` (currently `1.5 €/km`)
    as a single, clearly-commented place to update once the owner confirms the real rate.
  - This calculation currently lives in a Next.js route handler because the FastAPI backend does
    not exist yet. Per `docs/architecture.md` ("business logic belongs to the backend"), this logic
    should move to FastAPI once Phase 3 starts; the route handler was kept intentionally thin
    (geocode → route → return km) to make that migration straightforward.
  - `frontend/public/sitemap.xml` was updated with the new `/presupuestos` URL.
  - The full quote-request form (marca, modelo, peso, longitud) requested in
    `docs/company_information.md` is still not built — the owner asked for the transport
    calculator first and will request the rest of this tab's fields separately.
  - Follow-up refinements the same day: the address fields now use a real autocomplete
    (`AddressAutocomplete.tsx` + a new `frontend/app/api/address-suggestions/route.ts` Nominatim
    proxy) so customers pick an exact street address instead of typing a town name; selecting a
    suggestion sends its lat/lon straight to `/api/route-distance`, skipping a second geocoding
    round-trip. A "Calcular presupuesto" button linking to `/presupuestos` was added next to the
    existing "Solicitar" button on the transporte-de-vehiculos service card, both on the homepage
    (`MainServices.tsx`) and on `/services`. The Presupuestos page was expanded well beyond the
    calculator with a "Cómo funciona" 4-step explainer, a trust section (aseguradoras — company
    still hasn't named which ones, formas de pago, "sin sorpresas"), and an FAQ built from real
    `company`/`services` data — all wrapped in the existing (previously unused) GSAP
    `AnimatedFeatureSection` scroll-reveal component for a polished, animated feel.
- Simplified `CoverageArea.tsx` (homepage "Zona de cobertura" section): removed the coverage-tiers
  text list that sat next to the map: the section now shows only the map, full width, per the
  owner's request.

## Backend and Database: First Real Endpoints (2026-08-03)

The backend went from "planned, empty `.venv`" to a working FastAPI service backed by PostgreSQL.
Scope was deliberately narrow, per the owner's request: just persist what the public website
collects (contact form submissions and customer reviews), not the full Phase 3 ERP.

- **Database**: a dedicated `gruasapp` role and `gruaserp` database were created locally (not the
  `postgres` superuser, to keep the app's permissions scoped to its own database). Two tables via
  SQLAlchemy + an Alembic migration — see `docs/database.md` for the schema:
  - `contact_messages` — one row per `/contact` form submission.
  - `reviews` — one row per customer review; `is_published` defaults to `false` (moderated by hand
    in the database for now — there's no admin UI yet).
- **Backend structure** (`backend/app/`): `config.py` (pydantic-settings, reads `.env`),
  `database.py` (SQLAlchemy engine/session), `models.py`, `schemas.py` (Pydantic, with `Literal`
  types for `vehicle_type`/`service_type` mirroring the frontend's `<select>` options so bad data
  can't be inserted), `crud.py`, and two routers (`contact`, `reviews`). CORS is restricted to the
  frontend's origin via `CORS_ORIGINS` in `.env`. See `backend/README.md` for setup/run
  instructions.
- **Frontend wiring**:
  - `ContactForm.tsx` now POSTs to the backend (`frontend/app/lib/api.ts` holds the `API_URL`,
    defaulting to `http://localhost:8000`) instead of the old simulated `setTimeout`.
  - New `ReviewForm.tsx` (star-rating picker + comment) posts to `/reviews`.
  - `ReviewsCarousel.tsx` became an async Server Component that fetches published reviews from the
    backend on each request (`cache: 'no-store'`) and falls back to the original "no reviews yet"
    placeholder when there are none, or if the backend is unreachable. This makes `/` a dynamic
    route instead of a statically-generated one — an accepted tradeoff for showing live reviews.
- Full flow verified manually end-to-end (Playwright): submitted a contact message and a review
  through the real UI, confirmed both rows landed in Postgres via `psql`, published the review by
  hand, and confirmed it then appeared on the homepage.
- Follow-up the same day: built exactly that admin UI. `frontend/app/admin/` (`page.tsx` +
  `AdminContent.tsx`) is a small moderation page — login form, then a table of all contact
  messages and a list of all reviews with a Publish/Hide toggle per review. It authenticates
  against three new backend endpoints (`backend/app/routers/admin.py`:
  `GET /admin/contact-messages`, `GET /admin/reviews`, `PATCH /admin/reviews/{id}`) protected by
  HTTP Basic Auth (`backend/app/auth.py`, credentials in `.env` as `ADMIN_USERNAME`/
  `ADMIN_PASSWORD`, compared with `secrets.compare_digest`). The credentials are kept in
  `sessionStorage` (cleared when the tab closes) and sent as an `Authorization` header on every
  admin request — this required widening the backend's CORS config to allow the `Authorization`
  header and the `PATCH` method (`backend/app/main.py`). The page sets `robots: { index: false }`
  and isn't linked from the navbar; `/admin/` was already disallowed in `robots.txt` from earlier
  SEO work. Verified end-to-end: wrong password rejected (401), correct login loads real
  submitted data, and toggling Publish/Hide updates both the UI and the database immediately.
  The dedicated quote-request form fields (marca/modelo/peso/longitud) are still a separate,
  not-yet-requested next step.

## Review Deletion Bug Fix, Character Limits and Reviews Carousel (2026-08-04)

- **Fixed "Failed to fetch" on delete**: the previous session added `DELETE /admin/reviews/{id}`
  and `DELETE /admin/contact-messages/{id}` endpoints and wired up delete buttons in
  `AdminContent.tsx`, but forgot that `backend/app/main.py`'s CORS middleware only allowed
  `GET`, `POST`, `PATCH` in `allow_methods`. The browser's CORS preflight for the `DELETE`
  request was rejected before it ever reached FastAPI, surfacing as a generic `TypeError: Failed
  to fetch` in the browser — not a backend error, so nothing showed up in the server logs. Fixed
  by adding `"DELETE"` to `allow_methods`. Verified end-to-end with Playwright: logged into
  `/admin`, deleted a test review, confirmed it disappeared from both the UI and the database.
- **Character limits**: `ContactMessageCreate.location` and `ReviewCreate.comment` in
  `backend/app/schemas.py` were validated server-side but capped at an unreasonably high 2000
  characters, and the frontend enforced nothing client-side. Lowered both to 500 (still generous
  for a location description or a testimonial) and added matching `maxLength` attributes plus a
  live character counter (`123/500`) to the corresponding textareas in `ContactForm.tsx` and
  `ReviewForm.tsx`.
- **Reviews carousel**: `ReviewsCarousel.tsx` (Server Component, fetches published reviews) now
  renders them through a new `ReviewsCarouselClient.tsx` (Client Component) instead of a static
  grid — one review visible at a time, with prev/next arrow buttons, dot indicators, and
  auto-advance every 6 seconds that pauses on hover/focus. Built with plain React state and CSS
  transforms (no new dependency — the project already avoids adding libraries like `swiper` or
  `embla-carousel` for something this simple).

## Address Autocomplete Fix and Reuse in Contact Form (2026-08-04)

`/api/address-suggestions` (used by `AddressAutocomplete.tsx` on the Presupuestos page) called
Nominatim with no locality bias and no filtering, which caused two distinct real failures:

- **Wrong or missing results for short/ambiguous queries.** A query like `Carrer Balmes 20`
  (no town) could return a street with that exact name in an unrelated town (e.g. Tarragona
  instead of Barcelona), and very short queries (3–4 letters) sometimes matched place names in
  Switzerland or Germany before any Spanish street. Fixed by adding a soft geographic bias
  (`viewbox` covering peninsular Spain + Baleares, `bounded=0` so it only *prioritizes* rather
  than excludes — international pickup/delivery addresses still need to resolve) and
  `accept-language=es`.
- **Misleading labels.** Nominatim's free-text search often matches a business or POI at the
  address rather than the address itself (e.g. searching a street returns "Adpone, 200, Carrer
  de Balmes..." — a company name glued to the front). The suggestion label is now rebuilt from
  the structured `address` fields (`road` + `house_number` + `city/town/village`) into something
  short and recognizable, but *only* when the match is actually address-like
  (`addresstype === 'road'` or it has a `house_number`) — otherwise the raw `display_name` is
  kept. This distinction matters: searching "Balmes" alone can match the Barcelona metro station
  of that name, whose reverse-geocoded `road` is "Avinguda Diagonal" (the nearest street, not
  what was searched) — rebuilding blindly would have silently mislabeled it. Also added: request
  more raw results from Nominatim (8) and de-duplicate identical rebuilt labels (multiple
  businesses at the same street number no longer show up as repeated near-identical rows), and a
  one-time fallback retry without the trailing house number when the exact number has zero
  matches (a missing number in OSM shouldn't mean "street not found").
- **Reused in the contact form.** `AddressAutocomplete.tsx` moved from `app/presupuestos/` to
  `app/components/` (now shared by two forms) and gained an optional `maxLength` prop (with the
  same character-counter treatment as the other form fields). `ContactForm.tsx`'s "Ubicación
  actual" field is now this autocomplete instead of a free `<textarea>`, so a customer can pick
  a precise geocoded address — while still allowing plain free text (a nearby landmark
  description) for the common case of breaking down somewhere without a clean street address,
  since the field only requires *some* text, not a selected suggestion.

Known limitation from that fix, since resolved (see next section): for a 3-letter query with no
locality context, an unrelated place elsewhere in Europe could still outrank a Spanish street on
raw name-match relevance.

## Address Autocomplete: Switched from Nominatim to Photon (2026-08-04)

The Nominatim-based fix above reduced the wrong-region problem but didn't close it: testing
confirmed `Carrer Balmes 20` (no town) still resolved to a street in Tarragona instead of the
Lleida/Barcelona area the business actually operates in, because Nominatim's `viewbox` is only a
weak ranking hint that free-text relevance easily overrides. There's also a policy problem:
Nominatim's usage policy explicitly disallows autocomplete-style querying (one request per
keystroke) — this app was already doing exactly that, risking throttling on the public instance.

`/api/address-suggestions/route.ts` now calls [Photon](https://photon.komoot.io) (by Komoot)
instead — a geocoder built on the same OpenStreetMap data as Nominatim, but designed specifically
for autocomplete-as-you-type, free and keyless like every other mapping service already used in
this project (`GoogleMapEmbed.tsx`, `/api/route-distance`). Key differences:

- **Real location bias instead of a weak viewbox hint.** Photon's `lat`/`lon`/`zoom` params soften
  the ranking toward Linyola (the company's base) without excluding distant results — verified
  that `Carrer Balmes 20` now returns only nearby Lleida towns, while explicit distant queries
  (`Gran Via, Madrid`) still resolve correctly.
- **Structured fields instead of a parsed `display_name`.** Photon returns `street` /
  `housenumber` / `city` directly, so `buildLabel()` no longer needs the fragile
  "is this actually an address or did a business name get glued to the front" heuristic that the
  Nominatim version required.
- The one-time fallback retry without a trailing house number, and de-duplication of identical
  labels, both carried over from the previous implementation.
- The response shape (`{ suggestions: [{ label, lat, lon }] }`) is unchanged, so
  `AddressAutocomplete.tsx` and its two callers (`TransportQuoteForm.tsx`, `ContactForm.tsx`)
  needed no changes.
- `/api/route-distance`'s Nominatim geocode fallback (used only when a customer submits free text
  without picking a suggestion) got the same viewbox bias for consistency, but was kept on
  Nominatim: it's a single one-shot lookup per form submission, not a per-keystroke query, so it
  doesn't hit the autocomplete policy problem above.

Verified end-to-end in the browser (Playwright): typed an ambiguous street on the Presupuestos
page, got six correct nearby suggestions, selected one, and got a correct calculated distance.

## Small Follow-Up UI Fixes (2026-08-04)

- **Footer navigation**: the footer's "Enlaces rápidos" list was missing a link to `/presupuestos`
  even though the navbar already had one; added for consistency.
- **Contact form, transport service**: when "Transporte de vehículos" is selected as the service
  type, `ContactForm.tsx` now shows a second address field ("Dirección de entrega") next to the
  existing pickup one. Both use the same `AddressAutocomplete` component. Since the backend's
  `ContactMessageCreate.location` is a single text field (see `docs/database.md`) and adding a
  dedicated column for one service type isn't justified yet, both addresses are combined into that
  same field on submit (`Recogida: … | Entrega: …`) instead of migrating the schema.
- **Hero section**: the logo now renders in white (via a `brightness-0 invert` CSS filter, since
  the source PNG itself is black) instead of adding a second logo asset, is slightly larger, and
  the whole hero content block (logo, heading, text, buttons) was nudged up slightly relative to
  the background video per the owner's visual request.

## ERP Core (Phase 2) and Driver Panel (Phase 3) — First Version (2026-08-04)

Per the owner's request to start building the ERP now, this took the project from "website +
form storage" to an actually usable internal tool. Scope was kept deliberately plain — functional
over polished, per the request — reusing the same stack, auth pattern, and page-shape conventions
already established for `/admin`.

- **Database**: six new tables via one Alembic migration — `customers`, `vehicles` (a customer's
  vehicle, not the company's own truck), `drivers`, `services` (the central entity: one job, with
  a `pending → assigned → in_progress → completed`/`cancelled` status), `documents` (files
  attached to a service — from `/admin` or as driver-uploaded photos), and `invoices` (a simple
  number/amount/paid record, no PDF generation). Full schema in `docs/database.md`.
- **Driver accounts and auth**: drivers are a separate login from the single shared admin
  credential — each has their own username/password, hashed with PBKDF2-SHA256 (stdlib
  `hashlib`, no new dependency) in `app/auth.py`'s new `require_driver` dependency, mirroring the
  existing `require_admin` HTTP Basic pattern. Admin creates/deactivates driver accounts from
  `/admin → Conductores`.
- **File uploads**: a new `app/storage.py` saves documents/photos to `backend/uploads/` (not
  versioned in git) under a random UUID filename, served back as static files under `/uploads/`.
  Known, accepted tradeoff: that static route isn't authenticated — the random filename is the
  only protection. Fine at this scale; documented in the root `README.md` as a limitation to
  revisit if it ever matters.
- **Admin panel restructured into a tabbed shell**: `AdminContent.tsx` was split from one
  347-line file (messages + reviews inline) into a thin shell (login, tab state) plus one section
  component per entity (`ContactMessagesSection`, `ReviewsSection`, `CustomersSection`,
  `VehiclesSection`, `DriversSection`, `ServicesSection`, `InvoicesSection`, `StatsSection`), all
  sharing a new `useAdminApi` hook that wraps `fetch` with the auth header and common 401 handling
  — avoids repeating that logic eight times. `ServicesSection` is the main screen: create a
  service, expand a row to reassign driver/vehicle, change status, edit price, upload/view
  documents, and see the driver's signature once completed.
- **The public contact form is now connected to the ERP** (explicit requirement, not to make
  customers re-enter data the website already collected): each row in `/admin → Formularios` has
  a "Crear servicio" button that finds-or-creates a `Customer` by phone number and creates a
  `Service` from the message's service type and location, keeping `contact_message_id` for
  traceability. `POST /admin/services/from-contact-message/{id}`.
- **Driver panel** (`frontend/app/driver/`, new): its own login, a list of the driver's assigned
  services with customer/vehicle info, an "Aceptar servicio" action, a "Ver ruta" link that opens
  Google Maps directions (`/maps/dir/?destination=...` — not turn-by-turn navigation built into
  the app, deliberately simple), a photo upload, and a `SignaturePad.tsx` component (plain HTML
  canvas, pointer events, no library) to capture the customer's signature when completing a
  service. Not linked from any public menu and disallowed in `robots.txt`, same treatment as
  `/admin`.
- **Verified end-to-end**: backend tested directly (customer → vehicle → driver → service →
  assign → driver accepts → completes with signature → invoice → stats, plus the cascade-delete
  behavior for customers/services/documents/invoices) and the admin UI tested in the browser
  (tab navigation, creating a customer and a service through the real forms). One real bug caught
  and fixed during this verification: `Session` has no `.unique()` method in SQLAlchemy — needed
  to be called on the `scalars()` result instead (`get_all_services`/`get_services_for_driver`).
  Another: deleting a `Customer` failed with a `NOT NULL` violation because the ORM tried to null
  out `services.customer_id` before delete — fixed with `passive_deletes=True` so the database's
  own `ON DELETE CASCADE` handles it instead.
- **Not built in this pass** (see `docs/roadmap.md`): PDF invoice generation, an `expenses` table,
  and Phase 4 (PWA installability, push notifications, offline support).

## Consolidated the Driver Panel into `/admin` + Auto-Assignment + Notifications (2026-08-04)

Follow-up the same day: the owner clarified that for this business, the driver (Jorge) and the
administrator are the same person. The separate `/driver` login built earlier that day was
unnecessary friction — two credentials for one person doing one job. See "Panel único" in
`docs/decisions.md` for the full reasoning.

- **One panel, one login.** The driver-specific actions (accept a service, upload photos, capture
  the signature, get a navigation link) now live in `/admin` as a new "Mis servicios" tab —
  built from the same UI that used to live on `/driver`, just wired to the admin API instead of a
  separate driver API. `/driver` now redirects to `/admin`.
- **Removed the dead auth path.** `require_driver`, PBKDF2 password hashing, and the `/driver/*`
  router are gone. The `drivers` table dropped its `username`/`password_hash`/`password_salt`
  columns via a new migration — it's now just a record (name, phone, active) used for assignment,
  not login.
- **Auto-assignment.** `crud.py`'s new `_sole_active_driver_id()` checks whether there's exactly
  one active driver; if so, every new service (direct or converted from a contact message) is
  assigned to them immediately and starts at `assigned` instead of `pending` — removing a manual
  step that made no sense with one driver. With zero or multiple active drivers, assignment stays
  manual (this doesn't hard-code "always exactly one driver" into the system, just makes the
  common case require zero clicks).
- **New-message popup.** `AdminContent.tsx` polls `/admin/contact-messages` every 45 seconds while
  the panel is open and shows an in-app toast (plus a native `Notification` if the browser granted
  permission) when a new submission arrives, comparing against the highest message ID seen so far
  this session. This is deliberately not a real push notification — that requires a service worker
  and works even with the tab closed, which is Phase 4 (PWA) scope, not built yet.
- **Verified end-to-end**: backend tested directly (auto-assign on both service-creation paths,
  accept → complete-with-signature using the now-unified `/admin/services` endpoints) and in the
  browser (`/driver` redirects to `/admin`, "Mis servicios" loads as the default tab and shows a
  real in-progress service, the notification toast appears after a genuinely new contact message
  and a poll cycle).

## Expediente completo de servicio en "Mis servicios" (2026-08-05)

The driver's field view moved from a minimal status card to a **full service file** — the owner's
explicit request, framed around a real operator "wearing gloves, in poor light, with little time."
Opening a service in "Mis servicios" now shows every known detail and lets the driver fill in a
proper service report, organized as collapsible mobile-friendly cards instead of one long form.

- **New backend fields** (one Alembic migration, `backend/alembic/versions/5d91f9f8e97e_*.py`):
  `dni`/`address` on `Customer`; `color`, `mileage_km`, `insurance_company`,
  `insurance_policy_number` on `Vehicle`; and on `Service`: `scheduled_at`, `claim_number`,
  `insurance_notes`, `initial_conditions`/`initial_conditions_notes` (checkboxes: accidente,
  avería, sin batería, pinchazo, no arranca, siniestro, inmovilizado, otro), `damages`/
  `damages_notes` (delantero, trasero, laterales, techo, lunas, llantas, otros), `arrival_time`/
  `start_time`/`end_time`, `final_notes`. Full schema in `docs/database.md`.
- **Insurance lives on the vehicle, not the service** (an explicit decision, confirmed with the
  owner): company and policy number are entered once and reused automatically on that car's next
  service; the claim/assistance number and its notes, which do change per incident, stay on the
  `Service`. See `docs/decisions.md`.
- **Editing from the expediente now updates the real Customer/Vehicle record**, not a copy local
  to that service — this was an explicit complaint ("hasta ahora el cliente se guardaba mal").
  New endpoints `PATCH /admin/customers/{id}` and `PATCH /admin/vehicles/{id}`. If a service has
  no vehicle yet (e.g. one converted from a contact-form message), filling in the first vehicle
  field creates and links one automatically.
- **Completing a service auto-sets `end_time`** the moment the driver signs, while staying
  editable in case it needs correcting by hand — same pattern as the existing auto-`assigned`
  rule when a driver is assigned to a pending service.
- **Frontend**: new `frontend/app/admin/ServiceExpediente.tsx` (the full detail view: 11 sections
  — información del servicio, cliente, seguro, vehículo, ubicación, estado inicial del vehículo,
  daños visibles, fotografías, horarios, firma, observaciones finales) and a reusable
  `CollapsibleSection.tsx`. `MyServicesSection.tsx` opens it when a service card is tapped, with a
  back button returning to the list. Text fields save on blur, selects/checkboxes save
  immediately — same convention `ServicesSection.tsx` already used for its price field, so there's
  no separate "save" button anywhere in the expediente.
- **Verified end-to-end**: backend directly (create/patch customer, vehicle create-on-first-edit
  and update, checkbox toggling, `end_time` auto-set) and in the browser — logged into `/admin` at
  a mobile viewport, opened a service, edited DNI (confirmed it persisted on the `Customer` row in
  Postgres), filled in a vehicle from empty (confirmed it created and linked a real `Vehicle`),
  toggled an "estado inicial" checkbox, used the "Ahora" quick-fill on `arrival_time`, and ran a
  fresh service through accept → sign → complete, confirming the signature and auto-set
  `end_time` landed in the database. `npm run lint` and `npm run build` both pass.

## Selector de nivel de carga en el visor 3D (2026-08-26)

`ThreeDModelViewer.tsx` (usado en `/about-us`) pasó de recibir un único `modelPath` a recibir
`levels: ModelLevel[]` — una lista de variantes del modelo (`{ id, label, modelPath }`). Cuando hay
más de una, el visor muestra un pequeño selector tipo pill sobre el canvas para cambiar entre ellas
sin recargar la página; con un único nivel se comporta igual que antes (sin selector visible).

- **Motivo**: el propietario quiere enseñar progresivamente cuánta carga soporta la grúa —
  estándar, con plataforma superior (segundo piso), y con plataforma + cuchara de remolque — pero
  todavía no ha entregado los archivos `.glb` de las dos últimas variantes.
- `/about-us` ya pasa los tres niveles (`/models/grua.glb` — existe —, `/models/grua-techo.glb` y
  `/models/grua-techo-cuchara.glb` — pendientes de que el propietario los añada a
  `frontend/public/models/`).
- **Manejo del modelo que aún no existe**: `useGLTF` lanza un error de render si el `.glb` no se
  encuentra (404). Se capturó con un error boundary de React, pero con un matiz importante: ese
  boundary vive dentro del árbol de `<Canvas>` de `@react-three/fiber`, que solo entiende objetos de
  Three.js, no HTML normal — así que en vez de pintar el aviso ahí dentro (lo que rompía todo el
  visor con "Svg is not part of the THREE namespace"), el boundary solo avisa al componente padre
  (`onError`) y este pinta el aviso ("Este modelo estará disponible próximamente") como overlay
  normal de React fuera del `<Canvas>`. El error se limpia automáticamente al cambiar de nivel.
- Verificado en el navegador con Playwright: los tres botones aparecen, el modelo estándar carga
  con normalidad, cambiar a un nivel sin archivo muestra el aviso sin romper la página (solo un 404
  esperado en consola), y volver a "Estándar" recupera el modelo correctamente. `npm run lint` y
  `npm run build` limpios.

## Rediseño de /about-us (2026-08-27)

Ver el detalle completo en `docs/CHANGELOG.md` (misma fecha). Resumen: se quitó el degradado
rojo-violeta y los acentos morado/índigo/verde que solo existían en esta página (fuera de la
paleta roja/gris del resto del sitio); las 5 fotos de "Nuestra Grúa" y la del hero ahora usan de
forma consistente el placeholder honesto `ImagePlaceholder.tsx` en vez de mezclar cajas grises
generadas con `create-placeholders.js` disfrazadas de fotos reales; y se destaca que la cabina es
pet friendly (2 acompañantes además del conductor) en el hero, en "Nuestro Compromiso" y junto al
visor 3D.

## Cuatro correcciones sueltas (2026-08-27)

Ver el detalle completo en `docs/CHANGELOG.md` (misma fecha). Resumen: cabina de la grúa marcada
como pet friendly con espacio para 2 acompañantes (dato nuevo del propietario, en
`docs/company_information.md` y `frontend/app/lib/company.ts`); `DELETE /admin/services/{id}` ya
borra también las fotos/documentos del servicio en `backend/uploads/` (antes quedaban huérfanas);
la calculadora de presupuestos ya no bloquea al cliente cuando su dirección no es geocodificable,
le ofrece pedirlo por WhatsApp en su lugar; y los campos de teléfono/importe/kilómetros en toda la
web fuerzan teclado numérico en móvil y filtran caracteres no numéricos al escribir.

## Auditoría pre-lanzamiento: cierre de los puntos 🔴/🟡/🟢 (2026-08-28)

Ver el detalle completo en `docs/CHANGELOG.md` (misma fecha) y el estado punto por punto en
`docs/pre_launch_audit.md` ("Estado (2026-08-28)"). Resumen: de los 23 puntos de la auditoría del
27-08, 19 quedaron corregidos esta sesión. Los 4 restantes son decisiones que no dependían de
escribir código: reescribir el historial de git para quitar `node_modules/` (pendiente de que el
propietario ejecute el comando indicado en el changelog — "todo el git stuff lo hace un humano",
ver `AGENTS.md`), el plan de despliegue real y el backup de `backend/uploads/` (sin hosting
decidido todavía — documentados como checklist en `docs/deployment_checklist.md`, nuevo), el
desglose de IVA en factura (pendiente de una futura pestaña de datos fiscales del cliente), y los
vídeos del hero (se dejaron tal cual a petición expresa del propietario).

## Fix: los formularios no se enviaban, ni en móvil ni en local (2026-09-21)

Ver el detalle completo en `docs/CHANGELOG.md` (misma fecha). Resumen: cuatro problemas
apilados — un desplegable de sugerencias (`AddressAutocomplete.tsx`, `SearchSelect.tsx`) que
tapaba o desplazaba el botón siguiente y se tragaba el clic/toque; `next.config.ts` con una IP de
red fija que ya no coincidía con la WiFi real; `uvicorn` escuchando solo en `127.0.0.1` (no
alcanzable desde el móvil); y la URL del backend/CORS asumiendo siempre `localhost`. Los cuatro
quedaron corregidos y verificados en el navegador (Playwright) simulando el acceso real por IP de
red local. Relevante de cara al lanzamiento: esto también afectaba a los selectores de
cliente/vehículo del panel `/admin`, usado en el móvil por el conductor en campo.

**Seguimiento el mismo día** (ver `docs/CHANGELOG.md`, entrada más reciente): el propietario seguía
sin recibir nada. La causa real era el límite antispam en memoria (5 envíos/hora por IP) agotado
por las propias pruebas — ya corregido en código (exime IPs de red local), **pendiente de que el
propietario reinicie el backend** para que cargue el cambio. Además, "ni conecta" desde el móvil
por la IP de red parece ser aislamiento de cliente de la red `eduroam` en uso, no un problema de
esta app — usar Tailscale (ya instalado) o un hotspot del móvil como alternativa de red para
probar.

## Notificaciones push reales al conductor (Fase 4, parcial) (2026-09-21)

Ver el detalle completo en `docs/CHANGELOG.md` (misma fecha). Resumen: el aviso de formulario
nuevo dependía hasta ahora de tener `/admin` abierto en una pestaña (polling + `Notification` del
navegador) — con el conductor trabajando fuera del panel, nunca podía llegarle nada, algo que ya
estaba documentado como limitación conocida pero que el propietario no sabía que seguía sin
resolver. Se implementó Web Push real (VAPID + service worker): el conductor pulsa "Activar
notificaciones" una vez desde `/admin` (Android/Chrome) y a partir de ahí recibe el aviso aunque el
panel o el navegador estén cerrados — verificado end-to-end en el navegador real (login → activar
→ suscripción guardada en `push_subscriptions`, con endpoint real de `fcm.googleapis.com` → envío
de un formulario real → notificación recibida por el service worker). De paso, `/admin` queda
instalable como app en el móvil (`app/manifest.ts`). Pendiente para cerrar del todo la Fase 4:
soporte offline (no incluido en esta tarea).

## Fix real: el formulario de contacto decía "enviado" pero el mensaje no llegaba (2026-09-21)

Ver el detalle completo en `docs/CHANGELOG.md` (misma fecha, entrada más reciente). Resumen: el
arreglo del campo controlado por React (entrada anterior) era real pero no era la causa de este
síntoma concreto. La causa real: el campo trampa antispam (invisible, detecta bots) se llamaba
`website` — un nombre que el autocompletado del navegador puede reconocer y rellenar por su
cuenta, disparando la trampa con un envío legítimo. Cuando eso pasa, el backend responde "éxito"
sin guardar nada a propósito (para no avisar a un bot real de que fue detectado), así que el
formulario decía "enviado" de forma indistinguible de un envío que sí llegó. Renombrado a
`hp_check` (frontend y backend) — la protección antispam sigue funcionando igual contra bots
reales, pero ya no colisiona con autocompletados legítimos. Verificado con un envío real llegando
a la base de datos y un envío con el campo trampa relleno a propósito siguiendo descartado como
antes.

## Fix: el autocompletado del navegador rompía el envío del formulario de contacto (2026-09-21)

Ver el detalle completo en `docs/CHANGELOG.md` (misma fecha). Resumen: `name`/`email`/`phone` del
formulario público eran campos controlados por React; cuando el autocompletado de contactos del
navegador rellenaba uno sin disparar el evento que React necesita para enterarse, el siguiente
render (p. ej. al elegir el tipo de vehículo) borraba ese texto de la pantalla, y el envío quedaba
bloqueado por la validación nativa del navegador o llegaba incompleto al backend. Arreglado
dejando esos campos sin controlar por React (se leen del DOM directamente al enviar) en vez de
depender de que el evento de autocompletado llegue siempre. Verificado end-to-end en el navegador
reproduciendo el fallo original y confirmando que ya no ocurre.

## Fix: login de /admin expulsaba con "Sesión caducada" con credenciales correctas (2026-09-21)

Ver el detalle completo en `docs/CHANGELOG.md` (misma fecha). Resumen: efecto secundario del
cambio anterior (mismo día) a notificaciones push reales — tras un login válido, la llamada a
`subscribeToPush()` usaba una función construida antes de que `setAuthHeader` surtiera efecto, así
que viajaba con la cabecera `Authorization` vacía, el backend la rechazaba con 401 y eso se
interpretaba como "sesión caducada", devolviendo al usuario al login. No era un problema de
credenciales, backend caído ni base de datos — el login en sí siempre funcionó. Arreglado pasando
la cabecera recién construida explícitamente en vez de depender del hook. Verificado end-to-end en
el navegador real con las credenciales de `backend/.env`.

## Revisión SEO antes del lanzamiento (2026-09-23)

Ver el detalle completo en `docs/CHANGELOG.md` (misma fecha) y el estado SEO en `docs/seo.md`.
Resumen: títulos y descripciones propios por página (antes llevaban la marca duplicada), URLs
canónicas, vistas previas al compartir correctas en cada página, `sitemap.xml`/`robots.txt`
generados desde `company.domain` (ya no hay ficheros en `public/`), datos estructurados ampliados,
y el formulario de contacto incluido en el HTML inicial. Más varios arreglos pequeños (panel,
firma, calculadora) y limpieza de archivos sin uso.

Segunda parte del mismo día, aprobada por el propietario: dominio definitivo `gruassanfer.es` en
`company.domain` (pendiente de compra), una página propia por servicio (`/servicios/[slug]`), URLs
públicas en español con redirección desde las antiguas en inglés (`/servicios`, `/sobre-nosotros`,
`/contacto`, `/politica-de-privacidad`), encabezados con palabras clave, y textos legales: nuevo
`/aviso-legal` (sustituye a "Términos y condiciones"), política de privacidad según el RGPD e
información de protección de datos en los formularios. Siguen solo propuestas (ver `docs/seo.md`):
poblaciones y FAQ en la portada, versión en catalán, vídeo del hero más ligero, portada con caché,
entre otras.

## Preparación del despliegue en Render (2026-09-24)

Ver el detalle completo en `docs/CHANGELOG.md` (misma fecha), la decisión en `docs/decisions.md`
("Hosting") y la guía en `docs/deployment_checklist.md`. Resumen: `main` subido por fin a GitHub
(push forzado tras comprobar que no se perdía nada). Render elegido para todo, en Fráncfort,
descrito en `render.yaml`. Cambios para que funcione allí: URL de la base de datos de Render
aceptada tal cual, arranque de producción con la IP real del visitante para el antispam,
migraciones automáticas antes de cada despliegue y disco persistente para las fotos. Además, dos
propuestas aprobadas: sin `/docs` de la API en producción y el manifest de la PWA solo en
`/admin`. La política de privacidad ya nombra a Render. Revisado sin problemas: zona horaria (todo
se guarda con zona y se muestra en el navegador) y binarios de Linux en `package-lock.json`.

Tras el primer despliegue (web y API funcionando en `gruassanfer-web.onrender.com` y
`gruassanfer-api.onrender.com`), la verificación encontró dos funciones de mapas que fallaban solo
desde Render: "Mi ubicación" (Photon limitaba el User-Agent genérico de Node) y la calculadora con
texto libre (Nominatim responde 429 a las IPs compartidas de Render). Arreglado con un User-Agent
propio en todas las peticiones de mapas y Photon como proveedor principal también en la
calculadora. Además, si no se encuentra la calle, "Mi ubicación" rellena las coordenadas GPS en vez
de descartarlas. Detalle en `docs/CHANGELOG.md`.

## Dominio propio: `gruassanfer.es` (2026-09-25)

Ver el detalle en `docs/CHANGELOG.md` (misma fecha) y los registros DNS en
`docs/deployment_checklist.md` (sección 6). Resumen: dominio comprado en IONOS y conectado a la web
de Render, con certificado HTTPS y redirección de `www` y de `http`. `CORS_ORIGINS` incluye el
dominio. No hizo falta tocar el código: `company.domain` ya era `https://gruassanfer.es` desde el
2026-09-23. La API sigue en `gruassanfer-api.onrender.com`.

## Tildes en la calculadora: falsa alarma (2026-09-25)

El fallo abierto del 2026-09-24 ("Tàrrega" → Albania) no era de la web: curl e
`Invoke-RestMethod` en Windows envían las tildes en Latin-1, no en UTF-8. Se reprodujo a propósito
y se comprobó que el navegador real y los clientes que envían UTF-8 funcionan. No hubo cambios de
código. Detalle en "What's Left" §2; cómo probar bien la API, en `docs/deployment_checklist.md`
(sección 8).

## Calculadora: direcciones entendidas (2026-09-25)

Ver `docs/CHANGELOG.md` (misma fecha). El resultado de `/presupuestos` enseña ahora la recogida y
la entrega tal como las ha entendido la calculadora, con un consejo para corregirlas eligiendo una
sugerencia. Así el cliente ve si la dirección está mal antes de fiarse del precio. Era la propuesta
aprobada de "What's Left" §4.

---

*Last updated: 2026-09-25*