import Image from 'next/image';
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import { MdAccessTime } from 'react-icons/md';
import { company } from '../lib/company';
import { pagePaths, type Locale } from '../lib/i18n';
import ScrollHint from './ScrollHint';

const es = {
  logoAlt: "Logo Grúas Sánfer",
  badge: "24 horas · 365 días · Sin límite de distancia",
  subtitle: "Grúa y auxilio en carretera en Lleida",
  description: `Salimos desde ${company.address.city} a cualquier punto de Cataluña, España o el extranjero: dinos cuándo y dónde lo necesitas, y allí estaremos.`,
  requestNow: "Pedir grúa ahora",
  seeServices: "Ver servicios",
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    logoAlt: "Logotip de Grúas Sánfer",
    badge: "24 hores · 365 dies · Sense límit de distància",
    subtitle: "Grua i auxili en carretera a Lleida",
    description: `Sortim des de ${company.address.city} cap a qualsevol punt de Catalunya, Espanya o l'estranger: digues-nos quan i on ho necessites, i allà serem.`,
    requestNow: "Demana grua ara",
    seeServices: "Veure serveis",
  },
};

// Sin animación de entrada a propósito: el texto llega ya visible en el HTML, y animarlo al cargar
// el JavaScript lo escondía y lo volvía a enseñar (parpadeo).
export default function Hero({ locale }: { locale: Locale }) {
  const t = texts[locale];

  return (
    <section className="relative min-h-[520px] sm:min-h-[580px] md:min-h-[650px] lg:min-h-[700px] overflow-hidden">
      {/* Vídeo de fondo (1,4 MB, sin audio). La imagen de portada (poster) es su primer fotograma:
          se ve mientras el vídeo carga o si el navegador no lo reproduce solo (p. ej. con el ahorro
          de batería del móvil). El degradado cubre el instante antes de que llegue la imagen. */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-slate-700 to-slate-900">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/media/hero-poster.jpg"
          className="w-full h-full object-cover"
        >
          <source src="/media/hero.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 flex min-h-[520px] sm:min-h-[580px] md:min-h-[650px] lg:min-h-[700px] flex-col items-center justify-center text-center text-white px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto -translate-y-[0.5cm]">
        <div className="mb-4 sm:mb-6">
          <Image src="/images/Logo.png" alt={t.logoAlt} width={100} height={100} className="h-28 w-28 sm:h-36 sm:w-36 md:h-40 md:w-40 brightness-0 invert" />
        </div>

        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-sm font-semibold">
          <MdAccessTime className="h-4 w-4 flex-shrink-0" />
          {t.badge}
        </div>

        {/* La marca se ve igual de grande que antes, pero el h1 también dice qué hacemos y dónde:
            es el texto que Google usa para entender de qué trata la página principal. */}
        <h1 className="font-display font-bold tracking-tight mb-3 sm:mb-4 drop-shadow-lg">
          <span className="block text-3xl sm:text-4xl md:text-5xl">{company.name}</span>{" "}
          <span className="block mt-2 text-xl sm:text-2xl md:text-3xl">{t.subtitle}</span>
        </h1>
        <p className="text-base sm:text-lg mb-6 drop-shadow-sm max-w-2xl">{t.description}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
          <a
            href={company.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400"
          >
            <FaWhatsapp className="h-5 w-5" />
            {t.requestNow}
          </a>
          <Link
            href={pagePaths.services[locale]}
            className="px-6 py-3 border border-white rounded-lg hover:border-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          >
            {t.seeServices}
          </Link>
        </div>
      </div>

      <ScrollHint locale={locale} />
    </section>
  );
}
