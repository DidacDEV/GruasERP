import type { MetadataRoute } from "next";
import { company, services } from "./lib/company";

// Páginas públicas que Google debe indexar (Next.js lo sirve en /sitemap.xml). Antes era un
// public/sitemap.xml escrito a mano con el dominio repetido en cada URL; generarlo aquí hace que
// company.domain (app/lib/company.ts) sea el único sitio donde cambiar el dominio real, y que las
// páginas de cada servicio salgan solas de `services`.
// Sin lastModified a propósito: Google solo lo tiene en cuenta si es siempre exacto, y la fecha
// escrita a mano ya se había quedado desactualizada antes.
const PUBLIC_PATHS = [
  "/",
  "/servicios",
  ...services.map((service) => `/servicios/${service.slug}`),
  "/presupuestos",
  "/sobre-nosotros",
  "/contacto",
  "/aviso-legal",
  "/politica-de-privacidad",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PATHS.map((path) => ({
    url: path === "/" ? company.domain : `${company.domain}${path}`,
  }));
}
