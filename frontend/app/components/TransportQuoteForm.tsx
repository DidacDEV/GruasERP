'use client';

import { useState } from 'react';
import { FaRoute, FaWhatsapp } from 'react-icons/fa';
import { company, pricing, transportPrice, type TransportLegs } from '../lib/company';
import { formatNumber, type Locale } from '../lib/i18n';
import AddressAutocomplete, { type SelectedAddress } from './AddressAutocomplete';

type QuoteResult = TransportLegs & {
  originLabel: string;
  destinationLabel: string;
};

const EMPTY_ADDRESS: SelectedAddress = { label: '' };
// Sede de la grúa: de aquí sale y aquí vuelve en cada transporte.
const BASE = company.address.city;

const es = {
  intro:
    'Escribe la dirección de recogida y de entrega; a partir de 3 letras te sugerimos direcciones exactas (calle y número) para que el cálculo sea lo más preciso posible.',
  originLabel: 'Dirección de recogida',
  originPlaceholder: 'Ej: Carrer Major 5, Linyola',
  destinationLabel: 'Dirección de entrega',
  destinationPlaceholder: 'Ej: Carrer de Balmes 200, Barcelona',
  calculating: 'Calculando...',
  calculate: 'Calcular presupuesto',
  missingAddresses: 'Indica la dirección de recogida y la de entrega.',
  routeError: 'No se pudo calcular la ruta entre esas direcciones.',
  connectionError: 'No se pudo conectar con el servicio de rutas. Inténtalo de nuevo.',
  notFound:
    'No hemos podido localizar automáticamente alguna de las direcciones para calcular el precio, pero puedes seguir escribiéndola tal cual la conoces (un punto kilométrico, un paraje, una nave sin número...). Pídenos el presupuesto por WhatsApp y te lo confirmamos a mano.',
  notFoundMessage: (origin: string, destination: string) =>
    `Hola, quiero pedir presupuesto de transporte de vehículo.\nRecogida: ${origin}\nEntrega: ${destination}`,
  askWhatsapp: 'Pedir presupuesto por WhatsApp',
  pickup: 'Recogida',
  delivery: 'Entrega',
  wrongAddressTip:
    '¿Alguna dirección no es la correcta? Elígela en la lista de sugerencias al escribirla y vuelve a calcular.',
  routeHeading: 'Recorrido de la grúa',
  legToPickup: `${BASE} → recogida`,
  legLoaded: 'Recogida → entrega',
  legReturn: `Entrega → ${BASE}`,
  empty: 'Sin cargar',
  loaded: 'Con tu vehículo cargado',
  totalDistance: 'Distancia total',
  estimatedPrice: 'Precio estimado',
  disclaimer: `Precio orientativo. No incluye posibles recargos y está sujeto a confirmación final por parte de ${company.name}.`,
  // El precio va marcado como estimado y el mensaje pide confirmación: es una consulta, no un
  // precio cerrado que se exige.
  confirmMessage: (origin: string, destination: string, km: string, price: string) =>
    `Hola, me gustaría pedir un transporte de vehículo.\n` +
    `Recogida: ${origin}\n` +
    `Entrega: ${destination}\n` +
    `Distancia total (con la salida y la vuelta a ${BASE}): ${km} km\n` +
    `Precio estimado por la calculadora de la web: ${price} €\n` +
    `¿Me podéis confirmar si es posible y el precio final? Gracias.`,
  confirm: 'Confirmar por WhatsApp',
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    intro:
      "Escriu l'adreça de recollida i la d'entrega; a partir de 3 lletres et suggerim adreces exactes (carrer i número) perquè el càlcul sigui tan precís com sigui possible.",
    originLabel: 'Adreça de recollida',
    originPlaceholder: 'Ex.: Carrer Major 5, Linyola',
    destinationLabel: "Adreça d'entrega",
    destinationPlaceholder: 'Ex.: Carrer de Balmes 200, Barcelona',
    calculating: "S'està calculant...",
    calculate: 'Calcula el pressupost',
    missingAddresses: "Indica l'adreça de recollida i la d'entrega.",
    routeError: "No s'ha pogut calcular la ruta entre aquestes adreces.",
    connectionError: "No s'ha pogut connectar amb el servei de rutes. Torna-ho a provar.",
    notFound:
      "No hem pogut localitzar automàticament alguna de les adreces per calcular el preu, però pots continuar escrivint-la tal com la coneixes (un punt quilomètric, un paratge, una nau sense número...). Demana'ns el pressupost per WhatsApp i te'l confirmem a mà.",
    notFoundMessage: (origin: string, destination: string) =>
      `Hola, voldria demanar un pressupost de transport de vehicle.\nRecollida: ${origin}\nEntrega: ${destination}`,
    askWhatsapp: 'Demana el pressupost per WhatsApp',
    pickup: 'Recollida',
    delivery: 'Entrega',
    wrongAddressTip:
      'Alguna adreça no és correcta? Tria-la a la llista de suggeriments en escriure-la i torna a calcular.',
    routeHeading: 'Recorregut de la grua',
    legToPickup: `${BASE} → recollida`,
    legLoaded: 'Recollida → entrega',
    legReturn: `Entrega → ${BASE}`,
    empty: 'Sense carregar',
    loaded: 'Amb el teu vehicle carregat',
    totalDistance: 'Distància total',
    estimatedPrice: 'Preu estimat',
    disclaimer: `Preu orientatiu. No inclou possibles recàrrecs i està subjecte a la confirmació final de ${company.name}.`,
    confirmMessage: (origin: string, destination: string, km: string, price: string) =>
      `Hola, voldria demanar un transport de vehicle.\n` +
      `Recollida: ${origin}\n` +
      `Entrega: ${destination}\n` +
      `Distància total (amb la sortida i la tornada a ${BASE}): ${km} km\n` +
      `Preu estimat per la calculadora del web: ${price} €\n` +
      `Em podeu confirmar si és possible i el preu final? Gràcies.`,
    confirm: 'Confirma per WhatsApp',
  },
};

export default function TransportQuoteForm({ locale }: { locale: Locale }) {
  const t = texts[locale];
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
        // Los mensajes de error se eligen aquí según el código de respuesta, en el idioma de la
        // página: los que devuelve la API están solo en castellano.
        if (response.status === 404) {
          setAddressNotFound(true);
        } else {
          setError(response.status === 400 ? t.missingAddresses : t.routeError);
        }
        return;
      }

      setResult({
        toPickupKm: data.toPickupKm,
        loadedKm: data.loadedKm,
        returnKm: data.returnKm,
        originLabel: data.originLabel,
        destinationLabel: data.destinationLabel,
      });
    } catch {
      setError(t.connectionError);
    } finally {
      setIsLoading(false);
    }
  };

  const totalKm = result ? result.toPickupKm + result.loadedKm + result.returnKm : 0;
  const distance = formatNumber(totalKm, locale, 1);
  const price = result ? formatNumber(transportPrice(result), locale, 2) : '';
  const emptyRate = `${t.empty} · ${formatNumber(pricing.emptyPricePerKm, locale, 2)} €/km`;
  const loadedRate = `${t.loaded} · ${formatNumber(pricing.loadedPricePerKm, locale, 2)} €/km`;
  const legs = result
    ? [
        { label: t.legToPickup, rate: emptyRate, km: result.toPickupKm },
        { label: t.legLoaded, rate: loadedRate, km: result.loadedKm },
        { label: t.legReturn, rate: emptyRate, km: result.returnKm },
      ]
    : [];

  return (
    <div className="space-y-6">
      <p className="text-gray-600 dark:text-gray-300">{t.intro}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <AddressAutocomplete
          id="origin"
          label={t.originLabel}
          placeholder={t.originPlaceholder}
          value={origin}
          onChange={setOrigin}
          locale={locale}
        />

        <AddressAutocomplete
          id="destination"
          label={t.destinationLabel}
          placeholder={t.destinationPlaceholder}
          value={destination}
          onChange={setDestination}
          locale={locale}
        />

        <button
          type="submit"
          disabled={isLoading}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-red-600 px-6 py-2 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FaRoute className="h-4 w-4" />
          {isLoading ? t.calculating : t.calculate}
        </button>
      </form>

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-md p-4 text-red-800 dark:text-red-300">
          {error}
        </div>
      )}

      {addressNotFound && (
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-md p-4 space-y-3">
          <p className="text-amber-800 dark:text-amber-300">{t.notFound}</p>
          <a
            href={`${company.whatsappHref}?text=${encodeURIComponent(t.notFoundMessage(origin.label, destination.label))}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 transition-colors"
          >
            <FaWhatsapp className="h-4 w-4" /> {t.askWhatsapp}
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
                <dt className="text-sm text-gray-500 dark:text-gray-400">{t.pickup}</dt>
                <dd className="font-medium text-gray-900 dark:text-white">{result.originLabel}</dd>
              </div>
              <div>
                <dt className="text-sm text-gray-500 dark:text-gray-400">{t.delivery}</dt>
                <dd className="font-medium text-gray-900 dark:text-white">{result.destinationLabel}</dd>
              </div>
            </dl>
            <p className="text-xs text-gray-500 dark:text-gray-400">{t.wrongAddressTip}</p>
          </div>
          {/* El precio cuenta todo el recorrido de la grúa, no solo de la recogida a la entrega:
              enseñar cada tramo con su tarifa evita que el total sorprenda. */}
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{t.routeHeading}</p>
            <ul className="divide-y divide-gray-200 dark:divide-gray-700 rounded-lg border border-gray-200 dark:border-gray-700">
              {legs.map((leg) => (
                <li key={leg.label} className="flex items-center justify-between gap-4 px-4 py-2">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{leg.label}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{leg.rate}</p>
                  </div>
                  <p className="font-medium text-gray-900 dark:text-white whitespace-nowrap">
                    {formatNumber(leg.km, locale, 1)} km
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t.totalDistance}</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{distance} km</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t.estimatedPrice}</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">{price} €</p>
            </div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">{t.disclaimer}</p>
          {/* El mensaje lleva los datos del cálculo para que el cliente no tenga que repetirlos. */}
          <a
            href={`${company.whatsappHref}?text=${encodeURIComponent(
              t.confirmMessage(result.originLabel, result.destinationLabel, distance, price)
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 transition-colors"
          >
            <FaWhatsapp className="h-4 w-4" /> {t.confirm}
          </a>
        </div>
      )}
    </div>
  );
}
