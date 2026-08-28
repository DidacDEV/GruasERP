'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { API_URL } from '../lib/api';
import AddressAutocomplete, { type SelectedAddress } from '../components/AddressAutocomplete';
import { sanitizePhoneInput } from '../lib/phone';

// Debe coincidir con Field(max_length=...) en backend/app/schemas.py (ContactMessageCreate.location).
const LOCATION_MAX_LENGTH = 500;
const EMPTY_LOCATION: SelectedAddress = { label: '' };

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    vehicle: '',
    issue: '',
  });
  const [location, setLocation] = useState<SelectedAddress>(EMPTY_LOCATION);
  const [destination, setDestination] = useState<SelectedAddress>(EMPTY_LOCATION);
  // Campo trampa antispam: invisible para una persona, pero los bots que rellenan formularios
  // automáticamente sí lo detectan y completan (ver backend/app/routers/contact.py).
  const [website, setWebsite] = useState('');
  const isTransport = formData.issue === 'transporte-de-vehiculos';

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error-network' | 'error-server' | null>(null);
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get('servicio');

  // Initialize form with service if provided
  useEffect(() => {
    if (serviceParam) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData(prev => ({ ...prev, issue: serviceParam }));
    }
  }, [serviceParam]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const nextValue = name === 'phone' ? sanitizePhoneInput(value) : value;
    setFormData(prev => ({ ...prev, [name]: nextValue }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    let response: Response;
    try {
      response = await fetch(`${API_URL}/contact-messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          vehicle_type: formData.vehicle,
          service_type: formData.issue,
          location: isTransport && destination.label
            ? `Recogida: ${location.label} | Entrega: ${destination.label}`
            : location.label,
          website,
        }),
      });
    } catch {
      // fetch solo lanza si la petición nunca llegó a completarse (sin conexión, el backend
      // caído...), no cuando el servidor responde con un error — distinción explícita para no
      // dar un mensaje genérico que no ayuda a diagnosticar (docs/pre_launch_audit.md, punto 🟢 #7).
      setSubmitStatus('error-network');
      setIsSubmitting(false);
      return;
    }

    if (!response.ok) {
      setSubmitStatus('error-server');
      setIsSubmitting(false);
      return;
    }

    setSubmitStatus('success');
    setFormData({
      name: '',
      email: '',
      phone: '',
      vehicle: '',
      issue: '',
    });
    setLocation(EMPTY_LOCATION);
    setDestination(EMPTY_LOCATION);
    setIsSubmitting(false);
  };

  return (
    <>
      <div className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Campo trampa antispam: oculto de la vista y del tabulador, un humano nunca lo rellena. */}
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute left-[-9999px] w-px h-px overflow-hidden"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Nombre completo
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                maxLength={120}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
                placeholder="Ingrese su nombre completo"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Correo electrónico
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
                placeholder="ejemplo@email.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Teléfono de contacto
            </label>
            <input
              type="tel"
              inputMode="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              maxLength={30}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
              placeholder="+34 6XX XXX XXX"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="vehicle" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Tipo de vehículo
              </label>
              <select
                id="vehicle"
                name="vehicle"
                value={formData.vehicle}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
              >
                <option value="">Seleccione un tipo de vehículo</option>
                <option value="automovil">Automóvil</option>
                <option value="4x4">4x4</option>
                <option value="moto">Motocicleta</option>
                <option value="quad">Quad</option>
                <option value="furgoneta">Furgoneta / Furgón</option>
                <option value="maquinaria">Maquinaria</option>
                <option value="otros">Otros</option>
              </select>
            </div>

            <div>
              <label htmlFor="issue" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Tipo de servicio necesario
              </label>
              <select
                id="issue"
                name="issue"
                value={formData.issue}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
              >
                <option value="">Seleccione el servicio</option>
                <option value="auxilio-en-carretera">Auxilio en carretera</option>
                <option value="arranque-de-bateria">Arranque por batería descargada</option>
                <option value="cambio-de-ruedas">Cambio de ruedas</option>
                <option value="transporte-de-vehiculos">Transporte de vehículos</option>
                <option value="baja-de-vehiculos">Baja de vehículos</option>
              </select>
            </div>
          </div>

          <div className={isTransport ? 'grid gap-4 sm:grid-cols-2' : undefined}>
            <AddressAutocomplete
              id="location"
              label={isTransport ? 'Dirección de recogida' : 'Ubicación actual'}
              placeholder="Ej: Carrer Major 5, Linyola (o una referencia cercana si no tienes la dirección)"
              value={location}
              onChange={setLocation}
              maxLength={LOCATION_MAX_LENGTH}
            />
            {isTransport && (
              <AddressAutocomplete
                id="destination"
                label="Dirección de entrega"
                placeholder="Ej: Carrer de Balmes 200, Barcelona"
                value={destination}
                onChange={setDestination}
                maxLength={LOCATION_MAX_LENGTH}
              />
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Enviando...' : 'Enviar Solicitud'}
          </button>
        </form>

        {submitStatus === 'success' && (
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-md p-4 text-green-800 dark:text-green-300">
            ¡Gracias por contactarnos! Nos pondremos en contacto contigo pronto.
          </div>
        )}

        {submitStatus === 'error-network' && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-md p-4 text-red-800 dark:text-red-300">
            No se ha podido conectar. Comprueba tu conexión a internet e inténtalo de nuevo, o
            escríbenos por WhatsApp.
          </div>
        )}

        {submitStatus === 'error-server' && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-md p-4 text-red-800 dark:text-red-300">
            Hubo un error al enviar la solicitud. Por favor, inténtalo de nuevo en unos minutos.
          </div>
        )}
      </div>
    </>
  );
}