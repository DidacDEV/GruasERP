'use client';

import { useEffect, useRef, useState } from 'react';
import { FaLocationArrow, FaMapMarkerAlt, FaSpinner } from 'react-icons/fa';
import type { Locale } from '../lib/i18n';

export type SelectedAddress = {
  label: string;
  lat?: number;
  lon?: number;
};

type Suggestion = {
  label: string;
  lat: number;
  lon: number;
};

type SuggestionsResponse = {
  suggestions: Suggestion[];
  providerFailed?: boolean;
};

type Props = {
  id: string;
  label: string;
  placeholder: string;
  value: SelectedAddress;
  onChange: (value: SelectedAddress) => void;
  maxLength?: number;
  required?: boolean;
  // Idioma de los avisos. Opcional: el panel /admin, que también lo usa, solo está en castellano.
  locale?: Locale;
};

const es = {
  searchFailed: 'No se ha podido buscar direcciones ahora mismo. Puedes escribir la dirección completa a mano.',
  noGeolocation: 'Este navegador no admite geolocalización.',
  locationFailed: 'No se pudo obtener tu ubicación. Revisa los permisos del navegador.',
  useMyLocation: 'Usar mi ubicación actual',
  coordinatesNote: 'No se ha encontrado el nombre de la calle; se han puesto las coordenadas GPS, que sirven igual para llegar.',
  searching: 'Buscando direcciones...',
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    searchFailed: "Ara mateix no s'han pogut cercar adreces. Pots escriure l'adreça completa a mà.",
    noGeolocation: 'Aquest navegador no admet la geolocalització.',
    locationFailed: "No s'ha pogut obtenir la teva ubicació. Revisa els permisos del navegador.",
    useMyLocation: 'Fes servir la meva ubicació actual',
    coordinatesNote: "No s'ha trobat el nom del carrer; s'hi han posat les coordenades GPS, que serveixen igual per arribar-hi.",
    searching: "S'estan cercant adreces...",
  },
};

const DEBOUNCE_MS = 350;
const MIN_QUERY_LENGTH = 3;

export default function AddressAutocomplete({ id, label, placeholder, value, onChange, maxLength, required = true, locale = 'es' }: Props) {
  const t = texts[locale];
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  // true cuando "Mi ubicación" no encontró el nombre de la calle y el campo lleva coordenadas GPS.
  const [isShowingCoordinates, setIsShowingCoordinates] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Cierra el desplegable al hacer clic fuera del campo. Escucha "click" y no "mousedown": si se
  // cierra en "mousedown", la lista desaparece (y todo lo que hay debajo, como el botón "Enviar",
  // sube de posición) entre el "mousedown" y el "mouseup" del propio clic que el usuario está
  // haciendo sobre ese botón — el navegador no llega a completar el clic porque el elemento ya no
  // está donde empezó el gesto, y el formulario parece no enviarse. Con "click", el gesto sobre el
  // botón ya se ha resuelto del todo (y ha disparado su propio evento) antes de que este listener,
  // que se ejecuta después al burbujear hasta document, cierre la lista.
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const fetchSuggestions = (query: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (query.trim().length < MIN_QUERY_LENGTH) {
      setSuggestions([]);
      setSearchError(null);
      setIsLoading(false);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setIsLoading(true);
      setSearchError(null);
      try {
        const res = await fetch(`/api/address-suggestions?q=${encodeURIComponent(query)}`, {
          signal: controller.signal,
        });
        const data: SuggestionsResponse = await res.json();
        setSuggestions(data.suggestions ?? []);
        setHighlightedIndex(-1);
        // providerFailed: los dos proveedores de direcciones fallaron (caídos/lentos), distinto de
        // una búsqueda que sí funcionó pero no encontró nada — el usuario puede seguir escribiendo
        // la dirección completa a mano, el campo la acepta igual.
        if (data.providerFailed) {
          setSearchError(t.searchFailed);
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return; // cancelada por una búsqueda más reciente
        setSuggestions([]);
        setSearchError(t.searchFailed);
      } finally {
        setIsLoading(false);
      }
    }, DEBOUNCE_MS);
  };

  const handleInputChange = (text: string) => {
    onChange({ label: text });
    setIsShowingCoordinates(false);
    setIsOpen(true);
    fetchSuggestions(text);
  };

  const selectSuggestion = (suggestion: Suggestion) => {
    onChange(suggestion);
    setIsShowingCoordinates(false);
    setSuggestions([]);
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || suggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    } else if (e.key === 'Enter' && highlightedIndex >= 0) {
      e.preventDefault();
      selectSuggestion(suggestions[highlightedIndex]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  // Si no se encuentra el nombre de la calle, el campo se rellena con las coordenadas GPS en vez de
  // descartarlas: para quien se ha quedado tirado en la carretera, lo importante es su posición
  // exacta, y Google Maps (el enlace "Ver ruta" del panel) entiende "41.70940, 0.90860" igual que
  // una dirección.
  const fillWithCoordinates = (latitude: number, longitude: number) => {
    onChange({ label: `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`, lat: latitude, lon: longitude });
    setIsShowingCoordinates(true);
  };

  // Botón "Mi ubicación": geolocaliza en el navegador y convierte las coordenadas en una
  // dirección legible vía /api/reverse-geocode (mismo proveedor que las sugerencias de texto).
  const useMyLocation = () => {
    setLocationError(null);
    setIsShowingCoordinates(false);

    if (!('geolocation' in navigator)) {
      setLocationError(t.noGeolocation);
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const res = await fetch(`/api/reverse-geocode?lat=${latitude}&lon=${longitude}`);
          const data = await res.json();
          if (res.ok && data.label) {
            onChange({ label: data.label, lat: data.lat, lon: data.lon });
          } else {
            fillWithCoordinates(latitude, longitude);
          }
        } catch {
          fillWithCoordinates(latitude, longitude);
        } finally {
          setSuggestions([]);
          setIsOpen(false);
          setIsLocating(false);
        }
      },
      () => {
        setLocationError(t.locationFailed);
        setIsLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10_000 }
    );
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
          value={value.label}
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={() => value.label.length >= MIN_QUERY_LENGTH && setIsOpen(true)}
          onKeyDown={handleKeyDown}
          required={required}
          maxLength={maxLength}
          autoComplete="off"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={`${id}-suggestions`}
          aria-autocomplete="list"
          className="w-full px-4 py-2 pr-10 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
          placeholder={placeholder}
        />
        <button
          type="button"
          onClick={useMyLocation}
          disabled={isLocating}
          title={t.useMyLocation}
          aria-label={t.useMyLocation}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-red-600 dark:hover:text-red-400 disabled:opacity-50"
        >
          {isLocating ? <FaSpinner className="h-4 w-4 animate-spin" /> : <FaLocationArrow className="h-4 w-4" />}
        </button>
      </div>
      {locationError && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{locationError}</p>}
      {isShowingCoordinates && (
        <p className="mt-1 text-xs text-amber-600 dark:text-amber-400">
          {t.coordinatesNote}
        </p>
      )}
      {maxLength && (
        <p className="mt-1 text-xs text-gray-400 dark:text-gray-500 text-right">
          {value.label.length}/{maxLength}
        </p>
      )}

      {isOpen && (isLoading || suggestions.length > 0 || searchError) && (
        // No "absolute": un desplegable flotante aquí quedaba por encima de los campos y del
        // botón "Enviar" siguientes, y en móvil el toque para enviar el formulario caía sobre esta
        // lista en vez de sobre el botón real que tapaba — el formulario parecía no enviarse nunca.
        // En flujo normal, el propio desplegable empuja el resto del formulario hacia abajo en vez
        // de taparlo, así que ese toque ya no puede perderse.
        <ul
          id={`${id}-suggestions`}
          role="listbox"
          className="relative mt-1 w-full max-h-64 overflow-auto rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-lg"
        >
          {isLoading && (
            <li className="px-4 py-2 text-sm text-gray-500 dark:text-gray-400">{t.searching}</li>
          )}
          {!isLoading && searchError && (
            <li className="px-4 py-2 text-sm text-amber-600 dark:text-amber-400">{searchError}</li>
          )}
          {!isLoading &&
            !searchError &&
            suggestions.map((suggestion, index) => (
              <li key={`${suggestion.lat}-${suggestion.lon}`}>
                <button
                  type="button"
                  onClick={() => selectSuggestion(suggestion)}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  className={`w-full flex items-start gap-2 text-left px-4 py-2 text-sm ${
                    index === highlightedIndex
                      ? 'bg-red-50 dark:bg-red-900/30 text-gray-900 dark:text-white'
                      : 'text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <FaMapMarkerAlt className="h-4 w-4 mt-0.5 flex-shrink-0 text-red-600" />
                  <span>{suggestion.label}</span>
                </button>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}
