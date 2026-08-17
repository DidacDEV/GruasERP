import GoogleMapEmbed from "./GoogleMapEmbed";
import { AnimatedFeatureSection } from "./AnimatedFeatureSection";

const CoverageArea = () => {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Zona de cobertura
        </h2>
        <AnimatedFeatureSection variant="fade-up">
          {/* Mapa de cobertura centrado en Linyola */}
          <div className="animate-item aspect-video w-full overflow-hidden rounded-xl bg-gray-200 dark:bg-gray-600">
            <GoogleMapEmbed className="h-full w-full" zoom={11} />
          </div>
        </AnimatedFeatureSection>
      </div>
    </section>
  );
};

export default CoverageArea;