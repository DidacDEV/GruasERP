# Current State Documentation

## Overview
This document summarizes the work completed on the GruasERP project. The project includes a corporate website (frontend) with plans for an internal ERP, backend API, PostgreSQL database, and future mobile features. The current focus has been on completing the corporate website with proper Next.js App Router architecture, SEO optimization, and responsive design.

## Technology Stack Implemented

### Frontend
- **Framework**: Next.js 13+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: GSAP (GreenSock Animation Platform) and ScrollTrigger
- **Components**: React functional components with proper separation of concerns
- **Images**: Next.js Image component for optimization
- **Maps**: Custom GoogleMapEmbed component using embed URLs (no API key required)

### Backend (Planned/Not Yet Implemented)
- **Framework**: FastAPI (planned)
- **Language**: Python (planned)
- **Database**: PostgreSQL with SQLAlchemy and Alembic (planned)
- **API**: RESTful endpoints (planned)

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

## Pending Tasks

### Immediate Priorities
1. **Backend Development**:
   - Set up FastAPI backend with proper structure
   - Implement PostgreSQL database with SQLAlchemy ORM
   - Create Alembic migrations for database schema
   - Develop RESTful API endpoints for ERP functionality
   - Implement authentication and authorization systems

2. **Database Design**:
   - Design database schema for roadside assistance business
   - Create tables for: customers, vehicles, service requests, invoices, employees, equipment
   - Implement relationships and constraints

3. **Content Refinement**:
   - Replace placeholder images (`/placeholder-*.jpg`) with real photos of the truck and founder once provided
   - Build the dedicated quote-request form (marca, modelo, peso, longitud, direcciones de recogida/entrega)
   - Add real customer testimonials to ReviewsCarousel once available

### Enhancements & Optimization
4. **Performance Optimization**:
   - Run Lighthouse audits to verify SEO, performance, and accessibility scores
   - Optimize image loading and compression
   - Implement lazy loading for below-the-fold content
   - Minimize JavaScript bundle size

5. **Accessibility Improvements**:
   - Ensure WCAG 2.1 AA compliance
   - Add ARIA labels where needed
   - Improve keyboard navigation
   - Test with screen readers

6. **Feature Enhancements**:
   - Consider adding subtle micro-interactions (e.g., soft click sounds) if desired, ensuring they don't hinder accessibility
   - Implement dark/light theme toggle
   - Add multilingual support (Spanish/Catalan/English)

### Documentation
7. **Document Updates**:
   - Document any future changes in this file following the same daily-entry format
   - Update architecture.md as backend components are implemented
   - Create API documentation once backend is developed
   - Update business.md with actual company details as they become available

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

---

*Last updated: 2026-08-04*