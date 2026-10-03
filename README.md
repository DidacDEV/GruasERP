# Grúas Sánfer — GruasERP

Software completo para una empresa familiar de grúas y asistencia en carretera (1 camión, 1
conductor, 1 administrador — la misma persona): web corporativa + ERP interno, todo en un único
proyecto y un único panel.

Contexto completo del negocio y del proyecto en `docs/` — este documento es solo el mapa para
orientarte y arrancarlo todo.

## Qué hay hoy

- **Web corporativa** (`frontend/app`, fuera de `/admin`): Inicio, Servicios (con una página
  propia por servicio en `/servicios/[slug]`), Presupuestos (calculadora de distancia/precio con
  autocompletado de direcciones), Sobre Nosotros, Contacto, Aviso legal y Política de privacidad.
  En castellano (URLs de siempre) y en catalán (`/ca`, con direcciones en catalán y botón ES | CA),
  con SEO local preparado (ver `docs/seo.md`). Terminada salvo contenido pendiente del propietario
  (fotos reales, aseguradoras).
- **Backend API** (`backend/`, FastAPI + PostgreSQL): recibe lo que la web pública genera
  (formulario de contacto) y expone todo el ERP. Las reseñas se piden en la ficha de Google
  (`docs/seo.md`).
- **Panel de administración** (`/admin`), un único login: pestañas para **Mis servicios** (la
  vista de campo — aceptar un servicio, subir fotos, capturar la firma del cliente, navegar hasta
  la dirección), Resumen, Servicios, Clientes, Vehículos, Conductores, Facturas, Formularios de
  contacto y Reseñas. Es la única herramienta de trabajo, tanto para gestionar el negocio como
  para el día a día en la carretera.
- **Avisa de formularios nuevos con una notificación push real**: al pulsar "Activar
  notificaciones" en `/admin` una vez, el conductor recibe el aviso aunque tenga el panel o el
  navegador cerrados (Web Push, ver `docs/CHANGELOG.md`).

No hay ni habrá una app Android nativa, ni un panel de conductor separado: Jorge es el
administrador y el único conductor, así que un segundo login para la misma persona no aportaba
nada — ver "Panel único" en `docs/decisions.md`. Si en el futuro se contrata a alguien más, esa
decisión se revisará entonces, no antes.

## Cómo funciona el ERP (el modelo de datos)

```
ContactMessage (formulario público)
        │  "Crear servicio" (botón en /admin → Formularios)
        ▼
    Customer ──┬── Vehicle   (el vehículo del cliente sobre el que se trabaja)
               │
               └── Service ──┬── Driver     (quién lo hace)
                              ├── Document   (fotos / documentos adjuntos)
                              └── Invoice    (factura, 0 o 1 por servicio)
```

- **Customer / Vehicle**: entidades de siempre de un ERP. Un cliente puede tener varios vehículos
  y varios servicios a lo largo del tiempo.
- **Driver**: no es una cuenta de acceso, es solo un registro (nombre, teléfono) para poder
  asignar servicios. Aquí no hay login de conductor — ver más abajo.
- **Service** es la entidad central: un trabajo concreto (recogida → entrega, o solo asistencia en
  el sitio), con un estado (`pending → assigned → in_progress → completed`, o `cancelled`). Si hay
  exactamente un conductor activo (el caso normal aquí), los servicios nuevos se le asignan solos
  y arrancan directamente en `assigned`.
- **Document**: cualquier archivo subido a un servicio desde `/admin` (documentación o, desde
  "Mis servicios", fotos del trabajo). Se guardan en `backend/uploads/` con un nombre aleatorio y
  se sirven por `GET /admin/services/uploads/{archivo}`, protegido por el mismo Basic Auth que el
  resto de `/admin`.
- **Invoice**: una factura simple (número, importe, pagada/pendiente) ligada a un servicio. No
  genera PDF, es solo registro — ver `docs/roadmap.md`.

### El formulario de contacto ya está conectado al ERP

Esto era un requisito explícito: no duplicar lo que la web pública ya recoge. En `/admin →
Formularios`, cada mensaje de contacto tiene un botón **"Crear servicio"** que:

1. Busca si ya existe un `Customer` con ese teléfono; si no, lo crea con los datos del mensaje.
2. Crea un `Service` con el tipo de servicio y la ubicación que el cliente ya escribió,
   enlazado a ese mensaje (`contact_message_id`) para no perder la trazabilidad.

A partir de ahí, el servicio se gestiona igual que uno creado directamente en `/admin`: asignar
vehículo/conductor, cambiar estado, poner precio, facturar.

## Cómo arrancarlo todo

### Backend

Ver `backend/README.md` para el detalle (primer arranque, migraciones). Resumen del día a día:

```
cd backend
.venv\Scripts\activate
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

API en `http://localhost:8000` (documentación interactiva en `/docs`).

### Frontend

```
cd frontend
npm install
npm run dev
```

Web en `http://localhost:3000`. `/admin` no aparece en ningún menú público (y está en `Disallow`
en `robots.txt`), pero es accesible directamente por URL. `/driver` sigue existiendo solo como
redirección a `/admin`, por si algún enlace antiguo apunta ahí.

### Credenciales

Un único login: `ADMIN_USERNAME` / `ADMIN_PASSWORD` en `backend/.env` (copia
`backend/.env.example` y rellénalo — nunca se sube a git). Los conductores se dan de alta desde
`/admin → Conductores` (nombre y teléfono), pero no tienen usuario ni contraseña propios — son
solo un registro para poder asignarles servicios.

### Producción (Render)

La web, el backend y la base de datos se despliegan en [Render](https://render.com) (Fráncfort),
descritos en `render.yaml`. **Cada push a `main` publica automáticamente** lo que haya cambiado
(`frontend/` → la web, `backend/` → la API, con las migraciones aplicadas solas). Guía completa,
variables de entorno y cómo publicar cambios sin romper nada: `docs/deployment_checklist.md`.

## Estructura del repositorio

```
GruasERP/
├── frontend/              # Next.js (App Router) — web pública + /admin
│   └── app/
│       ├── (es)/          # Web en castellano (el paréntesis no forma parte de la URL): una
│       │   │                carpeta por página, cada page.tsx con sus metadatos y su vista
│       │   ├── admin/     # Panel de administración: shell + una sección por pestaña
│       │   │                (incluye MyServicesSection.tsx, la vista de campo del conductor)
│       │   └── driver/    # Solo un redirect a /admin (compatibilidad con enlaces antiguos)
│       ├── ca/            # Web en catalán (/ca/...), mismas páginas con las direcciones traducidas
│       ├── views/         # Contenido de cada página, compartido por los dos idiomas
│       ├── api/           # Route handlers propios de Next (autocompletado, distancia)
│       ├── components/    # Componentes reutilizables de la web pública (textos en es y ca)
│       └── lib/           # Datos de la empresa, idiomas (i18n.ts), cliente API
├── backend/                # FastAPI + SQLAlchemy + Alembic
│   └── app/
│       ├── models.py        # Tablas: ContactMessage, Review + ERP (Customer, Vehicle, Driver, Service, Document, Invoice)
│       ├── schemas.py         # Esquemas Pydantic
│       ├── crud.py             # Acceso a datos (incluye la auto-asignación de conductor)
│       ├── auth.py              # HTTP Basic para /admin (login único)
│       ├── storage.py            # Subida de documentos/fotos a backend/uploads/
│       └── routers/               # Un router por recurso
├── docs/                    # Documentación del proyecto (arquitectura, roadmap, decisiones...)
├── render.yaml              # Configuración de producción en Render (Blueprint)
└── AGENTS.md                # Guía de desarrollo para agentes de IA (y humanos)
```

## Documentación relacionada

- `docs/backlog.md` — todo lo que falta, en una sola lista.
- `docs/current_state.md` — qué está hecho, con historial fechado.
- `docs/roadmap.md` — fases del proyecto (la web ya está en Fase 1 completada; el ERP que
  describe este README es la Fase 2 y el arranque de la Fase 3).
- `docs/database.md` — detalle de cada tabla.
- `docs/decisions.md` — decisiones de arquitectura, incluida "sin app nativa, todo PWA" y el
  hosting en Render.
- `docs/deployment_checklist.md` — despliegue en Render y cómo publicar cambios.
- `backend/README.md` — arranque del backend, migraciones, moderación de reseñas.

## Limitaciones conocidas (deliberadas, no son bugs)

- **Facturación básica**: las facturas son un registro (número/importe/pagada), no generan PDF.
- **Navegación del conductor**: un enlace a Google Maps (`/maps/dir/?destination=...`), no
  navegación turn-by-turn integrada.
- **Sin app nativa**: decisión definitiva, ver `docs/decisions.md`.
