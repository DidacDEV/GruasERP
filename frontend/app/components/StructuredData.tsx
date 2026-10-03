import { company, companyTexts, getServices } from "../lib/company";
import { servicePath, type Locale } from "../lib/i18n";

const es = {
  description:
    "Grúa y asistencia en carretera 24 horas, 365 días al año, desde Linyola (Lleida): auxilio en carretera, arranque de batería, cambio de ruedas, transporte y baja de vehículos.",
  catalogName: "Servicios de grúa y asistencia en carretera",
  region: "Cataluña",
  inLanguage: "es-ES",
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    description:
      "Grua i assistència en carretera 24 hores, 365 dies l'any, des de Linyola (Lleida): auxili en carretera, arrencada de bateria, canvi de rodes, transport i baixa de vehicles.",
    catalogName: "Serveis de grua i assistència en carretera",
    region: "Catalunya",
    inLanguage: "ca-ES",
  },
};

// Datos estructurados (schema.org) para que Google entienda que esto es un negocio local de
// grúa y asistencia en carretera: ayuda a aparecer en Google Maps/búsquedas locales con más
// contexto (teléfono, horario, zona de servicio, servicios) directamente en los resultados.
// - AutomotiveBusiness: el negocio en sí, el mismo en los dos idiomas (mismo @id), con los textos y
//   las páginas de servicio del idioma de la página. Los servicios salen de lib/company.ts. En
//   sameAs, los perfiles del negocio en otros sitios (hoy, la ficha de Google; cuando existan, las
//   redes sociales): así Google sabe que son el mismo negocio que la web.
// - WebSite: le dice a Google qué nombre mostrar como nombre del sitio en los resultados.
// Se puede validar con https://search.google.com/test/rich-results una vez publicada la web.
export default function StructuredData({ locale }: { locale: Locale }) {
  const t = texts[locale];
  const businessId = `${company.domain}/#empresa`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutomotiveBusiness",
        "@id": businessId,
        name: company.name,
        description: t.description,
        url: company.domain,
        logo: `${company.domain}/images/Logo.png`,
        // Fotos reales de la grúa (las mismas que se ven en /sobre-nosotros).
        image: [`${company.domain}/images/grua_2coches.png`, `${company.domain}/images/grua.png`],
        telephone: company.phoneHref.replace("tel:", ""),
        email: company.email,
        sameAs: [company.googleProfileUrl],
        founder: { "@type": "Person", name: company.founder },
        address: {
          "@type": "PostalAddress",
          streetAddress: company.address.street,
          postalCode: company.address.postalCode,
          addressLocality: company.address.city,
          addressRegion: company.address.province,
          addressCountry: "ES",
        },
        // Zona de servicio (docs/company_information.md, "SEO → Cobertura"). "Internacional" no
        // es un lugar que schema.org pueda representar, así que se queda fuera de esta lista.
        areaServed: [
          { "@type": "City", name: company.address.city },
          { "@type": "AdministrativeArea", name: company.address.province },
          { "@type": "AdministrativeArea", name: t.region },
          { "@type": "Country", name: companyTexts[locale].country },
        ],
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
        paymentAccepted: companyTexts[locale].paymentMethods.join(", "),
        currenciesAccepted: "EUR",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: t.catalogName,
          itemListElement: getServices(locale).map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.shortDescription,
              url: `${company.domain}${servicePath(service, locale)}`,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${company.domain}/#web`,
        name: company.name,
        url: company.domain,
        inLanguage: t.inLanguage,
        publisher: { "@id": businessId },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Escapar "<" es la recomendación de Next.js para JSON-LD (docs de Next, guía "JSON-LD"):
      // evita que un texto con "</script>" pudiera cerrar la etiqueta antes de tiempo.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
