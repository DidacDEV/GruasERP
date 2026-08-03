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
  title: "Grúas Sánfer - Auxilio en Carretera y Transporte de Vehículos",
  description: "Grúas Sánfer: auxilio en carretera y transporte de vehículos en Linyola (Lleida). Disponibles 24 horas, 365 días al año, allá donde nos necesites.",
  keywords: "grúa, auxilio en carretera, transporte de vehículos, cambio de ruedas, arranque de batería, baja de vehículos, Linyola, Lleida, Cataluña",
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