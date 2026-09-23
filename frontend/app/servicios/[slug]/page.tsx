import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaCalculator, FaCheckCircle, FaWhatsapp } from "react-icons/fa";
import FinalCTA from "../../components/FinalCTA";
import { serviceIcons } from "../../components/serviceIcons";
import { company, services } from "../../lib/company";

// Una página por servicio (/servicios/auxilio-en-carretera, etc.) para que cada uno pueda
// aparecer en Google por su propia búsqueda ("baja de vehículos Lleida"...). Antes los 5
// servicios compartían /servicios y solo esa URL podía posicionar para todos. El contenido sale
// de `services` en app/lib/company.ts.

// Solo existen los servicios de company.ts: cualquier otra dirección bajo /servicios/ da 404.
export const dynamicParams = false;

// Las 5 páginas se generan como HTML estático al hacer el build.
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

function findService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) return {};

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/servicios/${service.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();

  const Icon = serviceIcons[service.slug];
  const otherServices = services.filter((other) => other.slug !== service.slug);
  // El mensaje de WhatsApp llega ya escrito con el servicio, para que el cliente solo tenga que
  // añadir dónde está.
  const whatsappMessage = encodeURIComponent(`Hola, necesito el servicio de ${service.title.toLowerCase()}.`);

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Cabecera: qué es, llamada a la acción y foto */}
      <section className="py-16 sm:py-20">
        <div className="content-constrained">
          <Link
            href="/servicios"
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 mb-8"
          >
            <FaArrowLeft className="h-3.5 w-3.5" /> Todos los servicios
          </Link>

          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-red-600 dark:text-red-400">
                  Disponible {company.hoursShort}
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
                  <FaWhatsapp className="h-5 w-5" /> Pedir por WhatsApp
                </a>
                <Link
                  href={`/contacto?servicio=${service.slug}`}
                  className="inline-flex items-center justify-center px-6 py-3 border border-red-600 text-red-600 dark:text-red-400 font-semibold rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                  Solicitar por formulario
                </Link>
                {service.slug === "transporte-de-vehiculos" && (
                  <Link
                    href="/presupuestos"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-red-600 text-red-600 dark:text-red-400 font-semibold rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  >
                    <FaCalculator className="h-4 w-4" /> Calcular presupuesto
                  </Link>
                )}
              </div>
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
              <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-3">
                ¿Cuándo lo necesitas?
              </h2>
              <p className="text-gray-600 dark:text-gray-300">{service.whenNeeded}</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-4">Qué incluye</h2>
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
            <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white mb-4">Datos prácticos</h2>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-gray-900 dark:text-white">Disponibilidad</dt>
                <dd className="text-gray-600 dark:text-gray-300">{company.hoursLong}</dd>
              </div>
              <div>
                <dt className="font-semibold text-gray-900 dark:text-white">Zona de servicio</dt>
                <dd className="text-gray-600 dark:text-gray-300">
                  {company.coverage.areas.join(" · ")}
                  <br />
                  {company.coverage.note}, desde {company.address.city} ({company.address.province})
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-gray-900 dark:text-white">Formas de pago</dt>
                <dd className="text-gray-600 dark:text-gray-300">{company.paymentMethods.join(" · ")}</dd>
              </div>
              <div>
                <dt className="font-semibold text-gray-900 dark:text-white">WhatsApp y teléfono</dt>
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
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Preguntas frecuentes
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {service.faqs.map((faq) => (
              <div
                key={faq.question}
                className="bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700/50 rounded-xl p-6 shadow-sm"
              >
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{faq.question}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enlaces al resto de servicios: ayudan al visitante y a que Google recorra todas las páginas */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <div className="content-constrained">
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Otros servicios
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((other) => {
              const OtherIcon = serviceIcons[other.slug];
              return (
                <Link
                  key={other.slug}
                  href={`/servicios/${other.slug}`}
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

      <FinalCTA />
    </div>
  );
}
