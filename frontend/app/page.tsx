import type { Metadata } from "next";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import MainServices from "./components/MainServices";
import HowWeWork from "./components/HowWeWork";
import WhyChooseUs from "./components/WhyChooseUs";
import CoverageArea from "./components/CoverageArea";
import ReviewsCarousel from "./components/ReviewsCarousel";
import HomeFaq from "./components/HomeFaq";
import FinalCTA from "./components/FinalCTA";
import { company } from "./lib/company";

// La portada está en el mismo segmento que app/layout.tsx, así que su plantilla de título
// ("%s | Grúas Sánfer") no se le aplica: aquí el título se escribe completo, marca incluida.
// La portada se guarda ya hecha y se regenera como mucho cada 10 minutos (ISR), en vez de
// generarse en cada visita: así carga al instante y no depende de que el backend responda. Lo único
// que cambia es la lista de reseñas (ReviewsCarousel.tsx), que por eso tarda hasta 10 minutos en
// reflejar lo que se publica en /admin. Tiene que ser un número escrito tal cual (no 10 * 60).
export const revalidate = 600;

export const metadata: Metadata = {
  title: `Grúa 24 horas en Lleida y auxilio en carretera | ${company.name}`,
  description: `Grúa 24h desde Linyola (Lleida) a toda España: auxilio en carretera, arranque de batería, cambio de ruedas y transporte de vehículos. WhatsApp ${company.phoneDisplay}.`,
  alternates: { canonical: "/" },
  keywords: "grúa, auxilio en carretera, transporte de vehículos, cambio de ruedas, arranque de batería, baja de vehículos, Linyola, Lleida, Cataluña",
};

export default function Home() {
  return (
    <>
      <Hero />
      <section className="relative z-10 space-y-12 pb-16">
        <TrustBar />
        <MainServices />
        <HowWeWork />
        <WhyChooseUs />
        <CoverageArea />
        <ReviewsCarousel />
        <HomeFaq />
        <FinalCTA />
      </section>
    </>
  );
}