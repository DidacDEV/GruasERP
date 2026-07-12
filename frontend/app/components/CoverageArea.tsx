const CoverageArea = () => {
  const locations = [
    "Linyola",
    "Mollerussa",
    "Balaguer",
    "Lleida",
    "Pla d'Urgell",
    "Urgell",
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 animate-fade-up delay-750 border-t border-gray-200 dark:border-gray-700">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Zona de cobertura
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          {/* Map placeholder */}
          <div className="aspect-w-16 aspect-h-9 bg-gray-200 dark:bg-gray-600 rounded-xl flex items-center justify-center">
            <span className="text-gray-500 dark:text-gray-400 italic">
              Mapa de cobertura
            </span>
          </div>
          {/* List */}
          <div className="space-y-4">
            <p className="text-gray-600 dark:text-gray-300">
              Trabajamos principalmente en:
            </p>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
              {locations.map((loc, idx) => (
                <li key={idx}>
                  {loc}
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