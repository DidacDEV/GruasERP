'use client';

import Link from 'next/link';
import Image from 'next/image';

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
                alt="Logo Gruas Sanfer"
                width={40}
                height={40}
                className="h-12 w-12"
              />
              <div>
                <h3 className="text-xl font-bold text-white">Gruas Sanfer</h3>
                <p className="text-sm">Servicio confiable de grúas y asistencia en carretera</p>
              </div>
            </div>
            <p className="text-gray-400 max-w-xl">
              Asistencia vehicular 24/7 con respuesta rápida, precios transparentes
              y atención personalizada para emergencias en carretera.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.675 9.09l-1.41-2.2c-.38-.6-1.06-.89-1.75-.65l-1.2.4-1.41-1.21a4.87 4.87 0 0 0-2.6-1A4.87 4.87 0 0 0 12 3c-.26 0-.52.02-.77.06a4.85 4.85 0 0 0-2.6 1l-1.41 1.21-1.2-.4c-.69-.24-1.37.05-1.75.65l-1.41 2.2A2.48 2.48 0 0 0 7 11.5c0 .17.02.33.06.5l-1.06.66c.17.11.29.27.34.43l.44 1.38c-.03.09-.06.19-.06.29v.61c0 .41.34.75.75.75h4.66l-.37 2.33A2.48 2.48 0 0 0 12 21c.41 0 .79-.16 1.08-.43l1.69-.82-.23 1.45c-.12.74.29 1.45.96 1.8l1.48-.63c.46-.19.94-.19 1.4 0l1.48.63c.67-.35 1.08-1.06.96-1.8l-.23-1.45 1.69.82c.29.27.67.43 1.08.43h4.66c.41 0 .75-.34.75-.75v-.61c0-.1-.03-.2-.06-.29l.44-1.38c.05-.16.17-.32.34-.43l-1.06-.66c.04-.17.06-.33.06-.5a2.48 2.48 0 0 0-.325-2.41z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 2.5a7.6 7.6 0 0 1-2.2.63c2.88-1.72 5-4.55 5-7.85 0-3.52-2.85-6.38-6.38-6.38-3.3 0-6.02 2.12-7.85 5-2.13-.65-4.02-1.63-5.36-2.98A11.39 11.39 0 0 0 2 2.5a11.38 11.38 0 0 0-2.57 7.88c0 3.96 2.55 7.3 5.88 8.54a11.37 11.37 0 0 1-5.13-.14c-.5 1.43-.78 3.04-.78 4.65 0 3.56 2.55 6.5 5.88 7.18a11.34 11.34 0 0 1-5.13.14c-.5 1.43-.78 3.04-.78 4.65 0 3.56 2.55 6.5 5.88 7.18-1.24.28-2.5.44-3.79.44-.93 0-1.84-.09-2.71-.25-.3 1.16-.47 2.37-.47 3.58 0 2.48.8 4.75 2.07 6.29a4.81 4.81 0 0 0- 3.0-1.06.18c-.26 0-.52-.02-.77-.06a4.84 4.84 0 0 0-2.51-.73c-.86 2.55-1.36 5.29-1.36 8.16 0 4.28 3.11 7.78 6.95 8.58-.3.07-.62.11-.95.11-.23 0-.46-.02-.68-.06a6.91 6.91 0 0 0-1.76.41c-.43 0-.85-.13-1.21-.35l-.41-1.03a6.89 6.89 0 0 0 1.78.36c.42 0 .83-.13 1.21-.35z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h4 className="font-bold text-white mb-4">Enlaces rápidos</h4>
            <ul className="space-y-2 text-left">
              <li><Link href="/" className="hover:text-white transition-colors block">Inicio</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors block">Servicios</Link></li>
              <li><Link href="/about-us" className="hover:text-white transition-colors block">Nosotros</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors block">Contacto</Link></li>
            </ul>
          </div>

          {/* Servicios */}
          <div>
            <h4 className="font-bold text-white mb-4">Servicios</h4>
            <ul className="space-y-2 text-left">
              <li><Link href="/services#asistencia-en-carretera" className="hover:text-white transition-colors block">Asistencia en carretera</Link></li>
              <li><Link href="/services#arranque-de-bateria" className="hover:text-white transition-colors block">Arranque de batería</Link></li>
              <li><Link href="/services#cambio-de-rueda" className="hover:text-white transition-colors block">Cambio de rueda</Link></li>
              <li><Link href="/services#reparacion-menor" className="hover:text-white transition-colors block">Reparación menor</Link></li>
              <li><Link href="/services#apertura-de-vehiculos" className="hover:text-white transition-colors block">Apertura de vehículos</Link></li>
              <li><Link href="/services#transporte-de-vehiculos" className="hover:text-white transition-colors block">Transporte de vehículos</Link></li>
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
                <p className="font-medium">Lunes - Domingo: 24/7</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <svg className="h-5 w-5 mt-0.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h1.17a2 2 0 011.41.59l.78 2.8a2 2 0 001.88.94h6.54a2 2 0 001.88-.94l.78-2.8a2 2 0 011.41-.59H19a2 2 0 012 2v1a2 2 0 01-2 2h-1a2 2 0 00-1.41.59l-.78 2.8a2 2 0 01-1.88.94h-6.54a2 2 0 00-1.88-.94l-.78-2.8a2 2 0 01-1.41-.59H5a2 2 0 01-2-2V5z"/>
              </svg>
              <div>
                <p className="text-sm">Teléfono</p>
                <a href="tel:+5697268822" className="font-medium text-white hover:underline">+56 9 7268 8222 822</a>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <svg className="h-5 w-5 mt-0.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              <div>
                <p className="text-sm">Correo electrónico</p>
                <a href="mailto:info@gruassaufer.com" className="font-medium text-white hover:underline">info@gruassaufer.com</a>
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
                <a href="https://maps.google.com/?q=Gruas+Sanfer" target="_blank" rel="noopener noreferrer" className="font-medium text-white hover:underline">
                  Ver en mapa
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
            © {new Date().getFullYear()} Gruas Sanfer. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;