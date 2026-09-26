import type { Metadata } from "next";
import { Geist, Geist_Mono, Archivo } from "next/font/google";
import "../globals.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingActionButton from "./FloatingActionButton";
import StructuredData from "./StructuredData";
import Analytics from "./Analytics";
import ConfigWarningBanner from "./ConfigWarningBanner";
import { company } from "../lib/company";
import type { Locale } from "../lib/i18n";

// Estructura común de la web en los dos idiomas: <html lang>, fuentes, menú, pie, botón de WhatsApp
// y datos estructurados. La usan los dos layouts raíz, app/(es)/layout.tsx (castellano, incluido
// /admin) y app/ca/layout.tsx (catalán): un layout raíz por idioma es lo que permite que cada
// página diga su idioma en <html lang>.

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Fuente de titulares: más carácter que Geist Sans para h1/h2 y cifras destacadas
// (24h, 365, sin límite...). El cuerpo de texto se queda en Geist Sans.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

export const fontClassNames = `${geistSans.variable} ${geistMono.variable} ${archivo.variable}`;

const metadataTexts: Record<Locale, { defaultTitle: string; description: string; keywords: string; ogLocale: string }> = {
  es: {
    defaultTitle: `${company.name} - Auxilio en Carretera y Transporte de Vehículos`,
    description:
      "Grúas Sánfer: auxilio en carretera y transporte de vehículos en Linyola (Lleida). Disponibles 24 horas, 365 días al año, allá donde nos necesites.",
    keywords:
      "grúa, auxilio en carretera, transporte de vehículos, cambio de ruedas, arranque de batería, baja de vehículos, Linyola, Lleida, Cataluña",
    ogLocale: "es_ES",
  },
  ca: {
    defaultTitle: `${company.name} - Auxili en carretera i transport de vehicles`,
    description:
      "Grúas Sánfer: auxili en carretera i transport de vehicles a Linyola (Lleida). Disponibles 24 hores, 365 dies l'any, allà on ens necessitis.",
    keywords:
      "grua, auxili en carretera, transport de vehicles, canvi de rodes, arrencada de bateria, baixa de vehicles, Linyola, Lleida, Catalunya",
    ogLocale: "ca_ES",
  },
};

// Metadatos comunes a todas las páginas de un idioma (cada página añade su título, descripción y
// direcciones en los dos idiomas con languageAlternates, de lib/i18n.ts).
// El favicon (app/favicon.ico) y el icono de iOS (app/apple-icon.tsx) se generan por convención de
// archivos de Next.js; las imágenes de vista previa, con opengraph-image.tsx y twitter-image.tsx de
// cada idioma (app/(es)/ y app/ca/).
// openGraph y twitter llevan solo lo común a todo el sitio, sin título, descripción ni URL: así
// Next.js rellena og:title/og:description (y los de X/Twitter) con el título y la descripción
// de cada página. Si se pusieran aquí, todas las páginas se compartirían con los de la portada.
// Tampoco conviene que una página defina su propio `openGraph`: Next.js no lo fusiona campo a
// campo, lo sustituye entero y la página perdería su imagen de vista previa.
export function siteMetadata(locale: Locale): Metadata {
  const t = metadataTexts[locale];
  return {
    metadataBase: new URL(company.domain),
    title: {
      template: `%s | ${company.name}`,
      default: t.defaultTitle,
    },
    description: t.description,
    openGraph: {
      siteName: company.name,
      locale: t.ogLocale,
      alternateLocale: locale === "es" ? "ca_ES" : "es_ES",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
    },
    keywords: t.keywords,
    authors: [{ name: company.name }],
    creator: company.name,
    publisher: company.name,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  };
}

export default function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html
      lang={locale}
      // globals.css activa scroll-behavior: smooth para los enlaces a anclas (#servicio). Desde
      // Next.js 16 hay que pedir explícitamente que lo desactive al cambiar de página; si no, cada
      // navegación hace un scroll animado hasta arriba en vez de empezar directamente arriba.
      data-scroll-behavior="smooth"
      className={`${fontClassNames} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ConfigWarningBanner />
        <StructuredData locale={locale} />
        <Navbar locale={locale} />
        <div className="h-16"></div>
        {children}
        <Footer locale={locale} />
        <FloatingActionButton locale={locale} />
        <Analytics locale={locale} />
      </body>
    </html>
  );
}
