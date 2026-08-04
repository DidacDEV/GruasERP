'use client';

import { useEffect, useRef, useState } from 'react';
import { FaMapMarkerAlt } from 'react-icons/fa';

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

type Props = {
  id: string;
  label: string;
  placeholder: string;
  value: SelectedAddress;
  onChange: (value: SelectedAddress) => void;
  maxLength?: number;
};

const DEBOUNCE_MS = 350;
const MIN_QUERY_LENGTH = 3;

export default function AddressAutocomplete({ id, label, placeholder, value, onChange, maxLength }: Props) {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Cierra el desplegable al hacer clic fuera del campo.
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchSuggestions = (query: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (query.trim().length < MIN_QUERY_LENGTH) {
      setSuggestions([]);
      setIsLoading(false);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setIsLoading(true);
      try {
        const res = await fetch(`/api/address-suggestions?q=${encodeURIComponent(query)}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        setSuggestions(data.suggestions ?? []);
        setHighlightedIndex(-1);
      } catch {
        // Petición cancelada por una más reciente: no hace falta mostrar error.
      } finally {
        setIsLoading(false);
      }
    }, DEBOUNCE_MS);
  };

  const handleInputChange = (text: string) => {
    onChange({ label: text });
    setIsOpen(true);
    fetchSuggestions(text);
  };

  const selectSuggestion = (suggestion: Suggestion) => {
    onChange(suggestion);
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

  return (
    <div ref={containerRef} className="relative">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        {label}
      </label>
      <input
        type="text"
        id={id}
        value={value.label}
        onChange={(e) => handleInputChange(e.target.value)}
        onFocus={() => value.label.length >= MIN_QUERY_LENGTH && setIsOpen(true)}
        onKeyDown={handleKeyDown}
        required
        maxLength={maxLength}
        autoComplete="off"
        role="combobox"
        aria-expanded={isOpen}
        aria-controls={`${id}-suggestions`}
        aria-autocomplete="list"
        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
        placeholder={placeholder}
      />
      {maxLength && (
        <p className="mt-1 text-xs text-gray-400 dark:text-gray-500 text-right">
          {value.label.length}/{maxLength}
        </p>
      )}

      {isOpen && (isLoading || suggestions.length > 0) && (
        <ul
          id={`${id}-suggestions`}
          role="listbox"
          className="absolute z-20 mt-1 w-full max-h-64 overflow-auto rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-lg"
        >
          {isLoading && (
            <li className="px-4 py-2 text-sm text-gray-500 dark:text-gray-400">Buscando direcciones...</li>
          )}
          {!isLoading &&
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
