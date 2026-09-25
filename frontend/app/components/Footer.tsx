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
              {/* El logo es negro y no se vería sobre el fondo oscuro del pie: brightness-0 invert
                  lo pinta de blanco, como en la portada (Hero.tsx). */}
              <Image
                src="/images/Logo.png"
                alt="Logo Grúas Sánfer"
                width={40}
                height={40}
                className="h-12 w-12 brightness-0 invert"
              />
              <div>
                <h3 className="font-display text-xl font-bold text-white">{company.name}</h3>
                <p className="text-sm">Auxilio en carretera y transporte de vehículos</p>
              </div>
            </div>
            <p className="text-gray-400 max-w-xl">
              Tratamos cada vehículo como si fuera nuestra joya más preciada:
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
              <li><Link href="/servicios" className="hover:text-white transition-colors block">Servicios</Link></li>
              <li><Link href="/presupuestos" className="hover:text-white transition-colors block">Presupuestos</Link></li>
              <li><Link href="/sobre-nosotros" className="hover:text-white transition-colors block">Nosotros</Link></li>
              <li><Link href="/contacto" className="hover:text-white transition-colors block">Contacto</Link></li>
            </ul>
          </div>

          {/* Servicios */}
          <div>
            <h4 className="font-bold text-white mb-4">Servicios</h4>
            <ul className="space-y-2 text-left">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/servicios/${service.slug}`} className="hover:text-white transition-colors block">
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
                <path fillRule="evenodd" clipRule="evenodd" d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm1-16a1 1 0 10-2 0v6c0 .265.105.52.293.707l4 4a1 1 0 001.414-1.414L13 11.586V6z"/>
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
              <svg className="h-5 w-5 mt-0.5 text-gray-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z"/>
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
            <Link href="/aviso-legal" className="hover:text-white transition-colors">Aviso legal</Link>
            <Link href="/politica-de-privacidad" className="hover:text-white transition-colors">Política de privacidad</Link>
            <Link href="/politica-de-privacidad#cookies" className="hover:text-white transition-colors">Cookies</Link>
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
