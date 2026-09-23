'use client';

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from 'next/image';
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import { MdAccessTime } from 'react-icons/md';
import { company } from '../lib/company';
import ScrollHint from './ScrollHint';

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        [badgeRef.current, titleRef.current, descRef.current, btnContainerRef.current].filter(Boolean) as HTMLElement[],
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power3.out" }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="relative min-h-[520px] sm:min-h-[580px] md:min-h-[650px] lg:min-h-[700px] overflow-hidden" ref={ref}>
      {/* Video Background. El degradado de fondo evita un parpadeo negro mientras el vídeo
          carga o si el navegador bloquea el autoplay. */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-slate-700 to-slate-900">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        >
          <source src="/media/0711.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 flex min-h-[520px] sm:min-h-[580px] md:min-h-[650px] lg:min-h-[700px] flex-col items-center justify-center text-center text-white px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto -translate-y-[0.5cm]">
        <div className="mb-4 sm:mb-6">
          <Image src="/images/Logo.png" alt="Logo Grúas Sánfer" width={100} height={100} className="h-28 w-28 sm:h-36 sm:w-36 md:h-40 md:w-40 brightness-0 invert" />
        </div>

        <div
          ref={badgeRef}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-sm font-semibold"
        >
          <MdAccessTime className="h-4 w-4 flex-shrink-0" />
          24 horas &middot; 365 días &middot; Sin límite de distancia
        </div>

        {/* La marca se ve igual de grande que antes, pero el h1 también dice qué hacemos y dónde:
            es el texto que Google usa para entender de qué trata la página principal. */}
        <h1 ref={titleRef} className="font-display font-bold tracking-tight mb-3 sm:mb-4 drop-shadow-lg">
          <span className="block text-3xl sm:text-4xl md:text-5xl">{company.name}</span>{" "}
          <span className="block mt-2 text-xl sm:text-2xl md:text-3xl">Grúa y auxilio en carretera en Lleida</span>
        </h1>
        <p ref={descRef} className="text-base sm:text-lg mb-6 drop-shadow-sm max-w-2xl">
          Salimos desde {company.address.city} a cualquier punto de Cataluña, España o el extranjero: dinos cuándo y dónde lo necesitas, y allí estaremos.
        </p>
        <div ref={btnContainerRef} className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
          <a
            href={company.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400"
          >
            <FaWhatsapp className="h-5 w-5" />
            Pedir grúa ahora
          </a>
          <Link
            href="/servicios"
            className="px-6 py-3 border border-white rounded-lg hover:border-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          >
            Ver servicios
          </Link>
        </div>
      </div>

      <ScrollHint />
    </section>
  );
}