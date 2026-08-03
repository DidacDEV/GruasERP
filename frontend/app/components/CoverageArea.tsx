import GoogleMapEmbed from "./GoogleMapEmbed";

const CoverageArea = () => {
  const coverageTiers = [
    "Base en Linyola (Lleida)",
    "Cataluña",
    "Toda España",
    "Internacional",
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 animate-fade-up delay-750 border-t border-gray-200 dark:border-gray-700">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Zona de cobertura
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          {/* Mapa de cobertura centrado en Linyola */}
          <div className="aspect-video w-full overflow-hidden rounded-xl bg-gray-200 dark:bg-gray-600">
            <GoogleMapEmbed className="h-full w-full" zoom={11} />
          </div>
          {/* List */}
          <div className="space-y-4">
            <p className="text-gray-600 dark:text-gray-300">
              Sin límite de distancia. Donde tú lo necesites, allí estaremos:
            </p>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
              {coverageTiers.map((tier, idx) => (
                <li key={idx}>
                  {tier}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoverageArea;