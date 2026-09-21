import type { MetadataRoute } from "next";
import { company } from "./lib/company";

// Hace instalable el panel /admin como app (Fase 4, ver docs/roadmap.md): el conductor puede
// añadirlo a la pantalla de inicio de su móvil y usarlo como si fuera una app nativa. start_url
// abre directamente en el panel, no en la web pública, que es lo único que este manifest cubre.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${company.name} - Panel`,
    short_name: "Grúas Sánfer",
    description: "Panel de administración y parte de trabajo del conductor.",
    start_url: "/admin",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#dc2626",
    icons: [
      { src: "/pwa-icon-192", sizes: "192x192", type: "image/png" },
      { src: "/pwa-icon-512", sizes: "512x512", type: "image/png" },
    ],
  };
}
