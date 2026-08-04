# Changelog

## Cambio de motor de autocompletado de direcciones: Nominatim → Photon

- El autocompletado de direcciones seguía fallando en calles ambiguas (p. ej. "Carrer Balmes 20"
  sin población resolvía a Tarragona en vez de a la zona de Lleida/Barcelona) porque el sesgo
  geográfico de Nominatim (`viewbox`) es solo una pista débil que la relevancia por texto libre
  ignora fácilmente. Además, las políticas de uso de Nominatim prohíben expresamente las
  búsquedas de tipo autocompletado (una petición por cada letra escrita), que es justo el patrón
  que usa este formulario.
- Sustituido por [Photon](https://photon.komoot.io) (Komoot): mismo origen de datos
  (OpenStreetMap), gratuito y sin API key igual que el resto de servicios de mapas del proyecto,
  pero diseñado específicamente para autocompletado mientras se escribe. Su sesgo por
  `lat`/`lon`/`zoom` sí prioriza de forma efectiva direcciones cercanas a Linyola sin descartar
  direcciones lejanas explícitas (verificado con "Gran Via, Madrid"). Además ya separa
  calle/número/población en campos propios, eliminando la lógica frágil que intentaba adivinar si
  el nombre de un negocio se había colado en la etiqueta.
- El contrato de la respuesta no cambió, así que `AddressAutocomplete.tsx` y sus dos formularios
  (Presupuestos y Contacto) no necesitaron ningún cambio.

## Corrección del buscador de calles y reutilización en el formulario de contacto

- El buscador de direcciones (`/api/address-suggestions`, usado en Presupuestos) no encontraba o
  encontraba mal algunas calles: sin sesgo geográfico, una búsqueda corta o sin ciudad podía
  devolver una calle homónima en otro pueblo, o incluso un lugar en Suiza o Alemania antes que
  una calle española. Corregido priorizando (sin descartar) resultados de España peninsular y
  Baleares.
- Las sugerencias mostraban a veces el nombre de un negocio pegado a la dirección (p. ej.
  "Adpone, 200, Carrer de Balmes..."), en vez de la dirección en sí. Ahora se reconstruye una
  etiqueta corta y reconocible a partir de calle + número + población, solo cuando el resultado
  es realmente una dirección (evita etiquetar mal resultados como estaciones o comercios).
- El componente `AddressAutocomplete` se movió a `app/components/` (antes solo vivía en
  `app/presupuestos/`) y ahora también se usa en el campo "Ubicación actual" del formulario de
  contacto, con el mismo límite de caracteres y contador que el resto del formulario.

## Corrección de borrado, límites de caracteres y carrusel de reseñas

- Corregido el error "Failed to fetch" al eliminar una reseña o un formulario desde `/admin`: el
  middleware CORS del backend no incluía `DELETE` en `allow_methods`, así que el navegador
  bloqueaba la petición antes de que llegara al servidor.
- Límites de caracteres más razonables para el formulario de contacto (ubicación: 2000 → 500) y
  para las reseñas (comentario: 2000 → 500), reflejados también en el frontend con `maxLength` y
  un contador de caracteres visible en ambos textareas.
- Las reseñas publicadas en la home ahora se muestran en un carrusel (una reseña visible a la vez,
  con flechas, indicadores y avance automático) en vez de una cuadrícula estática.

## Borrado de formularios y reseñas + arranque rápido del backend

- Botón para eliminar formularios de contacto y reseñas desde `/admin` (con confirmación).
- Endpoints `DELETE /admin/contact-messages/{id}` y `DELETE /admin/reviews/{id}`.
- Aviso "backend apagado" con botón de reintentar conexión en la página admin.
- Script `backend/start-server.bat` para arrancar el backend con doble clic.

