type GoogleMapEmbedProps = {
  // Dirección o lugar que Google geocodificará para centrar el mapa.
  query?: string;
  // Nivel de zoom (0 = mundo entero, 15 = calle).
  zoom?: number;
  // Título accesible del iframe (lectores de pantalla).
  title?: string;
  // Clases para controlar el tamaño desde donde se usa.
  className?: string;
};

// Linyola por defecto (comarca del Pla d'Urgell, Lleida).
// Usamos el nombre del lugar en vez de coordenadas: Google coloca el pin exacto.
const DEFAULT_QUERY = "Linyola, Lleida, Spain";
// Se escribe igual en castellano y en catalán.
const DEFAULT_TITLE = "Mapa de Linyola — Grúas Sánfer";
const DEFAULT_ZOOM = 13;

// Embed público de Google Maps sin API key, sin dependencias y sin coste.
// output=embed es obligatorio para que Google permita incrustar el iframe.
// Se carga con la página, sin pedir permiso (docs/decisions.md, "Mapa de Google Maps"): comprobado
// el 2026-10-03, no instala cookies ni guarda datos en el navegador. Lo que sí hace el navegador es
// enviar a Google las cookies de Google que ya tuviera; lo explica la política de privacidad.
// loading="lazy": no se descarga hasta que el mapa está cerca de la pantalla.
export default function GoogleMapEmbed({
  query = DEFAULT_QUERY,
  zoom = DEFAULT_ZOOM,
  title = DEFAULT_TITLE,
  className = "",
}: GoogleMapEmbedProps) {
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&output=embed`;

  return (
    <iframe
      title={title}
      src={src}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      className={className}
    />
  );
}
