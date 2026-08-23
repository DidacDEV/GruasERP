import { MdAccessTime, MdFavorite, MdPlace, MdFlashOn } from "react-icons/md";
import { company } from "../lib/company";

// Las dos primeras tarjetas son las que más queremos destacar: disponibilidad 24/365
// y cobertura sin límite de distancia (docs/company_information.md, "Filosofía de
// cobertura"). Por eso llevan el hecho como titular en vez de una etiqueta genérica.
const items = [
  {
    icon: MdAccessTime,
    headline: company.hoursShort,
    detail: "Disponibles siempre, festivos incluidos",
  },
  {
    icon: MdPlace,
    headline: company.coverage.note,
    detail: company.coverage.areas.join(" · "),
  },
  {
    icon: MdFavorite,
    headline: "Trato cercano",
    detail: "Tu vehículo, nuestra joya",
  },
  {
    icon: MdFlashOn,
    headline: "Respuesta rápida",
    detail: "Llegamos pronto",
  },
];

const TrustBar = () => {
  return (
    <section className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center gap-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 dark:bg-red-900/20">
                <item.icon className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
              <h3 className="font-display text-2xl font-black text-gray-900 dark:text-white leading-tight">
                {item.headline}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
