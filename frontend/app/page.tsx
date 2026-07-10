import type { Metadata } from "next";
import { AnimatedFeatureSection } from "./components/AnimatedFeatureSection";
import { Hero } from "./components/Hero";

export const metadata: Metadata = {
  title: "Gruas Sanfer - Servicio de Grúas y Asistencia en Carretera",
  description: "Servicio confiable de grúas y asistencia en carretera para emergencias vehiculares. Disponibles 24/7 con respuesta rápida y precios transparentes.",
  keywords: "grúa, asistencia en carretera, servicio de grúa, remolque, auxilio mecánico, ayuda vehicular, emergencia vial, gruas sanfer",
};

const featureCardsData = [
  {
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zm0-4c1.105 0 2 .895 2 2s-.895 2-2 2-2-.895-2-2 .895-2 2-2zm0 10c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z" />
      </svg>
    ),
    title: "Respuesta rápida 24/7",
    description:
      "Estamos disponibles las 24 horas, los 7 días de la semana para atender cualquier emergencia vial.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zm0-4c1.105 0 2 .895 2 2s-.895 2-2 2-2-.895-2-2 .895-2 2-2zm0 6c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z" />
      </svg>
    ),
    title: "Equipamiento especializado",
    description:
      "Contamos con grúas modernas y equipamiento especializado para manejar cualquier tipo de vehículo.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m2 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Precios transparentes",
    description:
      "Precios claros y sin sorpresas. Le proporcionamos un presupuesto detallado antes de cualquier servicio.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z" />
      </svg>
    ),
    title: "Servicio profesional y certificado",
    description:
      "Nuestro equipo está capacitado y certificado para brindar un servicio seguro y profesional en todo momento.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z" />
      </svg>
    ),
    title: "Seguridad ante todo",
    description:
      "Prioritizamos la seguridad tanto de nuestro equipo como de los clientes y sus vehículos en cada intervención.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 22s8-4 8-10V5l-8-3-8 3h7z" />
      </svg>
    ),
    title: "Compromiso con la comunidad",
    description:
      "Somos parte de la comunidad y nos comprometemos a brindar un servicio honesto y confiable a nuestros vecinos.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 min-h-[calc(100vh-4rem)] bg-zinc-50 font-sans dark:bg-black">
      <Hero />
      <section className="relative z-10 mt-20 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-8">
          ¿Por qué elegirnos?
        </h2>
        <AnimatedFeatureSection>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featureCardsData.map((card, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 text-center hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700 animate-item">
                <div className="h-12 w-12 mx-auto mb-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center dark:bg-blue-900 dark:text-blue-400">
                  {card.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{card.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{card.description}</p>
              </div>
            ))}
          </div>
        </AnimatedFeatureSection>
      </section>
    </div>
  );
}
