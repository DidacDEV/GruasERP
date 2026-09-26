import { MdAccessTime, MdFavorite, MdPlace, MdFlashOn } from "react-icons/md";
import { company, companyTexts } from "../lib/company";
import type { Locale } from "../lib/i18n";

const es = {
  alwaysAvailable: "Disponibles siempre, festivos incluidos",
  closeTreatment: "Trato cercano",
  yourVehicle: "Tu vehículo, nuestra joya",
  fastResponse: "Respuesta rápida",
  weArriveSoon: "Llegamos pronto",
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    alwaysAvailable: "Disponibles sempre, festius inclosos",
    closeTreatment: "Tracte proper",
    yourVehicle: "El teu vehicle, la nostra joia",
    fastResponse: "Resposta ràpida",
    weArriveSoon: "Arribem aviat",
  },
};

const TrustBar = ({ locale }: { locale: Locale }) => {
  const t = texts[locale];
  const { coverageNote, coverageAreas } = companyTexts[locale];

  // Las dos primeras tarjetas son las que más queremos destacar: disponibilidad 24/365
  // y cobertura sin límite de distancia (docs/company_information.md, "Filosofía de
  // cobertura"). Por eso llevan el hecho como titular en vez de una etiqueta genérica.
  const items = [
    { icon: MdAccessTime, headline: company.hoursShort, detail: t.alwaysAvailable },
    { icon: MdPlace, headline: coverageNote, detail: coverageAreas.join(" · ") },
    { icon: MdFavorite, headline: t.closeTreatment, detail: t.yourVehicle },
    { icon: MdFlashOn, headline: t.fastResponse, detail: t.weArriveSoon },
  ];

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
