import { MdAccessTime, MdShield, MdSpeed, MdDirectionsCar, MdWork, MdStar } from "react-icons/md";

const WhyChooseUs = () => {
  const features = [
    {
      icon: MdAccessTime,
      label: "Atención 24 horas",
    },
    {
      icon: MdShield,
      label: "Seguridad",
    },
    {
      icon: MdSpeed,
      label: "Rapidez",
    },
    {
      icon: MdDirectionsCar,
      label: "Vehículos modernos",
    },
    {
      icon: MdWork,
      label: "Servicio profesional",
    },
    {
      icon: MdStar,
      label: "Satisfacción garantizada",
    },
  ];

  return (
    <section className="bg-gray-50 dark:bg-gray-900 animate-fade-up delay-600 py-12">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          ¿Por qué elegirnos?
        </h2>
        <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-6 text-center">
          {features.map((f, idx) => (
            <div key={idx} className="flex flex-col items-center space-y-3">
              <f.icon className="h-10 w-10 text-blue-600 dark:text-blue-400 transition-transform duration-300 hover:scale-110" />
              <p className="text-sm font-medium text-gray-900 dark:text-white">{f.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;