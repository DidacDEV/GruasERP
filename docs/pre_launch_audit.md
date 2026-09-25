# Auditoría pre-lanzamiento (2026-08-27)

> **Documento histórico: la auditoría ya está resuelta** (estado punto por punto al final). Se
> conserva porque el código cita sus puntos (🔴 #1, 🟡 #3...) para explicar por qué existe. Lo único
> que sigue pendiente, el IVA de la factura, está en `docs/backlog.md`.

Repaso general de toda la web (frontend público, backend, panel `/admin`) hecho antes del
despliegue a producción. Es una revisión de solo lectura — nada de lo listado aquí se ha
corregido todavía. Sirve como checklist para decidir qué se aborda antes de lanzar y qué se deja
para después.

No incluye el método de login de `/admin` (HTTP Basic Auth, sin límite de intentos) — se revisó
aparte el mismo día y el propietario decidió explícitamente dejarlo tal cual por ahora.

---

## 🔴 No está bien / roto

1. **`NEXT_PUBLIC_API_URL` (frontend) y `CORS_ORIGINS` (backend) caen a `localhost` por defecto**
   si no se configuran en el hosting real (`frontend/app/lib/api.ts`, `backend/app/config.py`).
   Si se olvida, el sitio se ve bien pero el formulario de contacto, las reseñas y la calculadora
   de presupuestos dejan de funcionar sin ningún error visible que explique por qué. Es el fallo
   más probable el día del lanzamiento.
2. **`node_modules/` de la raíz del repo está commiteado a git** (~194 MB, ~7195 ficheros). El
   `.gitignore` de la raíz no lo excluye (el de `frontend/` sí). Parece un `npm install` hecho por
   error desde la raíz en vez de desde `frontend/`. Infla el repo para siempre a menos que se
   reescriba el historial.
3. **Los números de factura se pueden duplicar** (`backend/app/crud.py`, `create_invoice`). Se
   calculan como "nº de facturas de este año + 1"; si se borra una factura, la siguiente reutiliza
   un número ya emitido. Problema legal real para la numeración fiscal en España, no cosmético.
4. **Borrar una foto o documento de un servicio no pide confirmación**
   (`frontend/app/admin/ServicesSection.tsx`, `ServiceExpediente.tsx`), a diferencia de todos los
   demás borrados del panel (clientes, vehículos, servicios, facturas...). Ahora que borrar también
   elimina el archivo físico del disco, un toque accidental destruye para siempre una foto o
   documento real de un cliente.
5. **El banner de cookies y el botón flotante de WhatsApp se solapan en móvil**
   (`Analytics.tsx` vs `FloatingActionButton.tsx`, ambos `fixed` en la esquina inferior) — mala
   primera impresión justo donde compiten por el mismo espacio.
6. **La política de privacidad no coincide con la realidad del negocio**
   (`frontend/app/privacy-policy/page.tsx`): dice que se procesan pagos por la web y que los datos
   "pueden compartirse con partners estratégicos" — ninguna de las dos cosas es cierta (el pago es
   efectivo/Bizum/transferencia/seguro, fuera de la web). Riesgo legal real al publicarlo tal cual.
7. **El FAQ de Presupuestos afirma "sí, colaboramos con aseguradoras"**
   (`PresupuestosContent.tsx`) cuando en realidad todavía no hay ninguna confirmada (ver
   `docs/company_information.md`, "Pendiente de confirmar"). Puede pillar al propietario si un
   cliente pregunta por una aseguradora concreta.

## 🟡 Falta

1. **No hay plan de despliegue real para el backend** — `backend/README.md` solo documenta
   `uvicorn --reload` en local. Falta decidir hosting, proceso real (gunicorn/uvicorn workers),
   HTTPS, y quién ejecuta las migraciones (`alembic upgrade head`) en cada deploy.
2. **`backend/uploads/` (fotos, documentos y firmas de clientes reales) no tiene copia de
   seguridad** y puede no sobrevivir si el hosting usa disco efímero — un reinicio del servidor
   podría borrarlo todo. Necesita disco persistente o almacenamiento externo antes de que haya
   datos reales de por medio.
3. **Los formularios públicos (contacto, reseñas) no tienen ninguna protección antispam**
   (`backend/app/routers/contact.py`, `reviews.py`) — en cuanto Google indexe `/contact` es
   cuestión de tiempo que lleguen bots, y cada mensaje dispara un aviso en vivo en el panel.
4. **Subir un documento/foto no valida tipo ni tamaño de archivo** (`backend/app/storage.py`) — se
   puede subir cualquier cosa, de cualquier tamaño.
5. **La firma del cliente (base64) no tiene límite de tamaño** (`Service.signature` en
   `backend/app/schemas.py`), ni hay un límite general de tamaño de petición en la API.
6. **La factura imprimible no desglosa el IVA**
   (`frontend/app/admin/facturas/[id]/FacturaPrintContent.tsx`) — antes de emitir facturas reales,
   confirmar con el propietario su situación fiscal (autónomo con IVA, exento...) porque puede que
   la factura no sea válida tal cual.
7. **Falta una checklist de variables de entorno** para el día del despliegue (une los puntos 1 y
   3 de "roto").
8. `/privacy-policy` y `/terms-conditions` no están en `frontend/public/sitemap.xml`.
9. No hay página 404 personalizada ni pantalla de error propia (usa las de Next.js por defecto).

## 🟢 Mejoraría

1. **El vídeo de fondo del hero pesa 14 MB** (`public/media/0711.mp4`, autoplay) — pesado para el
   primer segundo de carga en móvil, merece compresión antes de lanzar.
2. Hay un segundo vídeo de 10 MB (`public/media/00000.mp4`) que no se usa en ningún sitio —
   candidato a borrar.
3. Reconsiderar que `/uploads/` no requiera autenticación (solo se protege por nombre de archivo
   aleatorio) — era un tradeoff aceptable en desarrollo, ahora hay datos reales de clientes de por
   medio.
4. `sitemap.xml` tiene fechas `lastmod` desactualizadas pese a cambios recientes (rediseño de
   about-us, precio de presupuestos...).
5. Ninguna clave foránea tiene índice explícito en la base de datos (`backend/app/models.py`) —
   irrelevante al volumen actual, barato de añadir.
6. `ThreeDModelViewer.css` no tiene variante de modo oscuro en su cabecera (colores fijos).
7. Los mensajes de error de `ContactForm`/`ReviewForm` son genéricos, no distinguen "sin conexión"
   de "error del servidor".
8. Repaso final con el propietario antes de lanzar: nombres de aseguradoras y fotos reales (ya
   trackeado en `docs/company_information.md`, es solo recordatorio de que toca ahora).

---

*Auditoría realizada: 2026-08-27. Ninguno de estos puntos se ha corregido todavía — pendiente de
decidir con el propietario qué se aborda antes del lanzamiento y qué se deja para después.*

---

## Estado (2026-08-28)

Repasado punto por punto con el propietario. Detalle completo en `docs/CHANGELOG.md`
("Auditoría pre-lanzamiento: cierre de los puntos 🔴/🟡/🟢" — 2026-08-28).

**🔴 No está bien / roto**: 1-7 corregidos. El punto 2 (node_modules en git) tiene el `.gitignore`
arreglado y los ficheros borrados de disco; **reescribir el historial para quitarlo del pasado
del repo queda pendiente de que el propietario ejecute el comando indicado en el changelog** (git
stuff lo hace un humano, ver `AGENTS.md`).

**🟡 Falta**: 3, 4, 5, 8, 9 corregidos. 1 y 2 (plan de despliegue, backup de `backend/uploads/`)
son decisiones de infraestructura sin hosting decidido todavía — documentadas como checklist en
`docs/deployment_checklist.md`, no resueltas (no hay nada que "corregir" hasta elegir dónde alojar
el proyecto). 6 (IVA en factura) queda explícitamente pendiente: el propietario decidió que
primero hace falta una pestaña de datos fiscales del cliente, que no es parte de esta sesión.
7 (checklist de variables de entorno) cubierto también por `docs/deployment_checklist.md`.

**🟢 Mejoraría**: 3, 5, 6, 7 corregidos. 1 y 2 (vídeos del hero) se dejaron tal cual a petición
expresa del propietario. 4 (sitemap `lastmod`) corregido de paso. 8 (repaso final con el
propietario) sigue siendo una tarea humana, no de código.

## Estado (2026-09-24)

- **🔴 #2** (`node_modules/` en el historial): resuelto del todo. `main` se subió a GitHub con
  push forzado y el historial remoto ya no contiene `node_modules/`.
- **🟡 #1** (plan de despliegue): resuelto. Render, con el proceso de producción, HTTPS y
  `alembic upgrade head` automático antes de cada despliegue, en `render.yaml` y
  `docs/deployment_checklist.md`.
- **🟡 #2** (`backend/uploads/` sin disco persistente ni copias): resuelto en la configuración.
  Disco persistente de 5 GB con copia diaria guardada 7 días; la base de datos se puede recuperar
  hasta 3 días atrás y se descarga una copia al mes (sección 2 del checklist).
- **🟡 #6** (IVA en la factura): sigue pendiente (`docs/backlog.md`, secciones 1 y 6).
