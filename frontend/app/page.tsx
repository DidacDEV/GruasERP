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
    <div className="flex flex-col flex-1 min-h-[calc(100vh-4rem)] bg-zinc-50 font-sans dark:bg-black">
      <Hero />
      <section className="relative z-10 mt-20 space-y-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="animate-fade-up delay-150">
          <TrustBar />
        </div>
        <div className="animate-fade-up delay-300">
          <MainServices />
        </div>
        <div className="animate-fade-up delay-450">
          <HowWeWork />
        </div>
        <div className="animate-fade-up delay-600">
          <WhyChooseUs />
        </div>
        <div className="animate-fade-up delay-750">
          <CoverageArea />
        </div>
        <div className="animate-fade-up delay-900">
          <ReviewsCarousel />
        </div>
        <div className="animate-fade-up delay-1050">
          <FinalCTA />
        </div>
      </section>
    </div>
  );
}