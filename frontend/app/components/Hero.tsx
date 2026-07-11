'use client';

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!ref.current) return;
      const title = ref.current?.querySelector('h1') as HTMLElement | null;
      const desc = ref.current?.querySelector('p') as HTMLElement | null;
      const btnContainer = ref.current?.querySelector('div.flex.flex-wrap.gap-4.justify-center') as HTMLElement | null;

      gsap.fromTo(
        [title, desc, btnContainer].filter(Boolean) as HTMLElement[],
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="relative h-[400px] md:h-[500px] overflow-hidden" ref={ref}>
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/media/0711.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/35"></div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-6">
        <div className="mb-6">
          <div className="h-14 w-14 bg-white bg-opacity-20 rounded-lg flex items-center justify-center backdrop-blur-sm">
            <span className="text-gray-900 dark:text-white text-lg font-semibold">GS</span>
          </div>
        </div>

        <h1 className="text-4xl font-bold mb-4 drop-shadow-lg">
          Gruas Sanfer
        </h1>
        <p className="text-lg mb-6 drop-shadow-sm max-w-2xl">
          Servicio confiable de grúas y asistencia en carretera para emergencias vehiculares en su localidad.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="/services"
            className="flex-1 md:flex-none px-6 py-3 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Ver Servicios
          </a>
          <a
            href="/contact"
            className="flex-1 md:flex-none px-6 py-3 border border-white rounded-lg rounded-lg hover:border-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          >
            Contáctanos
          </a>
        </div>
      </div>
    </section>
  );
}