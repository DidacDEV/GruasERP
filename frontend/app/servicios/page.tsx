import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaCalculator, FaCheckCircle } from "react-icons/fa";
import { company, services } from "../lib/company";
import { AnimatedFeatureSection } from "../components/AnimatedFeatureSection";
import FinalCTA from "../components/FinalCTA";
import { serviceIcons } from "../components/serviceIcons";

export const metadata: Metadata = {
  title: "Servicios de grúa y auxilio en carretera",
  description: "Auxilio en carretera, arranque de batería, cambio de ruedas, transporte y baja de vehículos. Grúa 24 horas, 365 días al año, en Lleida y toda España.",
  alternates: { canonical: "/servicios" },
  keywords: "servicios de grúa, auxilio en carretera, transporte de vehículos, cambio de ruedas, arranque de batería, baja de vehículos",
};

export default function Services() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <div className="py-20 sm:py-24 lg:py-28">
        <div className="content-constrained">
          <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-red-600 dark:text-red-400 text-center mb-3">
            Todos los servicios
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white">
            Servicios de grúa y asistencia en carretera
          </h1>
          <p className="text-center text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-16">
            En {company.address.city}, {company.address.province} y toda España, las 24 horas de los 365 días del año:
            dinos cuándo y dónde lo necesitas y allí estaremos.
          </p>

          <AnimatedFeatureSection variant="fade-up">
            <div className="flex flex-wrap justify-center gap-8">
              {services.map((service) => {
                const Icon = serviceIcons[service.slug];
                const servicePath = `/servicios/${service.slug}`;
                return (
                  <div
                    key={service.slug}
                    id={service.slug}
                    className="animate-item w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.334rem)] bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col scroll-mt-24"
                  >
                    <div className="relative w-full aspect-video overflow-hidden group">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/0" />
                    </div>

                    <div className="flex-1 px-6 pb-6 flex flex-col">
                      <div className="relative z-10 -mt-7 mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-lg ring-4 ring-white dark:ring-gray-800">
                        <Icon className="h-6 w-6" />
                      </div>

                      <div className="flex-1 flex flex-col">
                        {/* h2 (no h3): en esta página cada servicio es una sección principal bajo el
                            h1, y así Google lee sus nombres como los encabezados de la página. */}
                        <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white mb-2">
                          <Link href={servicePath} className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                            {service.title}
                          </Link>
                        </h2>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                          {service.shortDescription}
                        </p>

                        {/* Cuando lo necesitas */}
                        <div className="mb-4 rounded-lg bg-gray-50 dark:bg-gray-900/40 px-4 py-3">
                          <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-1">
                            Cuándo lo necesitas
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300 text-sm">{service.whenNeeded}</p>
                        </div>

                        {/* Qué incluye */}
                        <div className="mb-4">
                          <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-2">
                            Qué incluye
                          </h3>
                          <ul className="space-y-1.5">
                            {service.includes.map((item, index) => (
                              <li key={index} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                                <FaCheckCircle className="h-4 w-4 flex-shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <Link
                          href={servicePath}
                          className="self-start mb-2 text-sm font-medium text-red-600 dark:text-red-400 hover:underline"
                        >
                          Más información →
                        </Link>

                        {/* CTA */}
                        <div className="mt-auto flex flex-wrap gap-2 pt-2">
                          <Link
                            href={`/contacto?servicio=${service.slug}`}
                            className="inline-block bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition-colors"
                          >
                            Solicitar
                          </Link>
                          {service.slug === "transporte-de-vehiculos" && (
                            <Link
                              href="/presupuestos"
                              className="inline-flex items-center gap-2 border border-red-600 text-red-600 dark:text-red-400 px-4 py-2 rounded-md text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                            >
                              <FaCalculator className="h-4 w-4" /> Calcular presupuesto
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </AnimatedFeatureSection>
        </div>
      </div>

      <FinalCTA />
    </div>
  );
}
