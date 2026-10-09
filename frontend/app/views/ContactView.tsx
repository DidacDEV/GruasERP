import { FaWhatsapp } from "react-icons/fa";
import ContactForm from "../components/ContactForm";
import GoogleMapEmbed from "../components/GoogleMapEmbed";
import { company, companyTexts } from "../lib/company";
import type { Locale } from "../lib/i18n";

// Página "Contacto" (/contacto y /ca/contacte): formulario y datos de contacto.

const es = {
  heading: "Pide tu grúa 24 horas",
  // No decir que WhatsApp es "la forma más rápida": el formulario también le llega al momento al
  // conductor, y antes se presentaba como la opción lenta (2026-10-09).
  intro: `Escríbenos por WhatsApp o déjanos tus datos en el formulario: los dos le llegan al momento al móvil del conductor, a cualquier hora. Atendemos en ${company.address.city}, ${company.address.province} y toda España.`,
  email: "Correo electrónico",
  phone: "Teléfono",
  location: "Ubicación",
  hours: "Horario de atención",
  coverage: "Cobertura",
  coverageText: "Cataluña, España e internacional — sin límite de distancia",
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    heading: "Demana la teva grua 24 hores",
    intro: `Escriu-nos per WhatsApp o deixa'ns les teves dades al formulari: tots dos arriben a l'instant al mòbil del conductor, a qualsevol hora. Atenem a ${company.address.city}, ${company.address.province} i tot Espanya.`,
    email: "Correu electrònic",
    phone: "Telèfon",
    location: "Ubicació",
    hours: "Horari d'atenció",
    coverage: "Cobertura",
    coverageText: "Catalunya, Espanya i internacional — sense límit de distància",
  },
};

export default function ContactView({ locale }: { locale: Locale }) {
  const t = texts[locale];

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <div className="py-20 sm:py-24 lg:py-28">
        <div className="content-constrained">
          <h1 className="text-3xl font-bold text-center mb-4 text-gray-900 dark:text-white">{t.heading}</h1>
          <p className="text-center text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-12">{t.intro}</p>

          <div className="grid gap-8 md:grid-cols-2 md:items-start">
            {/* Contact Form */}
            <ContactForm locale={locale} />

            {/* Contact Info */}
            <div className="space-y-6">
              {/* WhatsApp (medio de contacto preferente) */}
              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 bg-green-100 text-green-600 rounded-md flex items-center justify-center dark:bg-green-900 dark:text-green-400">
                  <FaWhatsapp className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">WhatsApp</h3>
                  <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className="text-3xl font-bold text-gray-900 dark:text-white hover:text-red-600 dark:hover:text-red-400">
                    {company.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 bg-red-100 text-red-600 rounded-md flex items-center justify-center dark:bg-red-900 dark:text-red-400">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">{t.email}</h3>
                  <p className="break-all text-gray-600 dark:text-gray-300">
                    <a href={`mailto:${company.email}`} className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-200">
                      {company.email}
                    </a>
                  </p>
                </div>
              </div>

              {/* Teléfono */}
              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 bg-red-100 text-red-600 rounded-md flex items-center justify-center dark:bg-red-900 dark:text-red-400">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">{t.phone}</h3>
                  <a href={company.phoneHref} className="text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400">
                    {company.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Google Maps */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">{t.location}</h3>
                <div className="relative w-full h-64 overflow-hidden rounded-lg shadow">
                  <GoogleMapEmbed className="h-full w-full" />
                </div>
              </div>

              {/* Horario */}
              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 bg-red-100 text-red-600 rounded-md flex items-center justify-center dark:bg-red-900 dark:text-red-400">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">{t.hours}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{companyTexts[locale].hoursLong}</p>
                </div>
              </div>

              {/* Cobertura */}
              <div className="flex items-start space-x-4">
                <div className="h-10 w-10 bg-red-100 text-red-600 rounded-md flex items-center justify-center dark:bg-red-900 dark:text-red-400">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">{t.coverage}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{t.coverageText}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
