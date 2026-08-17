import { company } from "../lib/company";

// Datos estructurados (schema.org) para que Google entienda que esto es un negocio local de
// asistencia en carretera: ayuda a aparecer en Google Maps/búsquedas locales con más contexto
// (teléfono, horario, zona de cobertura) directamente en los resultados de búsqueda.
export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    name: company.name,
    image: `${company.domain}/images/Logo.png`,
    url: company.domain,
    telephone: company.phoneHref.replace("tel:", ""),
    email: company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      postalCode: company.address.postalCode,
      addressLocality: company.address.city,
      addressRegion: company.address.province,
      addressCountry: "ES",
    },
    areaServed: company.coverage.areas,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
