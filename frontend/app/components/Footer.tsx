'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FaWhatsapp } from 'react-icons/fa';
import { company, services } from '../lib/company';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Logo y descripción */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Image
                src="/images/Logo.png"
                alt="Logo Grúas Sánfer"
                width={40}
                height={40}
                className="h-12 w-12"
              />
              <div>
                <h3 className="text-xl font-bold text-white">{company.name}</h3>
                <p className="text-sm">Auxilio en carretera y transporte de vehículos</p>
              </div>
            </div>
            <p className="text-gray-400 max-w-xl">
              Disponibles {company.hoursShort}. Tratamos cada vehículo como si fuera nuestra joya más preciada:
              dinos cuándo y dónde lo necesitas, y allí estaremos.
            </p>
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
            <h4 className="font-bold text-white mb-4">Enlaces rápidos</h4>
            <ul className="space-y-2 text-left">
              <li><Link href="/" className="hover:text-white transition-colors block">Inicio</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors block">Servicios</Link></li>
              <li><Link href="/presupuestos" className="hover:text-white transition-colors block">Presupuestos</Link></li>
              <li><Link href="/about-us" className="hover:text-white transition-colors block">Nosotros</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors block">Contacto</Link></li>
            </ul>
          </div>

          {/* Servicios */}
          <div>
            <h4 className="font-bold text-white mb-4">Servicios</h4>
            <ul className="space-y-2 text-left">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services#${service.slug}`} className="hover:text-white transition-colors block">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className="space-y-3">
            <h4 className="font-bold text-white mb-4">Contacto</h4>
            <div className="flex items-start space-x-3">
              <svg className="h-5 w-5 mt-0.5 text-gray-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.08 2h3a2 2 0 0 1 2 1.72 12.07 12.07 0 0 0 .78 2.32A12.07 12.07 0 0 0 6 18c0 2.03.57 3.93 1.5 5.48l1.93-.92a2 2 0 0 1 2.44-.69l1.93.92a2 2 0 0 1 2.59-.94c1.13-.59 2.16-1.43 2.86-2.55l-.92-1.93a2 2 0 0 1-.69-2.44l.92-1.93c-1.13-.59-2.16-1.42-2.86-2.55l-.92-1.93a2 2 0 0 1-2.44-.69l-1.93.92a2 2 0 0 1-2.59.94c-1.13.59-2.16 1.43-2.86 2.55l.92 1.93a2 2 0 0 1 .69 2.44l-.92 1.93a2 2 0 0 1 2.44.69l1.93-.92a2 2 0 0 1 2.44-.69z"/>
              </svg>
              <div>
                <p className="text-sm">Horario de atención</p>
                <p className="font-medium">{company.hoursLong}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <FaWhatsapp className="h-5 w-5 mt-0.5 text-gray-400 flex-shrink-0" />
              <div>
                <p className="text-sm">WhatsApp / Teléfono</p>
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
                <p className="text-sm">Correo electrónico</p>
                <a href={`mailto:${company.email}`} className="font-medium text-white hover:underline">{company.email}</a>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <svg className="h-5 w-5 mt-0.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 12.414a2 2 0 00-2.828 0L7.343 16.657a2 2 0 000 2.828l2.828 2.828a2 2 0 002.828 0l8.486-8.485a2 2 0 000-2.828z"/>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.414 18.586l3.757-3.757a2 2 0 00-2.828-2.828l-3.757 3.757z"/>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7.5h5.293a1 1 0 01.707.293l2.414 2.414a1 1 0 01-.293.707V15a3 3 0 01-3 3H6a3 3 0 01-3-3V4.5a3 3 0 013-3h4.293a1 1 0 01.707-.293l1.414-1.414A1 1 0 019.5 3H15a3 3 0 013 3v4.293a1 1 0 01-.293.707l-2.414 2.414A1 1 0 0112.707 14H9a1 1 0 01-1-1V7.5z"/>
              </svg>
              <div>
                <p className="text-sm">Ubicación</p>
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
            <a href="/privacy-policy" className="hover:text-white transition-colors">Política de privacidad</a>
            <a href="/terms-conditions" className="hover:text-white transition-colors">Términos y condiciones</a>
          </div>
          <p className="mt-4 text-gray-500">
            © {new Date().getFullYear()} {company.name}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
