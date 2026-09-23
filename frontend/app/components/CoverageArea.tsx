import GoogleMapEmbed from "./GoogleMapEmbed";
import { AnimatedFeatureSection } from "./AnimatedFeatureSection";
import { company } from "../lib/company";

const CoverageArea = () => {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-red-600 dark:text-red-400 text-center mb-3">
          Dónde llegamos
        </p>
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-3 text-center">
          Grúa en Lleida, Cataluña y toda España
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {company.coverage.areas.map((area) => (
            <span
              key={area}
              className="rounded-full border border-red-200 dark:border-red-900/40 bg-red-50 dark:bg-red-900/20 px-3 py-1 text-sm font-medium text-red-700 dark:text-red-300"
            >
              {area}
            </span>
          ))}
          <span className="rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-1 text-sm font-medium text-gray-600 dark:text-gray-300">
            {company.coverage.note}
          </span>
        </div>
        <AnimatedFeatureSection variant="fade-up">
          {/* Mapa de cobertura centrado en Linyola */}
          <div className="animate-item aspect-video w-full overflow-hidden rounded-xl bg-gray-200 dark:bg-gray-600">
            <GoogleMapEmbed className="h-full w-full" zoom={4} />
          </div>
        </AnimatedFeatureSection>
      </div>
    </section>
  );
};

export default CoverageArea;