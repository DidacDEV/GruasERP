# Database

Database engine

PostgreSQL

ORM

SQLAlchemy

Migration system

Alembic

---

Database design will begin once the ERP requirements have been fully defined.

The objective is to design the database before writing any SQL or backend code.

Every table must have a clear purpose.

Avoid duplicated data.

Normalize the schema whenever appropriate.

---

# Current Schema (2026-08-03)

The ERP itself (customers, vehicles, services, invoices, expenses — Phase 3 of the roadmap) has not
started. What exists today is a narrower, already-needed slice: storage for the two forms the public
website collects from visitors. Two tables, defined in `backend/app/models.py`:

## contact_messages

One row per submission of the general contact form (`frontend/app/components/ContactForm.tsx`).

| Column        | Type      | Notes                                                  |
|---------------|-----------|---------------------------------------------------------|
| id            | integer   | Primary key                                            |
| name          | string    |                                                         |
| email         | string    |                                                         |
| phone         | string    |                                                         |
| vehicle_type  | string    | One of the `<select>` options in the contact form       |
| service_type  | string    | One of the 5 service ids (`id`) in `frontend/app/lib/company.ts` |
| location      | text      | Free-text location/message                             |
| created_at    | timestamp | Set by the database (`server_default=now()`)            |

## reviews

One row per customer review submitted from the homepage form (`ReviewForm.tsx`). That form was
removed on 2026-10-03: reviews are now requested on the Google Business Profile (`docs/seo.md`), so
no new rows arrive (see backlog proposal 16). Reviews are not shown publicly until `is_published`
is set to `true` from `/admin → Reseñas`.

| Column       | Type      | Notes                                   |
|--------------|-----------|------------------------------------------|
| id           | integer   | Primary key                             |
| author_name  | string    |                                          |
| rating       | integer   | 1–5                                      |
| comment      | text      |                                          |
| is_published | boolean   | Default `false`                         |
| created_at   | timestamp | Set by the database                     |

## ERP Schema (2026-08-04)

The real ERP (Phase 2 of `docs/roadmap.md`) now exists. Six tables in `backend/app/models.py`:

### customers

| Column     | Type      | Notes |
|------------|-----------|-------|
| id         | integer   | Primary key |
| name       | string    | |
| phone      | string    | |
| email      | string    | Nullable |
| dni        | string    | Nullable |
| address    | text      | Nullable |
| notes      | text      | Nullable |
| created_at | timestamp | |

`dni`/`address` are filled in from the driver's expediente (`docs/current_state.md`, "Expediente
completo de servicio") — editing them there `PATCH`es this record directly, it's not a
service-local copy.

### vehicles

The customer's vehicle being serviced — not the company's own truck (already documented in
`docs/company_information.md`).

| Column       | Type      | Notes |
|--------------|-----------|-------|
| id           | integer   | Primary key |
| customer_id  | integer   | FK → customers.id, `ON DELETE CASCADE` |
| vehicle_type | string    | Same options as the public forms (`automovil`, `4x4`, ...) |
| brand, model, plate | string | All nullable |
| color        | string    | Nullable |
| mileage_km   | integer   | Nullable |
| weight_kg, length_m | numeric | Nullable |
| insurance_company | string | Nullable |
| insurance_policy_number | string | Nullable |
| created_at   | timestamp | |

**Insurance lives here, not on `Service`**: the company and policy number don't change between
calls for the same car, so they're filled in once (from the driver's expediente,
`PATCH /admin/vehicles/{id}`) and pre-filled automatically on the vehicle's next service. What
*does* change per incident — the claim/assistance number and its notes — lives on `Service`
instead (`claim_number`, `insurance_notes` below). See `docs/decisions.md`.

### drivers

A driver record — **not** a login account. This company has one truck and the driver is the same
person as the administrator, so there's no separate driver authentication: everything is managed
from `/admin` (see `docs/decisions.md`, "Panel único"). This table exists only so a `Service` can
be assigned to someone by name, and so the auto-assignment described below has something to assign.

| Column         | Type      | Notes |
|----------------|-----------|-------|
| id             | integer   | Primary key |
| name, phone    | string    | |
| is_active      | boolean   | Deactivating a driver excludes them from auto-assignment without deleting their history |
| created_at     | timestamp | |

**Auto-assignment**: when a `Service` is created (directly from `/admin` or converted from a
`ContactMessage`) and there is exactly one active driver, it's assigned to them automatically and
its status starts at `assigned` instead of `pending` — see `_sole_active_driver_id()` in
`app/crud.py`. With zero or more than one active driver, assignment stays manual.

### services

The central entity: one job, from creation to completion.

| Column               | Type      | Notes |
|-----------------------|-----------|-------|
| id                    | integer   | Primary key |
| customer_id           | integer   | FK → customers.id, `ON DELETE CASCADE` |
| vehicle_id            | integer   | FK → vehicles.id, nullable, `ON DELETE SET NULL` |
| driver_id             | integer   | FK → drivers.id, nullable, `ON DELETE SET NULL` |
| contact_message_id    | integer   | FK → contact_messages.id, nullable — set when the service was created from a public contact form submission (`POST /admin/services/from-contact-message/{id}`) |
| service_type          | string    | Same 5 slugs as the public site. Editable after creation (`docs/current_state.md`) |
| status                | string    | `pending` → `assigned` → `in_progress` → `completed`, or `cancelled` from any state. Assigning a driver to a `pending` service auto-advances it to `assigned`; setting `completed` auto-sets `end_time` (see below) unless the request already includes one. |
| scheduled_at          | timestamp | The service's "official" date/time — filled in automatically at creation (`server_default=now()`) but editable, distinct from `created_at` (an audit timestamp, never edited) |
| pickup_location, delivery_location | text | `delivery_location` nullable (not every service type needs one) |
| price                 | numeric   | Nullable until quoted |
| notes                 | text      | Nullable |
| signature             | text      | Nullable; PNG as a base64 data URL, captured by the driver on completion |
| claim_number          | string    | Nullable. Insurance claim/assistance number — specific to this incident (company/policy live on `Vehicle`, see above) |
| insurance_notes       | text      | Nullable |
| payment_method        | string    | Nullable. One of `efectivo`, `bizum`, `transferencia`, `seguro`, `otro` (`docs/company_information.md`, "Formas de pago"). Filled in by the driver from the "Pago" section of the expediente; plain manual entry for now, no card-reader integration yet |
| initial_conditions    | JSON (`list[str]`) | Selected checkboxes from `InitialCondition` in `schemas.py` (`accidente`, `averia`, `sin_bateria`, `pinchazo`, `no_arranca`, `siniestro`, `inmovilizado`, `otro`). Defaults to `[]` |
| initial_conditions_notes | text   | Nullable |
| damages               | JSON (`list[str]`) | Selected checkboxes from `DamageArea` (`delantero`, `trasero`, `lateral_izquierdo`, `lateral_derecho`, `techo`, `lunas`, `llantas`, `otros`). Defaults to `[]` |
| damages_notes         | text      | Nullable |
| arrival_time, start_time, end_time | timestamp | All nullable. `end_time` is auto-set when the driver completes the service (see `status` above), but stays editable if it needs correcting |
| final_notes           | text      | Nullable; a longer free-text field for how the service was actually resolved |
| created_at, updated_at | timestamp | |

### documents

One row per file uploaded to a service — from `/admin` (documentation) or `/driver` (photos),
distinguished by `doc_type`.

| Column            | Type      | Notes |
|-------------------|-----------|-------|
| id                | integer   | Primary key |
| service_id        | integer   | FK → services.id, `ON DELETE CASCADE` |
| doc_type          | string    | `"document"` or `"photo"` |
| original_filename | string    | What the uploader's file was called |
| stored_filename    | string    | Unique random name on disk (`backend/uploads/`, `app/storage.py`) — never the original filename, to avoid collisions and avoid leaking the uploader's local file paths |
| uploaded_at        | timestamp | |

### invoices

One simple invoice per service — a record, not a generated PDF.

| Column          | Type      | Notes |
|-----------------|-----------|-------|
| id              | integer   | Primary key |
| service_id      | integer   | FK → services.id, unique (max one invoice per service), `ON DELETE CASCADE` |
| invoice_number  | string    | Unique, generated as `{year}-{sequential:04d}` |
| amount          | numeric   | |
| is_paid         | boolean   | |
| issued_at, paid_at | timestamp | `paid_at` set/cleared automatically when `is_paid` toggles |

### Cascade note

`customers.vehicles` and `customers.services` relationships use `passive_deletes=True`: deleting a
`Customer` relies on the database's `ON DELETE CASCADE` (declared on the foreign key) rather than
SQLAlchemy's ORM trying to null out the FK first — the FK columns are `NOT NULL`, so the ORM's
default behavior would fail with an integrity error. `services.documents` and `services.invoice`
use the ORM-level `cascade="all, delete-orphan"` instead, since those are owned outright by the
service (not shared), so an active `DELETE` from SQLAlchemy is the more explicit choice.

No `expenses` table yet — still pending, see `docs/roadmap.md` (Phase 2).