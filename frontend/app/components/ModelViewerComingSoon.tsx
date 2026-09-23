import { FaWrench } from "react-icons/fa";

type Props = {
  className?: string;
};

// Aviso de "en construcción" para la sección del visor 3D mientras el modelo real todavía se
// está creando (ver docs/current_state.md, "Selector de nivel de carga en el visor 3D"). Sustituye
// temporalmente a ThreeDModelViewer.tsx en app/sobre-nosotros/page.tsx; ese componente se queda en el
// proyecto para volver a usarlo en cuanto el propietario entregue los archivos .glb definitivos.
export default function ModelViewerComingSoon({ className = "" }: Props) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 rounded-2xl border border-gray-200 bg-white px-6 text-center ${className}`}
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
        <FaWrench className="h-9 w-9 text-red-600 animate-wrench-tighten" />
      </div>
      <div>
        <p className="text-lg font-semibold text-gray-900">Visor 3D en construcción</p>
        <p className="mt-1 max-w-sm text-sm text-gray-500">
          Estamos modelando la grúa en 3D para que puedas verla desde todos los ángulos. Vuelve
          pronto.
        </p>
      </div>
    </div>
  );
}
