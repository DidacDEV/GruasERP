'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaBell } from 'react-icons/fa';
import { getClientApiUrl } from '../lib/api';
import { company, getServices } from '../lib/company';
import { contactServiceParam, pagePaths, type Locale } from '../lib/i18n';
import AddressAutocomplete, { type SelectedAddress } from './AddressAutocomplete';
import { sanitizePhoneInput } from '../lib/phone';

// Debe coincidir con Field(max_length=...) en backend/app/schemas.py (ContactMessageCreate.location).
const LOCATION_MAX_LENGTH = 500;
const EMPTY_LOCATION: SelectedAddress = { label: '' };

// Tipos de vehículo: el valor es el que guarda el backend (igual en los dos idiomas).
const VEHICLE_VALUES = ['automovil', '4x4', 'moto', 'quad', 'furgoneta', 'maquinaria', 'otros'] as const;

const es = {
  // Los clientes casi no usaban el formulario, y la sospecha es que lo tomaban por uno de esos que
  // nadie lee. Este sí se lee al momento: cada envío manda un aviso push al móvil del conductor
  // (backend/app/push.py). Por eso se dice aquí, en el botón y al terminar (2026-10-09).
  instantTitle: 'Aviso al momento en el móvil del conductor',
  instantText:
    'Este formulario no se queda en un buzón: en cuanto lo envías, al conductor le llega un aviso al móvil con tu solicitud, a cualquier hora, y te contesta él mismo.',
  nameLabel: 'Nombre completo',
  namePlaceholder: 'Ingrese su nombre completo',
  emailLabel: 'Correo electrónico',
  emailPlaceholder: 'ejemplo@email.com',
  phoneLabel: 'Teléfono de contacto',
  vehicleLabel: 'Tipo de vehículo',
  vehiclePlaceholder: 'Seleccione un tipo de vehículo',
  vehicles: {
    automovil: 'Automóvil',
    '4x4': '4x4',
    moto: 'Motocicleta',
    quad: 'Quad',
    furgoneta: 'Furgoneta / Furgón',
    maquinaria: 'Maquinaria',
    otros: 'Otros',
  } as Record<(typeof VEHICLE_VALUES)[number], string>,
  serviceLabel: 'Tipo de servicio necesario',
  servicePlaceholder: 'Seleccione el servicio',
  pickupLabel: 'Dirección de recogida',
  locationLabel: 'Ubicación actual',
  locationPlaceholder: 'Ej: Carrer Major 5, Linyola (o una referencia cercana si no tienes la dirección)',
  deliveryLabel: 'Dirección de entrega',
  deliveryPlaceholder: 'Ej: Carrer de Balmes 200, Barcelona',
  sending: 'Avisando al conductor...',
  send: 'Enviar y avisar al conductor',
  privacyTitle: 'Protección de datos.',
  privacyText: `Responsable: ${company.legal.fiscalName} (${company.name}). Finalidad: atender tu solicitud y, si la contratas, prestarte el servicio. Legitimación: tu propia petición (medidas precontractuales). Destinatarios: no se ceden a terceros salvo obligación legal o, si el servicio lo paga tu seguro, a tu aseguradora. Derechos: acceso, rectificación, supresión y los demás que se explican en la`,
  privacyLink: 'política de privacidad',
  // Repite el teléfono que ha escrito el cliente: así puede ver si se equivocó al teclearlo.
  success: (phone: string) =>
    `¡Enviado! El conductor ya tiene el aviso en el móvil y te contestará al ${phone} por WhatsApp o por teléfono.`,
  errorNetwork:
    'No se ha podido conectar. Comprueba tu conexión a internet e inténtalo de nuevo, o escríbenos por WhatsApp.',
  errorServer: 'Hubo un error al enviar la solicitud. Por favor, inténtalo de nuevo en unos minutos.',
  errorRateLimit:
    'Se han enviado demasiadas solicitudes seguidas desde esta conexión. Espera un poco antes de volver a intentarlo, o escríbenos directamente por WhatsApp.',
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    instantTitle: "Avís a l'instant al mòbil del conductor",
    instantText:
      "Aquest formulari no es queda en una bústia: tan bon punt l'envies, al conductor li arriba un avís al mòbil amb la teva sol·licitud, a qualsevol hora, i et respon ell mateix.",
    nameLabel: 'Nom complet',
    namePlaceholder: 'Escriu el teu nom complet',
    emailLabel: 'Correu electrònic',
    emailPlaceholder: 'exemple@email.com',
    phoneLabel: 'Telèfon de contacte',
    vehicleLabel: 'Tipus de vehicle',
    vehiclePlaceholder: 'Tria un tipus de vehicle',
    vehicles: {
      automovil: 'Automòbil',
      '4x4': '4x4',
      moto: 'Motocicleta',
      quad: 'Quad',
      furgoneta: 'Furgoneta / Furgó',
      maquinaria: 'Maquinària',
      otros: 'Altres',
    },
    serviceLabel: 'Tipus de servei que necessites',
    servicePlaceholder: 'Tria el servei',
    pickupLabel: 'Adreça de recollida',
    locationLabel: 'Ubicació actual',
    locationPlaceholder: "Ex.: Carrer Major 5, Linyola (o una referència propera si no tens l'adreça)",
    deliveryLabel: "Adreça d'entrega",
    deliveryPlaceholder: 'Ex.: Carrer de Balmes 200, Barcelona',
    sending: "S'està avisant el conductor...",
    send: 'Envia i avisa el conductor',
    privacyTitle: 'Protecció de dades.',
    privacyText: `Responsable: ${company.legal.fiscalName} (${company.name}). Finalitat: atendre la teva sol·licitud i, si la contractes, prestar-te el servei. Legitimació: la teva pròpia petició (mesures precontractuals). Destinataris: no es cedeixen a tercers llevat d'obligació legal o, si el servei el paga la teva assegurança, a la teva asseguradora. Drets: accés, rectificació, supressió i la resta que s'expliquen a la`,
    privacyLink: 'política de privacitat',
    success: (phone: string) =>
      `Enviat! El conductor ja té l'avís al mòbil i et respondrà al ${phone} per WhatsApp o per telèfon.`,
    errorNetwork:
      "No s'ha pogut connectar. Comprova la connexió a internet i torna-ho a provar, o escriu-nos per WhatsApp.",
    errorServer: "Hi ha hagut un error en enviar la sol·licitud. Torna-ho a provar d'aquí a uns minuts.",
    errorRateLimit:
      "S'han enviat massa sol·licituds seguides des d'aquesta connexió. Espera una mica abans de tornar-ho a provar, o escriu-nos directament per WhatsApp.",
  },
};

export default function ContactForm({ locale }: { locale: Locale }) {
  const t = texts[locale];
  const services = getServices(locale);
  // Nombre, correo y teléfono NO se guardan en el estado de React (ver handleSubmit: se leen
  // directamente del formulario al enviar). Antes sí estaban aquí, controlados con
  // value={formData.name} — pero eso choca con el autocompletado de contactos del navegador (el
  // que sugiere "Nombre + correo" al hacer clic en el campo Nombre): cuando el navegador rellena
  // un campo sin disparar el evento `input` que React necesita para enterarse (le pasa sobre todo
  // a los campos que se rellenan "de refilón", no al que se hace clic directamente — típicamente
  // el correo), React seguía pensando que el campo estaba vacío. El problema no terminaba ahí:
  // en cuanto el usuario tocaba OTRO campo (p. ej. elegía el tipo de vehículo), React volvía a
  // renderizar el formulario y, como seguía creyendo que el campo estaba vacío, BORRABA el texto
  // que el navegador acababa de rellenar — visible y reproducido a mano. El propietario lo
  // describió como "esta autocompletación hace que no se envíe el formulario correctamente".
  // Dejarlos sin controlar evita el choque de raíz: React ya no vuelve a escribir su valor en
  // cada render, así que no hay nada que "borrar" pase lo que pase con el autocompletado.
  const [formData, setFormData] = useState({ vehicle: '', issue: '' });
  const [location, setLocation] = useState<SelectedAddress>(EMPTY_LOCATION);
  const [destination, setDestination] = useState<SelectedAddress>(EMPTY_LOCATION);
  const isTransport = formData.issue === 'transporte-de-vehiculos';

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error-network' | 'error-server' | 'error-rate-limit' | null>(null);
  // El formulario se vacía al enviarlo: el teléfono se guarda aparte para el mensaje de éxito.
  const [sentPhone, setSentPhone] = useState('');

  // Preselecciona el servicio si se llega desde un botón "Solicitar" (/contacto?servicio=... o
  // /ca/contacte?servei=..., con la dirección del servicio en ese idioma).
  // Se lee de window.location y no con useSearchParams() a propósito: en una página estática,
  // useSearchParams() hace que todo el formulario se pinte solo en el navegador, así que el HTML
  // inicial (el que ve Google y el que aparece antes de cargar el JavaScript) mostraba un
  // "Cargando..." en lugar del formulario, que luego empujaba el resto de la página al aparecer.
  useEffect(() => {
    const serviceParam = new URLSearchParams(window.location.search).get(contactServiceParam[locale]);
    const preselected = services.find((service) => service.slug === serviceParam);
    if (preselected) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData(prev => ({ ...prev, issue: preselected.id }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // El teléfono sigue filtrando caracteres no numéricos mientras se escribe, pero de forma
  // imperativa sobre el propio campo (sin pasar por el estado de React) — mismo motivo que arriba:
  // así no hay ningún `value` controlado que el autocompletado del navegador pueda chocar.
  const handlePhoneInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.target.value = sanitizePhoneInput(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Se captura el formulario ya aquí (antes del primer `await`): pasado ese punto,
    // e.currentTarget deja de estar disponible.
    const formEl = e.currentTarget;
    const domData = new FormData(formEl);
    const name = String(domData.get('name') ?? '');
    const email = String(domData.get('email') ?? '');
    const phone = sanitizePhoneInput(String(domData.get('phone') ?? ''));
    const honeypot = String(domData.get('hp_check') ?? '');

    let response: Response;
    try {
      response = await fetch(`${getClientApiUrl()}/contact-messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          vehicle_type: formData.vehicle,
          service_type: formData.issue,
          // En castellano también desde la web en catalán: el backend separa recogida y entrega
          // buscando exactamente este formato (_TRANSPORT_LOCATION_RE en backend/app/crud.py).
          location: isTransport && destination.label
            ? `Recogida: ${location.label} | Entrega: ${destination.label}`
            : location.label,
          hp_check: honeypot,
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
      // 429: el límite antispam (5 envíos/hora por IP, ver backend/app/routers/contact.py) se
      // trata aparte del resto de errores de servidor — el mensaje genérico ("inténtalo en unos
      // minutos") es engañoso aquí, porque la espera real puede ser de hasta una hora.
      setSubmitStatus(response.status === 429 ? 'error-rate-limit' : 'error-server');
      setIsSubmitting(false);
      return;
    }

    setSubmitStatus('success');
    setSentPhone(phone);
    formEl.reset();
    setFormData({ vehicle: '', issue: '' });
    setLocation(EMPTY_LOCATION);
    setDestination(EMPTY_LOCATION);
    setIsSubmitting(false);
  };

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-start gap-4 rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800/50">
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-red-600 text-white">
            <FaBell className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">{t.instantTitle}</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{t.instantText}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Campo trampa antispam: oculto de la vista y del tabulador, un humano nunca lo
              rellena. Se llama "hp_check" y no algo como "website" a propósito — un nombre que
              suena a campo real es justo lo que el autocompletado del navegador puede intentar
              rellenar por su cuenta, disparando la trampa con un envío legítimo (ver
              docs/CHANGELOG.md). */}
          <input
            type="text"
            name="hp_check"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute left-[-9999px] w-px h-px overflow-hidden"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t.nameLabel}
              </label>
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                required
                maxLength={120}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
                placeholder={t.namePlaceholder}
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t.emailLabel}
              </label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
                placeholder={t.emailPlaceholder}
              />
            </div>
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t.phoneLabel}
            </label>
            <input
              type="tel"
              inputMode="tel"
              id="phone"
              name="phone"
              autoComplete="tel"
              onChange={handlePhoneInput}
              required
              maxLength={30}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
              placeholder="+34 6XX XXX XXX"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="vehicle" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t.vehicleLabel}
              </label>
              <select
                id="vehicle"
                name="vehicle"
                value={formData.vehicle}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
              >
                <option value="">{t.vehiclePlaceholder}</option>
                {VEHICLE_VALUES.map((value) => (
                  <option key={value} value={value}>
                    {t.vehicles[value]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="issue" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t.serviceLabel}
              </label>
              <select
                id="issue"
                name="issue"
                value={formData.issue}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
              >
                <option value="">{t.servicePlaceholder}</option>
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={isTransport ? 'grid gap-4 sm:grid-cols-2' : undefined}>
            <AddressAutocomplete
              id="location"
              label={isTransport ? t.pickupLabel : t.locationLabel}
              placeholder={t.locationPlaceholder}
              value={location}
              onChange={setLocation}
              maxLength={LOCATION_MAX_LENGTH}
              locale={locale}
            />
            {isTransport && (
              <AddressAutocomplete
                id="destination"
                label={t.deliveryLabel}
                placeholder={t.deliveryPlaceholder}
                value={destination}
                onChange={setDestination}
                maxLength={LOCATION_MAX_LENGTH}
                locale={locale}
              />
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FaBell className="h-4 w-4" />
            {isSubmitting ? t.sending : t.send}
          </button>

          {/* Información básica de protección de datos: el RGPD (art. 13) obliga a darla en el
              mismo sitio donde se recogen los datos. El detalle completo está en la política de
              privacidad. */}
          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
            <strong>{t.privacyTitle}</strong> {t.privacyText}{' '}
            <Link href={pagePaths.privacy[locale]} className="underline hover:text-red-600 dark:hover:text-red-400">
              {t.privacyLink}
            </Link>
            .
          </p>
        </form>

        {submitStatus === 'success' && (
          <div
            role="status"
            className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-md p-4 text-green-800 dark:text-green-300"
          >
            {t.success(sentPhone)}
          </div>
        )}

        {submitStatus === 'error-network' && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-md p-4 text-red-800 dark:text-red-300">
            {t.errorNetwork}
          </div>
        )}

        {submitStatus === 'error-server' && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-md p-4 text-red-800 dark:text-red-300">
            {t.errorServer}
          </div>
        )}

        {submitStatus === 'error-rate-limit' && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-md p-4 text-red-800 dark:text-red-300">
            {t.errorRateLimit}
          </div>
        )}
      </div>
    </>
  );
}
