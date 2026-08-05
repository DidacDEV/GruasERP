'use client';

import { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

type Props = {
  title: string;
  subtitle?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
};

// Tarjeta plegable de gran tamaño táctil, pensada para usarse con guantes desde el móvil: cada
// apartado del expediente de servicio (MyServicesSection.tsx) es una de estas, para no obligar a
// hacer scroll por un formulario largo entero de golpe.
export default function CollapsibleSection({ title, subtitle, defaultOpen = false, children }: Props) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-3 px-4 py-4 text-left active:bg-gray-50 dark:active:bg-gray-800"
      >
        <span>
          <span className="block text-base font-semibold text-gray-900 dark:text-white">{title}</span>
          {subtitle && <span className="block text-sm text-gray-500 dark:text-gray-400 mt-0.5">{subtitle}</span>}
        </span>
        {isOpen ? (
          <FaChevronUp className="h-4 w-4 shrink-0 text-gray-400" />
        ) : (
          <FaChevronDown className="h-4 w-4 shrink-0 text-gray-400" />
        )}
      </button>

      {isOpen && (
        <div className="px-4 pb-4 pt-1 border-t border-gray-200 dark:border-gray-700 space-y-3">{children}</div>
      )}
    </div>
  );
}
