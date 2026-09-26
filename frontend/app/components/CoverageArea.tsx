import GoogleMapEmbed from "./GoogleMapEmbed";
import { AnimatedFeatureSection } from "./AnimatedFeatureSection";
import { company, companyTexts, townGroups } from "../lib/company";
import type { Locale } from "../lib/i18n";

const es = {
  eyebrow: "Dónde llegamos",
  heading: "Grúa en Lleida, Cataluña y toda España",
  townsHeading: "Poblaciones de Lleida y alrededores",
  townsIntro: `Salimos desde ${company.address.city}, en el Pla d'Urgell, y llegamos a toda la provincia de Lleida y a los pueblos de alrededor. Por ejemplo:`,
  notListed: "¿No ves tu pueblo? También vamos:",
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    eyebrow: "On arribem",
    heading: "Grua a Lleida, Catalunya i tot Espanya",
    townsHeading: "Poblacions de Lleida i rodalies",
    townsIntro: `Sortim des de ${company.address.city}, al Pla d'Urgell, i arribem a tota la província de Lleida i als pobles del voltant. Per exemple:`,
    notListed: "No hi veus el teu poble? També hi anem:",
  },
};

const CoverageArea = ({ locale }: { locale: Locale }) => {
  const t = texts[locale];
  const { coverageAreas, coverageNote } = companyTexts[locale];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-red-600 dark:text-red-400 text-center mb-3">
          {t.eyebrow}
        </p>
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-3 text-center">
          {t.heading}
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {coverageAreas.map((area) => (
            <span
              key={area}
              className="rounded-full border border-red-200 dark:border-red-900/40 bg-red-50 dark:bg-red-900/20 px-3 py-1 text-sm font-medium text-red-700 dark:text-red-300"
            >
              {area}
            </span>
          ))}
          <span className="rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-1 text-sm font-medium text-gray-600 dark:text-gray-300">
            {coverageNote}
          </span>
        </div>
        <AnimatedFeatureSection variant="fade-up">
          {/* Mapa de cobertura centrado en Linyola */}
          <div className="animate-item aspect-video w-full overflow-hidden rounded-xl bg-gray-200 dark:bg-gray-600">
            <GoogleMapEmbed locale={locale} className="h-full w-full" zoom={4} />
          </div>
        </AnimatedFeatureSection>

        {/* Poblaciones por comarca: ayudan a quien busca "grúa + su pueblo" y le confirman que
            llegamos. La lista está en townGroups (lib/company.ts). */}
        <div className="mt-12">
          <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-2 text-center">
            {t.townsHeading}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-center max-w-2xl mx-auto mb-8">{t.townsIntro}</p>
          <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {townGroups[locale].map((group) => (
              <div key={group.comarca}>
                <dt className="text-sm font-semibold text-gray-900 dark:text-white">{group.comarca}</dt>
                <dd className="text-sm text-gray-600 dark:text-gray-300">{group.towns.join(", ")}</dd>
              </div>
            ))}
          </dl>
          <p className="text-gray-600 dark:text-gray-300 text-center mt-8">
            {t.notListed} {coverageNote.toLowerCase()}.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CoverageArea;
