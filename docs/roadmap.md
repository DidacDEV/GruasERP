# Roadmap

This roadmap reflects the real priorities of the project as of 2026-08-04. It replaces the
previous version, which treated the corporate website as a single undifferentiated phase and did
not yet include the ERP breakdown below.

Progressive work such as visual polish, SEO refinement and responsive fixes is **not** listed as
its own phase: it happens continuously as part of every phase, not as a separate milestone.

Concrete pending tasks (including the rest of each phase) live in a single list:
`docs/backlog.md`.

---

## Phase 1 — Corporate Website & Foundations

Status: **Completed**

- Public corporate website (Home, Services, About Us, Contact, Presupuestos, legal pages)
- Real company information integrated (`docs/company_information.md`) — name, services, contact
  details, coverage, pricing basis
- Project architecture (Next.js frontend / FastAPI backend / PostgreSQL database)
- Backend API and database for what the public site collects (contact messages, reviews)
- Initial administrative panel at `/admin` (HTTP Basic Auth login, view/delete contact messages,
  publish/hide/delete reviews)

See `docs/current_state.md` for the detailed, dated history of this phase.

---

## Phase 2 — ERP Expansion

Status: **In progress — core built (2026-08-04)**

- ✅ Customer management (`/admin → Clientes`)
- ✅ Service management (`/admin → Servicios`) — status workflow, driver/vehicle assignment
- ✅ Vehicle management (`/admin → Vehículos`)
- ✅ Driver management (`/admin → Conductores`) — driver records for assignment (not login
  accounts; see the "Panel único" decision below)
- ✅ Document management (upload/list/delete files per service)
- ✅ Invoicing — basic record (number, amount, paid state), no PDF generation yet
- ✅ Statistics — counts and revenue totals (`/admin → Resumen`), no charts yet
- ✅ The public contact form is connected: a "Crear servicio" action turns a `ContactMessage`
  into a real `Customer` + `Service` (see `docs/current_state.md` and `docs/database.md`)

See `docs/database.md` for the schema and `README.md` (repo root) for how it's wired end to end.

---

## Phase 3 — Driver Panel

Status: **In progress — first version built and consolidated into `/admin` (2026-08-04)**

The driver's field-work tools live in `/admin → Mis servicios`, not a separate panel — Jorge is
both the administrator and the only driver, so a second login added friction without adding
separation of concerns. See "Panel único" in `docs/decisions.md` for the full reasoning.

- ✅ Service acceptance (`assigned` → `in_progress`)
- ✅ Auto-assignment: new services go straight to the sole active driver, no manual step
- ✅ Photos (upload from "Mis servicios", stored as `Document`)
- ✅ Signatures (captured on an HTML canvas, stored on the service)
- ✅ Navigation — a Google Maps directions link, not turn-by-turn navigation built into the app
- ✅ Service status tracking (`in_progress` → `completed`)
- ✅ Service history (recent past services shown on the same tab)
- ✅ Real push notifications when a new contact-form submission arrives, even with the panel
  closed (superseded the old polling-based in-app/browser notification — see Phase 4, 2026-09-21)

- ✅ Full service file ("expediente"): opening a service now shows a complete report — customer
  (with DNI/address), insurance (company/policy reused from the vehicle, claim number per
  incident), vehicle details, initial condition/damage checkboxes, photos, timestamps, signature,
  and final notes — instead of the earlier minimal status card (2026-08-05, see
  `docs/current_state.md`)

Remaining for this phase: nothing structural — future work here is refinement (e.g. richer photo
handling, offline support) rather than new capability, and naturally overlaps with Phase 4.

---

## Phase 4 — Progressive Web App (PWA)

Status: **Partly done** (2026-09-21, see `docs/CHANGELOG.md`)

- ✅ Push notifications (Web Push / VAPID + service worker, `public/sw.js`) — verified end-to-end,
  works with the panel/browser closed. Since 2026-09-26, a new web form's notification has an
  "Ocupado" button that opens WhatsApp with a ready-written message for the customer (Android only)
- ✅ Installation on mobile devices (`app/admin/manifest.webmanifest/route.ts` makes `/admin`
  installable; since 2026-09-24 only `/admin` links it, not the public website)
- ✅ Convert the ERP into a Progressive Web App — scoped to the above; no offline support yet
- ⬜ Offline improvements — not built

### Important architecture decision

The project will **not** build a separate native Android application.

Both the administrator's and the driver's tools will live inside the same ERP web application.
The PWA is only a way to run that same ERP on mobile devices — installable, with offline support —
sharing exactly the same codebase as the desktop/admin experience. There is no second app and no
second codebase to maintain.

This is a definitive architectural decision. See `docs/decisions.md` for the full reasoning.
