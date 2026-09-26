import Link from 'next/link';
import Image from 'next/image';
import { FaWhatsapp } from 'react-icons/fa';
import { company, companyTexts, getServices } from '../lib/company';
import { pagePaths, servicePath, type Locale } from '../lib/i18n';
import CookieSettingsButton from './CookieSettingsButton';

const es = {
  logoAlt: "Logo Grúas Sánfer",
  tagline: "Auxilio en carretera y transporte de vehículos",
  description: "Tratamos cada vehículo como si fuera nuestra joya más preciada: dinos cuándo y dónde lo necesitas, y allí estaremos.",
  quickLinks: "Enlaces rápidos",
  home: "Inicio",
  services: "Servicios",
  budget: "Presupuestos",
  about: "Nosotros",
  contact: "Contacto",
  hours: "Horario de atención",
  phone: "WhatsApp / Teléfono",
  email: "Correo electrónico",
  location: "Ubicación",
  legalNotice: "Aviso legal",
  privacy: "Política de privacidad",
  cookies: "Cookies",
  rights: "Todos los derechos reservados.",
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    logoAlt: "Logotip de Grúas Sánfer",
    tagline: "Auxili en carretera i transport de vehicles",
    description: "Tractem cada vehicle com si fos la nostra joia més preuada: digues-nos quan i on el necessites, i allà serem.",
    quickLinks: "Enllaços ràpids",
    home: "Inici",
    services: "Serveis",
    budget: "Pressupostos",
    about: "Qui som",
    contact: "Contacte",
    hours: "Horari d'atenció",
    phone: "WhatsApp / Telèfon",
    email: "Correu electrònic",
    location: "Ubicació",
    legalNotice: "Avís legal",
    privacy: "Política de privacitat",
    cookies: "Galetes",
    rights: "Tots els drets reservats.",
  },
};

const Footer = ({ locale }: { locale: Locale }) => {
  const t = texts[locale];

  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Logo y descripción */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              {/* El logo es negro y no se vería sobre el fondo oscuro del pie: brightness-0 invert
                  lo pinta de blanco, como en la portada (Hero.tsx). */}
              <Image
                src="/images/Logo.png"
                alt={t.logoAlt}
                width={40}
                height={40}
                className="h-12 w-12 brightness-0 invert"
              />
              <div>
                <h3 className="font-display text-xl font-bold text-white">{company.name}</h3>
                <p className="text-sm">{t.tagline}</p>
              </div>
            </div>
            <p className="text-gray-400 max-w-xl">{t.description}</p>
            <a
              href={company.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <FaWhatsapp className="h-5 w-5" />
              WhatsApp
            </a>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h4 className="font-bold text-white mb-4">{t.quickLinks}</h4>
            <ul className="space-y-2 text-left">
              <li><Link href={pagePaths.home[locale]} className="hover:text-white transition-colors block">{t.home}</Link></li>
              <li><Link href={pagePaths.services[locale]} className="hover:text-white transition-colors block">{t.services}</Link></li>
              <li><Link href={pagePaths.budget[locale]} className="hover:text-white transition-colors block">{t.budget}</Link></li>
              <li><Link href={pagePaths.about[locale]} className="hover:text-white transition-colors block">{t.about}</Link></li>
              <li><Link href={pagePaths.contact[locale]} className="hover:text-white transition-colors block">{t.contact}</Link></li>
            </ul>
          </div>

          {/* Servicios */}
          <div>
            <h4 className="font-bold text-white mb-4">{t.services}</h4>
            <ul className="space-y-2 text-left">
              {getServices(locale).map((service) => (
                <li key={service.id}>
                  <Link href={servicePath(service, locale)} className="hover:text-white transition-colors block">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className="space-y-3">
            <h4 className="font-bold text-white mb-4">{t.contact}</h4>
            <div className="flex items-start space-x-3">
              <svg className="h-5 w-5 mt-0.5 text-gray-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm1-16a1 1 0 10-2 0v6c0 .265.105.52.293.707l4 4a1 1 0 001.414-1.414L13 11.586V6z"/>
              </svg>
              <div>
                <p className="text-sm">{t.hours}</p>
                <p className="font-medium">{companyTexts[locale].hoursLong}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <FaWhatsapp className="h-5 w-5 mt-0.5 text-gray-400 flex-shrink-0" />
              <div>
                <p className="text-sm">{t.phone}</p>
                <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-medium text-white hover:underline">
                  {company.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <svg className="h-5 w-5 mt-0.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              <div>
                <p className="text-sm">{t.email}</p>
                <a href={`mailto:${company.email}`} className="font-medium text-white hover:underline">{company.email}</a>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <svg className="h-5 w-5 mt-0.5 text-gray-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z"/>
              </svg>
              <div>
                <p className="text-sm">{t.location}</p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(`${company.address.street}, ${company.address.city}, ${company.address.province}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white hover:underline"
                >
                  {company.address.city} ({company.address.province})
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <div className="flex flex-col sm:flex-row sm:justify-center space-y-2 sm:space-y-0 sm:space-x-6">
            <Link href={pagePaths.legalNotice[locale]} className="hover:text-white transition-colors">{t.legalNotice}</Link>
            <Link href={pagePaths.privacy[locale]} className="hover:text-white transition-colors">{t.privacy}</Link>
            <Link href={`${pagePaths.privacy[locale]}#cookies`} className="hover:text-white transition-colors">{t.cookies}</Link>
            <CookieSettingsButton locale={locale} className="hover:text-white transition-colors" />
          </div>
          <p className="mt-4 text-gray-500">
            © {new Date().getFullYear()} {company.name}. {t.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
