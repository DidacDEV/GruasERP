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

One row per submission of the general contact form (`frontend/app/contact/ContactForm.tsx`).

| Column        | Type      | Notes                                                  |
|---------------|-----------|---------------------------------------------------------|
| id            | integer   | Primary key                                            |
| name          | string    |                                                         |
| email         | string    |                                                         |
| phone         | string    |                                                         |
| vehicle_type  | string    | One of the `<select>` options in the contact form       |
| service_type  | string    | One of the 5 service slugs in `frontend/app/lib/company.ts` |
| location      | text      | Free-text location/message                             |
| created_at    | timestamp | Set by the database (`server_default=now()`)            |

## reviews

One row per customer review submitted from the homepage (`ReviewForm.tsx`). Reviews are not shown
publicly until `is_published` is manually set to `true` — there is no moderation UI yet, so this is
done directly in the database (e.g. `psql`/pgAdmin) by the owner.

| Column       | Type      | Notes                                   |
|--------------|-----------|------------------------------------------|
| id           | integer   | Primary key                             |
| author_name  | string    |                                          |
| rating       | integer   | 1–5                                      |
| comment      | text      |                                          |
| is_published | boolean   | Default `false`                         |
| created_at   | timestamp | Set by the database                     |

No `customers`, `vehicles`, `services`, `invoices` or `expenses` tables exist yet — those belong to
the real ERP (Phase 3) and should be designed separately when that work starts.