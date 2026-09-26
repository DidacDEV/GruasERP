import Image from "next/image";
import Link from "next/link";
import { FaCalculator, FaCheckCircle } from "react-icons/fa";
import { company, getServices } from "../lib/company";
import { contactServicePath, pagePaths, servicePath, type Locale } from "../lib/i18n";
import { AnimatedFeatureSection } from "../components/AnimatedFeatureSection";
import FinalCTA from "../components/FinalCTA";
import { serviceIcons } from "../components/serviceIcons";

// Página "Servicios" (/servicios y /ca/serveis): la lista de los 5 servicios con lo que incluye cada
// uno y el enlace a su página propia.

const es = {
  eyebrow: "Todos los servicios",
  heading: "Servicios de grúa y asistencia en carretera",
  intro: `En ${company.address.city}, ${company.address.province} y toda España, las 24 horas de los 365 días del año: dinos cuándo y dónde lo necesitas y allí estaremos.`,
  whenNeeded: "Cuándo lo necesitas",
  includes: "Qué incluye",
  moreInfo: "Más información →",
  request: "Solicitar",
  calculateBudget: "Calcular presupuesto",
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    eyebrow: "Tots els serveis",
    heading: "Serveis de grua i assistència en carretera",
    intro: `A ${company.address.city}, ${company.address.province} i tot Espanya, les 24 hores dels 365 dies de l'any: digues-nos quan i on ho necessites i allà serem.`,
    whenNeeded: "Quan el necessites",
    includes: "Què inclou",
    moreInfo: "Més informació →",
    request: "Sol·licita",
    calculateBudget: "Calcula el pressupost",
  },
};

export default function ServicesView({ locale }: { locale: Locale }) {
  const t = texts[locale];

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <div className="py-20 sm:py-24 lg:py-28">
        <div className="content-constrained">
          <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-red-600 dark:text-red-400 text-center mb-3">
            {t.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white">
            {t.heading}
          </h1>
          <p className="text-center text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-16">{t.intro}</p>

          <AnimatedFeatureSection variant="fade-up">
            <div className="flex flex-wrap justify-center gap-8">
              {getServices(locale).map((service) => {
                const Icon = serviceIcons[service.id];
                const detailPath = servicePath(service, locale);
                return (
                  <div
                    key={service.id}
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
                          <Link href={detailPath} className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                            {service.title}
                          </Link>
                        </h2>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">{service.shortDescription}</p>

                        {/* Cuando lo necesitas */}
                        <div className="mb-4 rounded-lg bg-gray-50 dark:bg-gray-900/40 px-4 py-3">
                          <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-1">
                            {t.whenNeeded}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300 text-sm">{service.whenNeeded}</p>
                        </div>

                        {/* Qué incluye */}
                        <div className="mb-4">
                          <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-2">
                            {t.includes}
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
                          href={detailPath}
                          className="self-start mb-2 text-sm font-medium text-red-600 dark:text-red-400 hover:underline"
                        >
                          {t.moreInfo}
                        </Link>

                        {/* CTA */}
                        <div className="mt-auto flex flex-wrap gap-2 pt-2">
                          <Link
                            href={contactServicePath(service, locale)}
                            className="inline-block bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition-colors"
                          >
                            {t.request}
                          </Link>
                          {service.id === "transporte-de-vehiculos" && (
                            <Link
                              href={pagePaths.budget[locale]}
                              className="inline-flex items-center gap-2 border border-red-600 text-red-600 dark:text-red-400 px-4 py-2 rounded-md text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                            >
                              <FaCalculator className="h-4 w-4" /> {t.calculateBudget}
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

      <FinalCTA locale={locale} />
    </div>
  );
}
