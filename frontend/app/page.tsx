import type { Metadata } from "next";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import MainServices from "./components/MainServices";
import HowWeWork from "./components/HowWeWork";
import WhyChooseUs from "./components/WhyChooseUs";
import CoverageArea from "./components/CoverageArea";
import ReviewsCarousel from "./components/ReviewsCarousel";
import FinalCTA from "./components/FinalCTA";

export const metadata: Metadata = {
  title: "Gruas Sanfer - Servicio de Grúas y Asistencia en Carretera",
  description: "Servicio confiable de grúas y asistencia en carretera para emergencias vehiculares. Disponibles 24/7 con respuesta rápida y precios transparentes.",
  keywords: "grúa, asistencia en carretera, servicio de grúa, remolque, auxilio mecánico, ayuda vehicular, emergencia vial, gruas sanfer",
};

export default function Home() {
  return (
    <>
      <Hero />
      <section className="relative z-10 mt-20 space-y-12 max-w-7xl mx-auto pb-16">
        <TrustBar />
        <MainServices />
        <HowWeWork />
        <WhyChooseUs />
        <CoverageArea />
        <ReviewsCarousel />
        <FinalCTA />
      </section>
    </>
  );
}