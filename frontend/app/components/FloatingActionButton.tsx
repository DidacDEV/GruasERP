'use client';

import Link from 'next/link';

const FloatingActionButton = () => {
  return (
    <Link
      href="tel:697268822"
      className="fixed bottom-4 right-4 z-50 flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors duration-200 transform hover:scale-105"
      aria-label="Llamar ahora"
    >
      {/* Phone icon (simple) */}
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h8.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />
      </svg>
    </Link>
  );
};

export default FloatingActionButton;