'use client';

import { FaWhatsapp } from 'react-icons/fa';
import { company } from '../lib/company';

const FloatingActionButton = () => {
  return (
    <a
      href={company.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-50 flex items-center justify-center w-12 h-12 bg-red-600 text-white rounded-full shadow-lg hover:bg-red-700 transition-colors duration-200 transform hover:scale-105"
      aria-label="Escríbenos por WhatsApp"
    >
      <FaWhatsapp className="h-6 w-6" />
    </a>
  );
};

export default FloatingActionButton;