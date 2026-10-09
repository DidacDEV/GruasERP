import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaBell, FaCalculator, FaCheckCircle, FaWhatsapp } from "react-icons/fa";
import FaqList from "../components/FaqList";
import FinalCTA from "../components/FinalCTA";
import { serviceIcons } from "../components/serviceIcons";
import { company, companyTexts, getServices, type ServiceInfo } from "../lib/company";
import { contactServicePath, pagePaths, servicePath, type Locale } from "../lib/i18n";

// Una página por servicio (/servicios/auxilio-en-carretera, /ca/serveis/auxili-en-carretera...)
// para que cada uno pueda aparecer en Google por su propia búsqueda ("baja de vehículos Lleida"...).
// El contenido sale de los servicios de app/lib/company.ts.

const es = {
  allServices: "Todos los servicios",
  available: `Disponible ${company.hoursShort}`,
  // El mensaje de WhatsApp llega ya escrito con el servicio, para que el cliente solo tenga que
  // añadir dónde está.
  whatsappMessage: (title: string) => `Hola, necesito el servicio de ${title.toLowerCase()}.`,
  requestWhatsapp: "Pedir por WhatsApp",
  requestForm: "Solicitar por formulario",
  // Que nadie descarte el formulario pensando que no se lee (ver ContactForm.tsx).
  formHint: "El formulario le llega al conductor al momento, con un aviso en el móvil.",
  calculateBudget: "Calcular presupuesto",
  whenNeeded: "¿Cuándo lo necesitas?",
  includes: "Qué incluye",
  practicalInfo: "Datos prácticos",
  availability: "Disponibilidad",
  serviceArea: "Zona de servicio",
  from: "desde",
  paymentMethods: "Formas de pago",
  phone: "WhatsApp y teléfono",
  faqs: "Preguntas frecuentes",
  otherServices: "Otros servicios",
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    allServices: "Tots els serveis",
    available: `Disponible ${company.hoursShort}`,
    whatsappMessage: (title: string) => `Hola, necessito aquest servei: ${title.toLowerCase()}.`,
    requestWhatsapp: "Demana-ho per WhatsApp",
    requestForm: "Sol·licita-ho pel formulari",
    formHint: "El formulari li arriba al conductor a l'instant, amb un avís al mòbil.",
    calculateBudget: "Calcula el pressupost",
    whenNeeded: "Quan el necessites?",
    includes: "Què inclou",
    practicalInfo: "Dades pràctiques",
    availability: "Disponibilitat",
    serviceArea: "Zona de servei",
    from: "des de",
    paymentMethods: "Formes de pagament",
    phone: "WhatsApp i telèfon",
    faqs: "Preguntes freqüents",
    otherServices: "Altres serveis",
  },
};

export default function ServiceView({ service, locale }: { service: ServiceInfo; locale: Locale }) {
  const t = texts[locale];
  const { hoursLong, coverageAreas, coverageNote, paymentMethods } = companyTexts[locale];
  const Icon = serviceIcons[service.id];
  const otherServices = getServices(locale).filter((other) => other.id !== service.id);
  const whatsappMessage = encodeURIComponent(t.whatsappMessage(service.title));

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Cabecera: qué es, llamada a la acción y foto */}
      <section className="py-16 sm:py-20">
        <div className="content-constrained">
          <Link
            href={pagePaths.services[locale]}
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 mb-8"
          >
            <FaArrowLeft className="h-3.5 w-3.5" /> {t.allServices}
          </Link>

          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-red-600 dark:text-red-400">
                  {t.available}
                </p>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                {service.heading}
              </h1>
              <div className="space-y-4 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {service.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
                <a
                  href={`${company.whatsappHref}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors"
                >
                  <FaWhatsapp className="h-5 w-5" /> {t.requestWhatsapp}
                </a>
                <Link
                  href={contactServicePath(service, locale)}
                  className="inline-flex items-center justify-center px-6 py-3 border border-red-600 text-red-600 dark:text-red-400 font-semibold rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                  {t.requestForm}
                </Link>
                {service.id === "transporte-de-vehiculos" && (
                  <Link
                    href={pagePaths.budget[locale]}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-red-600 text-red-600 dark:text-red-400 font-semibold rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  >
                    <FaCalculator className="h-4 w-4" /> {t.calculateBudget}
                  </Link>
                )}
              </div>
              <p className="mt-3 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <FaBell className="h-3.5 w-3.5 flex-shrink-0 text-red-600 dark:text-red-400" /> {t.formHint}
              </p>
            </div>

            <div className="relative aspect-video lg:aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl">
              {/* Es la imagen principal de la página: se carga ya, sin esperar al scroll. */}
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                loading="eager"
                fetchPriority="high"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Detalle del servicio y datos prácticos */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <div className="content-constrained grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-3">{t.whenNeeded}</h2>
              <p className="text-gray-600 dark:text-gray-300">{service.whenNeeded}</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-4">{t.includes}</h2>
              <ul className="space-y-2">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                    <FaCheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="h-fit rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-sm">
            <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white mb-4">{t.practicalInfo}</h2>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-gray-900 dark:text-white">{t.availability}</dt>
                <dd className="text-gray-600 dark:text-gray-300">{hoursLong}</dd>
              </div>
              <div>
                <dt className="font-semibold text-gray-900 dark:text-white">{t.serviceArea}</dt>
                <dd className="text-gray-600 dark:text-gray-300">
                  {coverageAreas.join(" · ")}
                  <br />
                  {coverageNote}, {t.from} {company.address.city} ({company.address.province})
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-gray-900 dark:text-white">{t.paymentMethods}</dt>
                <dd className="text-gray-600 dark:text-gray-300">{paymentMethods.join(" · ")}</dd>
              </div>
              <div>
                <dt className="font-semibold text-gray-900 dark:text-white">{t.phone}</dt>
                <dd>
                  <a href={company.phoneHref} className="text-red-600 dark:text-red-400 hover:underline">
                    {company.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* Preguntas frecuentes del servicio */}
      <section className="py-16">
        <div className="content-constrained">
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">{t.faqs}</h2>
          <FaqList faqs={service.faqs} />
        </div>
      </section>

      {/* Enlaces al resto de servicios: ayudan al visitante y a que Google recorra todas las páginas */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <div className="content-constrained">
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            {t.otherServices}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((other) => {
              const OtherIcon = serviceIcons[other.id];
              return (
                <Link
                  key={other.id}
                  href={servicePath(other, locale)}
                  className="group flex flex-col gap-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 dark:bg-red-900/20">
                    <OtherIcon className="h-5 w-5 text-red-600 dark:text-red-400" />
                  </span>
                  <span className="font-display font-bold text-gray-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400">
                    {other.title}
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-300">{other.shortDescription}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCTA locale={locale} />
    </div>
  );
}
