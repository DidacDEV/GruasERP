'use client';

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from 'next/image';

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        [titleRef.current, descRef.current, btnContainerRef.current].filter(Boolean) as HTMLElement[],
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" }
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

        <h1 ref={titleRef} className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 drop-shadow-lg">
          Grúas Sánfer
        </h1>
        <p ref={descRef} className="text-base sm:text-lg mb-6 drop-shadow-sm max-w-2xl">
          Auxilio en carretera y transporte de vehículos en Linyola (Lleida). 24 horas, 365 días al año: dinos cuándo y dónde lo necesitas, y allí estaremos.
        </p>
        <div ref={btnContainerRef} className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
          <a
            href="/services"
            className="px-6 py-3 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Ver Servicios
          </a>
          <a
            href="/contact"
            className="px-6 py-3 border border-white rounded-lg hover:border-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          >
            Contáctanos
          </a>
        </div>
      </div>
    </section>
  );
}