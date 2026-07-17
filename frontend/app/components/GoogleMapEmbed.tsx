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
const DEFAULT_TITLE = "Mapa de Linyola — Gruas Sanfer";
const DEFAULT_ZOOM = 13;

// Embed público de Google Maps sin API key, sin dependencias y sin coste.
// output=embed es obligatorio para que Google permita incrustar el iframe.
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
