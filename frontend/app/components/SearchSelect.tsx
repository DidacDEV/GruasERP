'use client';

import { useEffect, useRef, useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import { normalize } from '../lib/text';

export type SearchSelectOption = {
  value: string;
  label: string;
  sublabel?: string;
};

type Props = {
  id: string;
  label: string;
  placeholder: string;
  options: SearchSelectOption[];
  selectedValue: string;
  onSelect: (value: string) => void;
  extraAction?: { label: string; onClick: () => void };
};

// Combobox que filtra una lista ya cargada en memoria (a diferencia de AddressAutocomplete, que
// pide sugerencias a una API). Mismo patrón de teclado/accesibilidad que ese componente.
export default function SearchSelect({ id, label, placeholder, options, selectedValue, onSelect, extraAction }: Props) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((o) => o.value === selectedValue);

  // Escucha "click" y no "mousedown": ver la explicación en AddressAutocomplete.tsx (mismo
  // patrón) — cerrar en "mousedown" desplaza lo que hay debajo (el desplegable deja de ocupar
  // sitio) a mitad del propio clic que el usuario está haciendo sobre ese elemento, y el navegador
  // no llega a completar el clic.
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const normalizedQuery = normalize(query);
  const filteredOptions = normalizedQuery
    ? options.filter((o) => normalize(o.label).includes(normalizedQuery) || normalize(o.sublabel ?? '').includes(normalizedQuery))
    : options;

  // Fila "+ Añadir cliente" al final, siempre visible aunque haya filtro.
  const rowCount = filteredOptions.length + (extraAction ? 1 : 0);

  const selectOption = (option: SearchSelectOption) => {
    onSelect(option.value);
    setQuery('');
    setIsOpen(false);
  };

  const activateHighlighted = () => {
    if (highlightedIndex < 0) return;
    if (highlightedIndex < filteredOptions.length) {
      selectOption(filteredOptions[highlightedIndex]);
    } else if (extraAction) {
      setIsOpen(false);
      extraAction.onClick();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen) {
      if (e.key === 'ArrowDown') setIsOpen(true);
      return;
    }
    if (rowCount === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % rowCount);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev <= 0 ? rowCount - 1 : prev - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      activateHighlighted();
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        {label}
      </label>
      <div className="relative">
        <input
          type="text"
          id={id}
          value={isOpen ? query : (selectedOption?.label ?? '')}
          onChange={(e) => {
            setQuery(e.target.value);
            setHighlightedIndex(-1);
            setIsOpen(true);
          }}
          onFocus={() => {
            setQuery('');
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={`${id}-options`}
          aria-autocomplete="list"
          placeholder={placeholder}
          className="w-full px-4 py-2 pr-9 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
        />
        <FaChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-3 w-3 text-gray-400" />
      </div>

      {isOpen && (
        // No "absolute": ver la explicación en AddressAutocomplete.tsx — un desplegable flotante
        // aquí podía quedar por encima de un campo o botón siguiente y tragarse el toque/clic
        // dirigido a él. En flujo normal, empuja el resto del formulario hacia abajo en vez de
        // taparlo.
        <ul
          id={`${id}-options`}
          role="listbox"
          className="relative mt-1 w-full max-h-64 overflow-auto rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-lg"
        >
          {filteredOptions.length === 0 && !extraAction && (
            <li className="px-4 py-2 text-sm text-gray-500 dark:text-gray-400">Sin resultados</li>
          )}
          {filteredOptions.map((option, index) => (
            <li key={option.value}>
              <button
                type="button"
                onClick={() => selectOption(option)}
                onMouseEnter={() => setHighlightedIndex(index)}
                className={`w-full text-left px-4 py-2 text-sm ${
                  index === highlightedIndex
                    ? 'bg-red-50 dark:bg-red-900/30 text-gray-900 dark:text-white'
                    : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                <span>{option.label}</span>
                {option.sublabel && <span className="text-gray-400 dark:text-gray-500"> · {option.sublabel}</span>}
              </button>
            </li>
          ))}
          {extraAction && (
            <li>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  extraAction.onClick();
                }}
                onMouseEnter={() => setHighlightedIndex(filteredOptions.length)}
                className={`w-full text-left px-4 py-2 text-sm font-medium border-t border-gray-100 dark:border-gray-700 ${
                  highlightedIndex === filteredOptions.length
                    ? 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                    : 'text-red-600 dark:text-red-400'
                }`}
              >
                {extraAction.label}
              </button>
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
