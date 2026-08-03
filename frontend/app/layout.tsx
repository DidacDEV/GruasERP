import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingActionButton from "./components/FloatingActionButton";
import { company } from "./lib/company";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Grúas Sánfer: auxilio en carretera y transporte de vehículos en Linyola (Lleida). Disponibles 24 horas, 365 días al año, allá donde nos necesites.";

export const metadata: Metadata = {
  title: {
    template: `%s | ${company.name}`,
    default: `${company.name} - Auxilio en Carretera y Transporte de Vehículos`,
  },
  description,
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: `${company.name} - Auxilio en Carretera y Transporte de Vehículos`,
    description,
    url: company.domain,
    siteName: company.name,
    images: [
      {
        url: `${company.domain}/og-image.png`,
        width: 1200,
        height: 630,
        alt: `${company.name} - Servicio de grúas profesional en Linyola (Lleida)`,
      },
    ],
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.name} - Auxilio en Carretera y Transporte de Vehículos`,
    description,
    images: [`${company.domain}/twitter-image.png`],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <div className="h-16"></div>
        {children}
        <Footer />
        <FloatingActionButton />
      </body>
    </html>
  );
}