import Link from "next/link";
import { FaCalculator } from "react-icons/fa";
import { getServices } from "../lib/company";
import { contactServicePath, pagePaths, servicePath, type Locale } from "../lib/i18n";
import { serviceIcons } from "./serviceIcons";

const es = {
  eyebrow: "Qué hacemos",
  heading: "Servicios de grúa y asistencia en carretera",
  moreInfo: "Más información →",
  request: "Solicitar",
  calculateBudget: "Calcular presupuesto",
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    eyebrow: "Què fem",
    heading: "Serveis de grua i assistència en carretera",
    moreInfo: "Més informació →",
    request: "Sol·licita",
    calculateBudget: "Calcula el pressupost",
  },
};

const MainServices = ({ locale }: { locale: Locale }) => {
  const t = texts[locale];

  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-16">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-red-600 dark:text-red-400 text-center mb-3">
          {t.eyebrow}
        </p>
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          {t.heading}
        </h2>
        <div className="flex flex-wrap justify-center gap-6">
          {getServices(locale).map((service) => {
            const Icon = serviceIcons[service.id];
            const detailPath = servicePath(service, locale);
            return (
              <div
                key={service.id}
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 duration-300 flex flex-col"
              >
                <div className="flex-shrink-0 pt-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 dark:bg-red-900/20 mx-auto">
                    <Icon className="h-7 w-7 text-red-600 dark:text-red-400" />
                  </div>
                </div>
                <div className="flex-grow p-6 flex flex-col">
                  <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-2">
                    <Link href={detailPath} className="hover:text-red-600 dark:hover:text-red-400 transition-colors">
                      {service.title}
                    </Link>
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-2 flex-grow">
                    {service.shortDescription}
                  </p>
                  {/* Enlace a la página propia de cada servicio: además de ayudar al visitante,
                      es como Google descubre esas páginas desde la portada. */}
                  <Link
                    href={detailPath}
                    className="self-start mb-4 text-sm font-medium text-red-600 dark:text-red-400 hover:underline"
                  >
                    {t.moreInfo}
                  </Link>
                  <div className="flex flex-col gap-2">
                    <Link
                      href={contactServicePath(service, locale)}
                      className="w-full text-center inline-block bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
                    >
                      {t.request}
                    </Link>
                    {service.id === "transporte-de-vehiculos" && (
                      <Link
                        href={pagePaths.budget[locale]}
                        className="w-full text-center inline-flex items-center justify-center gap-2 border border-red-600 text-red-600 dark:text-red-400 px-4 py-2 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                      >
                        <FaCalculator className="h-4 w-4" /> {t.calculateBudget}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MainServices;
