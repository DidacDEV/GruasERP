import type { MetadataRoute } from "next";
import { company, services } from "./lib/company";
import { pagePaths, serviceLanguagePaths, type Locale } from "./lib/i18n";

// Páginas públicas que Google debe indexar (Next.js lo sirve en /sitemap.xml), cada una en
// castellano y en catalán y con sus dos versiones enlazadas (hreflang): así Google sabe que son la
// misma página traducida. Las direcciones salen de lib/i18n.ts y el dominio, de company.domain.
// Sin lastModified a propósito: Google solo lo tiene en cuenta si es siempre exacto, y la fecha
// escrita a mano ya se había quedado desactualizada antes.
const PAGES: Record<Locale, string>[] = [
  pagePaths.home,
  pagePaths.services,
  ...services.map((service) => serviceLanguagePaths(service.id)),
  pagePaths.budget,
  pagePaths.about,
  pagePaths.contact,
  pagePaths.legalNotice,
  pagePaths.privacy,
];

function absoluteUrl(path: string): string {
  return path === "/" ? company.domain : `${company.domain}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((paths) =>
    (["es", "ca"] as const).map((locale) => ({
      url: absoluteUrl(paths[locale]),
      alternates: {
        languages: { es: absoluteUrl(paths.es), ca: absoluteUrl(paths.ca), "x-default": absoluteUrl(paths.es) },
      },
    }))
  );
}
