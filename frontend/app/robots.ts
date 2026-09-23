import type { MetadataRoute } from "next";
import { company } from "./lib/company";

// Next.js lo sirve en /robots.txt. Mismas reglas que el antiguo public/robots.txt, pero con el
// dominio del sitemap sacado de company.domain en vez de escrito a mano.
// "/admin/" (con barra) deja que Google rastree /admin y vea su noindex, pero no las fichas
// internas (/admin/clientes/..., /admin/facturas/...).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/driver/", "/api/"],
    },
    sitemap: `${company.domain}/sitemap.xml`,
  };
}
