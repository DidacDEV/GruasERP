# Decisions

This file records important project decisions.

---

## Database

Selected

PostgreSQL

Reason

Professional, robust and highly compatible with FastAPI.

---

## Backend

Selected

FastAPI

Reason

Modern, fast, simple and ideal for learning.

---

## Frontend

Selected

Next.js

Reason

Professional framework widely used in industry.

---

## Styling

Selected

Tailwind CSS

Reason

Fast development and consistent design.

---

## AI

Primary Agent

OpenCode

Reason

Model independent and flexible.

Future support

Claude Code

Compatible without changing the project architecture.

---

## Mobile Access (2026-08-04)

Selected

A Progressive Web App (PWA) built on top of the same ERP web application.

Rejected alternative

A separate native Android application.

Reason

Both the administrator and the driver will use the same ERP web app — there is no admin app and a
different driver app. The PWA is only a way to install and run that single app on a phone (with
offline support and notifications), not a second product. A native app would mean a second
codebase duplicating the same business logic and UI for a one-truck, one-driver business, which
contradicts `docs/project_rules.md` (Rule 1 — Simplicity First, Rule 4 — Do Not Over Engineer).

Status

Definitive. This is not to be revisited unless the business itself changes significantly (e.g.
multiple trucks/drivers making a dedicated mobile app team viable).

See `docs/roadmap.md` (Phase 4) for where this fits in the project timeline.

---

## Panel único (2026-08-04)

Selected

One panel (`/admin`), one login. No separate driver authentication.

Reason

The first version of the driver panel (`/driver`) gave each driver their own username/password,
designed for a business where the driver and the administrator could be different people. In
practice, for this company Jorge is both: the owner/administrator and the only driver. A second
login for the same person to do the same job from a different URL was pure friction, not a real
separation of concerns.

`/driver` now redirects to `/admin`, which gained a "Mis servicios" tab with the field-oriented
actions (accept, upload photos, capture the customer's signature, get a navigation link) that used
to live on the separate panel. The `drivers` table lost its login fields (`username`,
`password_hash`, `password_salt`) — it's now just a record used for assignment, not authentication.

New services (created directly or converted from a contact message) are now auto-assigned to the
sole active driver, removing a manual step that made no sense when there is only one person to
assign to.

Status

Definitive for the current business reality (one truck, one driver who is also the owner). If a
second driver who is genuinely a different person from the administrator is ever hired, per-driver
login should be reconsidered then — not built ahead of that need (`docs/project_rules.md`, Rule 5).

---

## Login de /admin (2026-08-27)

Selected

HTTP Basic Auth with a single shared username and password (`ADMIN_USERNAME` / `ADMIN_PASSWORD`),
with no limit on login attempts.

Reason

Reviewed during the pre-launch audit (2026-08-27; see `docs/pre_launch_audit.md`), and the owner
decided to keep it as it is for now: only one person uses the panel (see "Panel único"), and this is
acceptable at this scale. The protection that matters is a long, unique password that is not used
anywhere else (`docs/deployment_checklist.md`, section 3).

Status

Current ("for now"). Revisit if more people need access to the panel.

---

## Hosting (2026-09-24)

Selected

Render for all three pieces (Next.js web, FastAPI backend, PostgreSQL), in the Frankfurt (EU)
region, on paid plans (~21.5 $/month), defined as code in `render.yaml` (a Render Blueprint).

Rejected alternatives

- Vercel (web) + Railway (backend and database), the earlier recommendation (2026-09-20): two
  providers, two accounts and two bills for a beginner to manage, and Vercel's free plan does not
  allow commercial use.
- A self-managed VPS: cheaper, but updates, backups and HTTPS certificates would be manual work.
- Render's free plans: no persistent disk (customer photos would be lost on every restart) and no
  pre-deploy migrations; the free database is deleted after 30 days and has no backups; and a free
  web service sleeps after 15 minutes, making the next visitor wait ~1 minute — not acceptable for
  a 24/7 tow service.

Reason

One dashboard and one bill; automatic deploys from GitHub (`main` = production); HTTPS, database
recovery and daily disk snapshots included; migrations applied automatically before each deploy;
customer data stays in the EU. The configuration lives in the repo, versioned and commented, instead
of only in a web dashboard.

Status

Current. Revisit if the monthly cost or the outbound traffic (5 GB/month included) grows
significantly. Operating guide: `docs/deployment_checklist.md`.

---

## Mapa de Google Maps (2026-09-25, changed on 2026-09-26 and on 2026-10-03)

Selected (2026-10-03)

The embedded Google Maps map (homepage coverage section and `/contacto`, `GoogleMapEmbed.tsx`)
loads with the page, for every visitor, without asking. The cookie banner only covers Google
Analytics.

History

- 2026-09-25: load the map with the page; backlog proposal 6 (a "Ver mapa" button) was rejected and
  the low risk under the cookie law was accepted to keep the map visible.
- 2026-09-26: the map waited for consent: it loaded if the visitor accepted the cookie banner, or
  after pressing "Ver el mapa" (only for that visit). The reason was that Google was believed to
  set its cookies when showing the map, and the site was getting a banner anyway (backlog proposal
  14).
- 2026-10-03: the owner asked for the maps to work without anyone having to turn them on. Tested
  that day in Chrome (Playwright): in a clean browser, the map sets no cookies and stores nothing
  (no `localStorage` or IndexedDB), not even after dragging and zooming. What it does do is what any
  embedded Google content does: if the visitor already has Google cookies (for example, signed in
  to a Google account), the browser sends them to Google with the map's requests.

Rejected alternatives

- Keep waiting for consent ("Ver el mapa"): the owner wants the map visible without a click.
- An OpenStreetMap map instead of Google's (also tested on 2026-10-03: no cookies and no stored
  data, and it never sends Google cookies). It is the zero-risk option, but it looks different
  from the map people know, and the owner asked for the existing maps to work.

Reason

The Spanish cookie law (LSSI-CE, art. 22.2) is about storing or reading data on the visitor's
device. Since the map stores nothing, the only remaining point is Google receiving the cookies it
already had. That risk is low and was already accepted on 2026-09-25, when it was believed to be
higher. The privacy policy says so in its cookies section, with legitimate interest (showing where
the business is) as the legal basis for showing the map.

Status

Current. If Google changes the map and it starts setting cookies, or if the privacy reviewer
disagrees, the options are going back to the 2026-09-26 behaviour (the code is in git history,
commit `614f0dd`) or switching to OpenStreetMap.

---

## Visor 3D y fotos "próximamente" en /sobre-nosotros (2026-09-25)

Selected

Keep the "Visor 3D en construcción" notice and the "próximamente" photo placeholders visible on
`/sobre-nosotros`.

Rejected alternative

Hide them until the final 3D models and photos exist (backlog proposal 5).

Status

Current, until the final models and photos arrive (`docs/backlog.md`, section 5).