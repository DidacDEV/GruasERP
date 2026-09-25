'use client';

import { useState } from 'react';
import { FaRoute, FaWhatsapp } from 'react-icons/fa';
import { company, pricing } from '../lib/company';
import AddressAutocomplete, { type SelectedAddress } from '../components/AddressAutocomplete';

type QuoteResult = {
  distanceKm: number;
  originLabel: string;
  destinationLabel: string;
  price: number;
};

const EMPTY_ADDRESS: SelectedAddress = { label: '' };

export default function TransportQuoteForm() {
  const [origin, setOrigin] = useState<SelectedAddress>(EMPTY_ADDRESS);
  const [destination, setDestination] = useState<SelectedAddress>(EMPTY_ADDRESS);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Se activa cuando el sistema de direcciones (autocompletado + geocodificación de respaldo) no
  // reconoce lo escrito: no bloquea al cliente, le deja pedir el presupuesto igualmente por
  // WhatsApp con la dirección tal cual la escribió, para que Grúas Sánfer la valore a mano.
  const [addressNotFound, setAddressNotFound] = useState(false);
  const [result, setResult] = useState<QuoteResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setAddressNotFound(false);
    setResult(null);

    try {
      const response = await fetch('/api/route-distance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ origin, destination }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 404) {
          setAddressNotFound(true);
        } else {
          setError(data.error ?? 'No se pudo calcular el presupuesto.');
        }
        return;
      }

      setResult({
        distanceKm: data.distanceKm,
        originLabel: data.originLabel,
        destinationLabel: data.destinationLabel,
        price: Math.round(data.distanceKm * pricing.transportPricePerKm * 100) / 100,
      });
    } catch {
      setError('No se pudo conectar con el servicio de rutas. Inténtalo de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-gray-600 dark:text-gray-300">
        Escribe la dirección de recogida y de entrega; a partir de 3 letras te sugerimos
        direcciones exactas (calle y número) para que el cálculo sea lo más preciso posible.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <AddressAutocomplete
          id="origin"
          label="Dirección de recogida"
          placeholder="Ej: Carrer Major 5, Linyola"
          value={origin}
          onChange={setOrigin}
        />

        <AddressAutocomplete
          id="destination"
          label="Dirección de entrega"
          placeholder="Ej: Carrer de Balmes 200, Barcelona"
          value={destination}
          onChange={setDestination}
        />

        <button
          type="submit"
          disabled={isLoading}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-red-600 px-6 py-2 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FaRoute className="h-4 w-4" />
          {isLoading ? 'Calculando...' : 'Calcular presupuesto'}
        </button>
      </form>

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-md p-4 text-red-800 dark:text-red-300">
          {error}
        </div>
      )}

      {addressNotFound && (
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-md p-4 space-y-3">
          <p className="text-amber-800 dark:text-amber-300">
            No hemos podido localizar automáticamente alguna de las direcciones para calcular el
            precio, pero puedes seguir escribiéndola tal cual la conoces (un punto kilométrico, un
            paraje, una nave sin número...). Pídenos el presupuesto por WhatsApp y te lo confirmamos
            a mano.
          </p>
          <a
            href={`${company.whatsappHref}?text=${encodeURIComponent(
              `Hola, quiero pedir presupuesto de transporte de vehículo.\nRecogida: ${origin.label}\nEntrega: ${destination.label}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 transition-colors"
          >
            <FaWhatsapp className="h-4 w-4" /> Pedir presupuesto por WhatsApp
          </a>
        </div>
      )}

      {result && (
        <div className="bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700/50 rounded-xl p-6 space-y-4 shadow-sm">
          {/* Con texto libre, la dirección la elige el buscador (su primer resultado), que puede no
              ser la que el cliente tenía en mente. Enseñarla le deja ver el error antes de fiarse
              del precio. */}
          <div className="space-y-2">
            <dl className="grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-gray-500 dark:text-gray-400">Recogida</dt>
                <dd className="font-medium text-gray-900 dark:text-white">{result.originLabel}</dd>
              </div>
              <div>
                <dt className="text-sm text-gray-500 dark:text-gray-400">Entrega</dt>
                <dd className="font-medium text-gray-900 dark:text-white">{result.destinationLabel}</dd>
              </div>
            </dl>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              ¿Alguna dirección no es la correcta? Elígela en la lista de sugerencias al escribirla y
              vuelve a calcular.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Distancia total</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{result.distanceKm} km</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Precio estimado</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">{result.price.toFixed(2)} €</p>
            </div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Precio orientativo calculado a {pricing.transportPricePerKm.toFixed(2)} €/km. No incluye posibles
            recargos y está sujeto a confirmación final por parte de {company.name}.
          </p>
          {/* El mensaje lleva los datos del cálculo para que el cliente no tenga que repetirlos. El
              precio va marcado como estimado y el mensaje pide confirmación: es una consulta, no un
              precio cerrado que se exige. */}
          <a
            href={`${company.whatsappHref}?text=${encodeURIComponent(
              `Hola, me gustaría pedir un transporte de vehículo.\n` +
                `Recogida: ${result.originLabel}\n` +
                `Entrega: ${result.destinationLabel}\n` +
                `Distancia: ${result.distanceKm} km\n` +
                `Precio estimado por la calculadora de la web: ${result.price.toFixed(2)} €\n` +
                `¿Me podéis confirmar si es posible y el precio final? Gracias.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 transition-colors"
          >
            <FaWhatsapp className="h-4 w-4" /> Confirmar por WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}
