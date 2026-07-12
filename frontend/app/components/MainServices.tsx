type Service = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  buttonText?: string;
};

const services: Service[] = [
  {
    icon: () => (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zm0-4c1.105 0 2 .895 2 2s-.895 2-2 2-2-.895-2-2 .895-2 2-2zm0 10c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z" />
      </svg>
    ),
    title: "Asistencia en carretera",
    description: "Ayuda inmediata para cualquier imprevisto en la vía.",
    buttonText: "Solicitar",
  },
  {
    icon: () => (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zm0-4c1.105 0 2 .895 2 2s-.895 2-2 2-2-.895-2-2 .895-2 2-2zm0 6c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z" />
      </svg>
    ),
    title: "Arranque de batería",
    description: "Recargamos o cambiamos tu batería en el lugar.",
    buttonText: "Solicitar",
  },
  {
    icon: () => (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m2 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Cambio de rueda",
    description: "Reparación o reemplazo de neumáticos pinchados.",
    buttonText: "Solicitar",
  },
  {
    icon: () => (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z" />
      </svg>
    ),
    title: "Reparación menor",
    description: "Solucionamos pequeñas averías sin necesidad de grúa.",
    buttonText: "Solicitar",
  },
  {
    icon: () => (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m2 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Apertura de vehículos",
    description: "Abrimos tu coche si has perdido las llaves o las dejaste dentro.",
    buttonText: "Solicitar",
  },
  {
    icon: () => (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 22s8-4 8-10V5l-8-3-8 3h7z" />
      </svg>
    ),
    title: "Transporte de vehículos",
    description: "Traslado de tu vehículo al taller o destino deseado.",
    buttonText: "Solicitar",
  },
];

const ServiceCard = ({
  icon,
  title,
  description,
  buttonText = "Más info",
}: Service) => {
  const Icon = icon;
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 duration-300 flex flex-col h-full">
      <div className="flex-shrink-0">
        <Icon className="h-12 w-12 text-red-600 mx-auto mt-4" />
      </div>
      <div className="flex-grow p-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4 flex-grow">
          {description}
        </p>
        <button
          className="w-full inline-block bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors self-start"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
};

const MainServices = () => {
  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-16">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Nuestros Servicios Principales
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <ServiceCard key={idx} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MainServices;