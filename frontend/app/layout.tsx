import type { Metadata } from "next";
import { Geist, Geist_Mono, Archivo } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingActionButton from "./components/FloatingActionButton";
import StructuredData from "./components/StructuredData";
import Analytics from "./components/Analytics";
import ConfigWarningBanner from "./components/ConfigWarningBanner";
import { company } from "./lib/company";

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

const description =
  "Grúas Sánfer: auxilio en carretera y transporte de vehículos en Linyola (Lleida). Disponibles 24 horas, 365 días al año, allá donde nos necesites.";

export const metadata: Metadata = {
  metadataBase: new URL(company.domain),
  title: {
    template: `%s | ${company.name}`,
    default: `${company.name} - Auxilio en Carretera y Transporte de Vehículos`,
  },
  description,
  // El favicon (app/favicon.ico), el icono de iOS (app/apple-icon.tsx) y las imágenes de Open
  // Graph/Twitter (app/opengraph-image.tsx, app/twitter-image.tsx) se generan por convención de
  // archivos de Next.js — no hace falta declararlos aquí a mano.
  // openGraph y twitter llevan solo lo común a todo el sitio, sin título, descripción ni URL: así
  // Next.js rellena og:title/og:description (y los de X/Twitter) con el título y la descripción
  // de cada página. Si se pusieran aquí, todas las páginas se compartirían con los de la portada.
  // Tampoco conviene que una página defina su propio `openGraph`: Next.js no lo fusiona campo a
  // campo, lo sustituye entero y la página perdería la imagen de app/opengraph-image.tsx.
  openGraph: {
    siteName: company.name,
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  keywords: "grúa, auxilio en carretera, transporte de vehículos, cambio de ruedas, arranque de batería, baja de vehículos, Linyola, Lleida, Cataluña",
  authors: [{ name: company.name }],
  creator: company.name,
  publisher: company.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      // globals.css activa scroll-behavior: smooth para los enlaces a anclas (#servicio). Desde
      // Next.js 16 hay que pedir explícitamente que lo desactive al cambiar de página; si no, cada
      // navegación hace un scroll animado hasta arriba en vez de empezar directamente arriba.
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${archivo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ConfigWarningBanner />
        <StructuredData />
        <Navbar />
        <div className="h-16"></div>
        {children}
        <Footer />
        <FloatingActionButton />
        <Analytics />
      </body>
    </html>
  );
}