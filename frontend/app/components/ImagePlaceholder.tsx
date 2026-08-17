import { FaCamera } from "react-icons/fa";

type Props = {
  // Texto breve que describe qué foto falta (p. ej. "Foto de la plataforma").
  label: string;
  className?: string;
};

// Placeholder visual para fotos reales todavía no entregadas por el propietario.
// Se usa en vez de una <Image> rota (404/400) mientras no exista el archivo.
export default function ImagePlaceholder({ label, className = "" }: Props) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 text-gray-400 dark:text-gray-500 ${className}`}
    >
      <FaCamera className="h-8 w-8" />
      <span className="text-xs font-medium text-center px-4">{label}</span>
    </div>
  );
}
