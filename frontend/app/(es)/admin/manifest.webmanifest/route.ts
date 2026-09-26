import type { MetadataRoute } from "next";
import { company } from "../../../lib/company";

// Hace instalable el panel /admin como app (Fase 4, ver docs/roadmap.md): el conductor puede
// añadirlo a la pantalla de inicio de su móvil y usarlo como si fuera una app nativa.
// No se usa el archivo especial app/manifest.ts a propósito: Next.js lo enlaza en TODAS las
// páginas, y un cliente con Android podía acabar instalando "Grúas Sánfer - Panel" desde la web
// pública. Esta ruta solo la enlaza el panel (metadata.manifest en app/(es)/admin/page.tsx).
export const dynamic = "force-static";

export function GET() {
  const manifest: MetadataRoute.Manifest = {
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

  return Response.json(manifest, {
    headers: { "Content-Type": "application/manifest+json" },
  });
}
