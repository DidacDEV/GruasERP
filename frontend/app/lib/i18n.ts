import type { Metadata } from "next";
import { getServices, type ServiceId, type ServiceInfo } from "./company";

// Idiomas de la web pública. El castellano va sin prefijo (las URLs de siempre) y el catalán, bajo
// /ca con las direcciones traducidas (/ca/serveis...), que es lo mejor para salir en las búsquedas
// en catalán. Cada idioma tiene su propio layout raíz: app/(es)/layout.tsx y app/ca/layout.tsx.
// El panel /admin solo existe en castellano.
export type Locale = "es" | "ca";

// Dirección de cada página pública en los dos idiomas. Una página nueva necesita una línea aquí, su
// page.tsx en app/(es)/ y en app/ca/, y su entrada en app/sitemap.ts.
export const pagePaths = {
  home: { es: "/", ca: "/ca" },
  services: { es: "/servicios", ca: "/ca/serveis" },
  budget: { es: "/presupuestos", ca: "/ca/pressupostos" },
  about: { es: "/sobre-nosotros", ca: "/ca/qui-som" },
  contact: { es: "/contacto", ca: "/ca/contacte" },
  legalNotice: { es: "/aviso-legal", ca: "/ca/avis-legal" },
  privacy: { es: "/politica-de-privacidad", ca: "/ca/politica-de-privacitat" },
} satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof pagePaths;

export function servicePath(service: ServiceInfo, locale: Locale): string {
  return `${pagePaths.services[locale]}/${service.slug}`;
}

// Parámetro del formulario de contacto que preselecciona un servicio (/contacto?servicio=...).
export const contactServiceParam: Record<Locale, string> = { es: "servicio", ca: "servei" };

export function contactServicePath(service: ServiceInfo, locale: Locale): string {
  return `${pagePaths.contact[locale]}?${contactServiceParam[locale]}=${service.slug}`;
}

// URL canónica y versiones en cada idioma (etiquetas hreflang), para el `metadata` de cada página:
// así Google sabe que /servicios y /ca/serveis son la misma página en dos idiomas y enseña a cada
// persona la suya. "x-default" es la que se usa si el idioma del buscador no es ninguno de los dos.
export function languageAlternates(paths: Record<Locale, string>, locale: Locale): Metadata["alternates"] {
  return {
    canonical: paths[locale],
    languages: { es: paths.es, ca: paths.ca, "x-default": paths.es },
  };
}

export function pageAlternates(page: PageKey, locale: Locale): Metadata["alternates"] {
  return languageAlternates(pagePaths[page], locale);
}

// Dirección de la página de un servicio en cada idioma (/servicios/... y /ca/serveis/...).
export function serviceLanguagePaths(serviceId: ServiceId): Record<Locale, string> {
  const paths = { es: pagePaths.services.es, ca: pagePaths.services.ca };
  for (const each of ["es", "ca"] as const) {
    const service = getServices(each).find((s) => s.id === serviceId);
    if (service) paths[each] = servicePath(service, each);
  }
  return paths;
}

export function serviceAlternates(serviceId: ServiceId, locale: Locale): Metadata["alternates"] {
  return languageAlternates(serviceLanguagePaths(serviceId), locale);
}

// Dirección de la misma página en el otro idioma, para el botón ES | CA. Si no se encuentra (una
// dirección que no es una página pública), lleva a la portada de ese idioma.
export function translatePath(pathname: string, target: Locale): string {
  for (const paths of Object.values(pagePaths)) {
    if (paths.es === pathname || paths.ca === pathname) return paths[target];
  }
  for (const from of ["es", "ca"] as const) {
    const prefix = `${pagePaths.services[from]}/`;
    if (!pathname.startsWith(prefix)) continue;
    const service = getServices(from).find((s) => s.slug === pathname.slice(prefix.length));
    const translated = service && getServices(target).find((s) => s.id === service.id);
    if (translated) return servicePath(translated, target);
  }
  return pagePaths.home[target];
}

// Números con la coma decimal de cada idioma: 27,54 € y 30,6 km.
export function formatNumber(value: number, locale: Locale, decimals: number): string {
  return new Intl.NumberFormat(locale === "ca" ? "ca-ES" : "es-ES", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}
