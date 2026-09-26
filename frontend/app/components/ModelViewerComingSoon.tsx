import { FaWrench } from "react-icons/fa";
import type { Locale } from "../lib/i18n";

type Props = {
  locale: Locale;
  className?: string;
};

const es = {
  title: "Visor 3D en construcción",
  description: "Estamos modelando la grúa en 3D para que puedas verla desde todos los ángulos. Vuelve pronto.",
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    title: "Visor 3D en construcció",
    description: "Estem modelant la grua en 3D perquè la puguis veure des de tots els angles. Torna aviat.",
  },
};

// Aviso de "en construcción" para la sección del visor 3D mientras el modelo real todavía se
// está creando (ver docs/current_state.md, "Selector de nivel de carga en el visor 3D"). Sustituye
// temporalmente a ThreeDModelViewer.tsx en la página "Sobre nosotros" (app/views/AboutView.tsx); ese
// componente se queda en el proyecto para volver a usarlo en cuanto el propietario entregue los
// archivos .glb definitivos.
export default function ModelViewerComingSoon({ locale, className = "" }: Props) {
  const t = texts[locale];

  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 rounded-2xl border border-gray-200 bg-white px-6 text-center ${className}`}
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
        <FaWrench className="h-9 w-9 text-red-600 animate-wrench-tighten" />
      </div>
      <div>
        <p className="text-lg font-semibold text-gray-900">{t.title}</p>
        <p className="mt-1 max-w-sm text-sm text-gray-500">{t.description}</p>
      </div>
    </div>
  );
}
