import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingActionButton from "./components/FloatingActionButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Gruas Sanfer",
    default: "Gruas Sanfer - Servicio de Grúas y Asistencia en Carretera",
  },
  description: "Servicio confiable de grúas y asistencia en carretera para emergencias vehiculares. Disponibles 24/7 con respuesta rápida y precios transparentes.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Gruas Sanfer - Servicio de Grúas y Asistencia en Carretera",
    description: "Servicio confiable de grúas y asistencia en carretera para emergencias vehiculares. Disponibles 24/7 con respuesta rápida y precios transparentes.",
    url: "https://gruassaufer.com",
    siteName: "Gruas Sanfer",
    images: [
      {
        url: "https://gruassaufer.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Gruas Sanfer - Servicio de grúas profesional",
      },
    ],
    locale: "es_CL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gruas Sanfer - Servicio de Grúas y Asistencia en Carretera",
    description: "Servicio confiable de grúas y asistencia en carretera para emergencias vehiculares. Disponibles 24/7 con respuesta rápida y precios transparentes.",
    images: ["https://gruassaufer.com/twitter-image.png"],
  },
  keywords: "grúa, asistencia en carretera, servicio de grúa, remolque, auxilio mecánico, ayuda vial, emergencia vehicular, gruas sanfer",
  authors: [{ name: "Gruas Sanfer" }],
  creator: "Gruas Sanfer",
  publisher: "Gruas Sanfer",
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