import type { Metadata } from "next";
import Image from "next/image";
import { FaTruck, FaUser, FaHeart, FaShieldAlt, FaBolt, FaHandsHelping, FaPhone } from "react-icons/fa";
import { Suspense } from "react";
import AboutUsContent from "./AboutUsContent";
import ThreeDModelViewer from "@/app/components/ThreeDModelViewer";

export const metadata: Metadata = {
  title: "Sobre Nosotros - Gruas Sanfer",
  description: "Conoce nuestra historia, nuestra filosofía y el corazón detrás de Gruas Sanfer. Una empresa familiar que cree en la cercanía, no en el tamaño.",
  keywords: "sobre nosotros, empresa de grúas, historia familiar, filosofía empresarial, valores personales, compromiso humano",
};

export default function AboutUs() {
  return (
    <div className="min-h-[calc(100vh-4rem)] relative overflow-hidden">
      {/* Background gradient accents */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-indigo-50/20"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%20viewBox=%220%200%20100%20100%22><path d=%22M0,0 L100,100 L0,100 Z%22 fill=%22%23ef4444%22 opacity=%220.03%22/><path d=%22M30,0 L70,100 L30,100 Z%22 fill=%22%238b5cf6%22 opacity=%220.02%22/><path d=%22M70,0 L30,100 L70,100 Z%22 fill=%22%2310b981%22 opacity=%220.02%22/></svg>') repeat"></div>
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="relative py-24 sm:py-28">
          <div className="content-constrained px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
              {/* Text Content */}
              <div className="hero-text space-y-6">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
                  Somos más que una grúa
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6 max-w-xl">
                  Somos una familia que decidió convertir su pasión por ayudar en su trabajo diario.
                  Desde 2020, hemos estado en las carreteras no solo con ganchos y cables,
                  sino con manos que ayudan y corazones que entienden.
                </p>
                <div className="flex flex-wrap gap-4">
                  <span className="inline-flex items-center px-4 py-2 bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-full text-sm font-medium text-gray-800 dark:text-gray-200 shadow-sm hover:bg-white/80 dark:hover:bg-gray-800/60 transition-all">
                    <FaHeart className="mr-2 h-4 w-4 text-pink-500"/> Corazón familiar
                  </span>
                  <span className="inline-flex items-center px-4 py-2 bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-full text-sm font-medium text-gray-800 dark:text-gray-200 shadow-sm hover:bg-white/80 dark:hover:bg-gray-800/60 transition-all">
                    <FaTruck className="mr-2 h-4 w-4 text-red-600"/> Servicio personal
                  </span>
                  <span className="inline-flex items-center px-4 py-2 bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-full text-sm font-medium text-gray-800 dark:text-gray-200 shadow-sm hover:bg-white/80 dark:hover:bg-gray-800/60 transition-all">
                    <FaShieldAlt className="mr-2 h-4 w-4 text-emerald-500"/> Compromiso real
                  </span>
                </div>
              </div>

              {/* Image Placeholder */}
              <div className="relative hero-image-placeholder group self-center">
                <div className="aspect-w-4 aspect-h-3 w-full rounded-2xl overflow-hidden shadow-2xl ring-1 ring-inset ring-gray-200 dark:ring-gray-700/50">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
                    <div className="text-center text-gray-400 dark:text-gray-500 space-y-3">
                      <div className="w-48 h-48 bg-gray-200 dark:gray-700 rounded-full flex items-center justify-center mb-3">
                        <Image src="/images/Logo.png" alt="Logo Gruas Sanfer" width={150} height={20} />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">Nuestro Logo</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Logo oficial de la empresa</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 flex items-center justify-center">
                    <button className="px-6 py-3 bg-white/90 hover:bg-white/95 text-gray-900 dark:text-white font-medium rounded-lg transition-all flex items-center gap-2">
                      <FaUser className="h-5 w-5 mr-2"/> Ver foto del propietario
                    </button>
                  </div>
                </div>

                {/* Floating decorative elements */}
                <div className="absolute -top-8 -left-8 w-16 h-16 bg-purple-500/10 rounded-full blur-3xl animate-float-slow"></div>
                <div className="absolute bottom-6 right-6 w-12 h-12 bg-red-500/10 rounded-full blur-md animate-float-fast"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story / History */}
        <section className="story-section py-20">
          <div className="content-constrained px-6">
            <div className="story-content space-y-12">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 background-gradient-text">
                    Nuestra Historia
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                  Todo comenzó en un pequeño taller en el corazón de Linyola, donde dos hermanos
                  decidieron que ayudar a los demás no sería solo un trabajo, sino una forma de vida.
                </p>
              </div>

              {/* Timeline */}
              <div className="timeline relative">
                <div className="absolute inset-0 w-1 bg-gradient-to-t from-red-400 via-indigo-500 to-purple-600"></div>

                <div className="timeline-item relative">
                  <div className="absolute -left-4 top-0 w-8 h-8 bg-white rounded-full ring-2 ring-red-500 shadow-lg flex items-center justify-center z-10">
                    <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                  </div>
                  <div className="relative pl-8 pt-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">2020</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Nace Gruas Sanfer con un solo sueño: estar ahí cuando más se nos necesita.
                      Con una grúa prestada y mucha determinación, salimos a nuestras primeras carreteras.
                    </p>
                  </div>
                </div>

                <div className="timeline-item relative">
                  <div className="absolute -left-4 top-0 w-8 h-8 bg-white rounded-full ring-2 ring-red-500 shadow-lg flex items-center justify-center z-10">
                    <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                  </div>
                  <div className="relative pl-8 pt-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">2021</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      La primera grúa propia llega a nuestro taller. No era la más nueva ni la más grande,
                      pero estaba llena de nuestros cuidados y nuestra promesa de servicio honesto.
                    </p>
                  </div>
                </div>

                <div className="timeline-item relative">
                  <div className="absolute -left-4 top-0 w-8 h-8 bg-white rounded-full ring-2 ring-red-500 shadow-lg flex items-center justify-center z-10">
                    <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                  </div>
                  <div className="relative pl-8 pt-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">2022</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Las palabras de agradecimiento de nuestros clientes se convirtieron en nuestro mejor
                      motor. Aprendimos que cada servicio es una historia humana que vale la pena honrar.
                    </p>
                  </div>
                </div>

                <div className="timeline-item relative">
                  <div className="absolute -left-4 top-0 w-8 h-8 bg-white rounded-full ring-2 ring-red-500 shadow-lg flex items-center justify-center z-10">
                    <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                  </div>
                  <div className="relative pl-8 pt-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">2023-2024</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Hoy seguimos creciendo, pero nunca hemos olvidado por qué empezamos:
                      por esa llamada de madrugada, por ese alivio en los ojos de quien ya no está solo.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy & Commitment */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
          <div className="content-constrained px-6">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              {/* Philosophy */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Nuestra Filosofía
                </h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Creemos firmemente que una empresa pequeña no vende tamaño, vende presencia.
                  No vende alcance, vende atención. No vende volumen, vende voluntad genuina de ayudar.
                </p>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mt-2">
                  Cuando llames a Gruas Sanfer, no estarás hablando con un centralita ni con un protocolo.
                  Estarás hablando con alguien que sabe lo que es quedar varado en la carretera a medianoche,
                  y que hará todo lo posible para que esa experiencia sea lo menos traumática posible.
                </p>
              </div>

              {/* Commitment */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Nuestro Compromiso
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 h-8 w-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center mt-0.5">
                      <FaHeart className="h-4 w-4"/>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">Disponibilidad real</h3>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        24/7, 365 días al año. No porque lo diga un horario, sino porque lo sentimos.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 h-8 w-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center mt-0.5">
                      <FaShieldAlt className="h-4 w-4"/>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">Trato personal</h3>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        Conocemos tus名前, tu vehículo, tus rutas habituales. Porque para nosotros,
                        cada cliente es una persona, no un número de ticket.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 h-8 w-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center mt-0.5">
                      <FaBolt className="h-4 w-4"/>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">Respuesta humana</h3>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        Nunca dejamos una llamada sin respuesta. Incluso si estamos ocupados,
                        te devolvemos la llamada antes de que termine el próximo viaje.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Photos Section */}
        <section className="photos-section py-20">
          <div className="content-constrained px-6">
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-6">
                Nuestro Equipo
              </h2>

              <div className="photo-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {/* Truck Photo Placeholder */}
                <div className="relative group">
                  <div className="aspect-w-4 aspect-h-3 w-full rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <Image
                      src="/placeholder-truck.jpg"
                      alt="Nuestro camión de grúa"
                      width={400}
                      height={300}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <div className="p-4">
                        <h3 className="text-white font-semibold mb-1">Nuestro Camión</h3>
                        <p className="text-sm text-white/90">Donde todo comenzó</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Owner Photo Placeholder */}
                <div className="relative group">
                  <div className="aspect-w-4 aspect-h-3 w-full rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <Image
                      src="/placeholder-owner.jpg"
                      alt="Nuestro fundador"
                      width={400}
                      height={300}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <div className="p-4">
                        <h3 className="text-white font-semibold mb-1">Fundador</h3>
                        <p className="text-sm text-white/90">Corazón y manos del servicio</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Team Photo Placeholder */}
                <div className="relative group">
                  <div className="aspect-w-4 aspect-h-3 w-full rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <Image
                      src="/placeholder-team.jpg"
                      alt="Nuestro equipo"
                      width={400}
                      height={300}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <div className="p-4">
                        <h3 className="text-white font-semibold mb-1">Nuestro Equipo</h3>
                        <p className="text-sm text-white/90">Juntos en cada desafío</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Workshop Photo Placeholder */}
                <div className="relative group">
                  <div className="aspect-w-4 aspect-h-3 w-full rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <Image
                      src="/placeholder-workshop.jpg"
                      alt="Nuestro taller"
                      width={400}
                      height={300}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <div className="p-4">
                        <h3 className="text-white font-semibold mb-1">Nuestro Taller</h3>
                        <p className="text-sm text-white/90">Donde cuidamos nuestras herramientas</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Community Photo Placeholder */}
                <div className="relative group">
                  <div className="aspect-w-4 aspect-h-3 w-full rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <Image
                      src="/placeholder-community.jpg"
                      alt="En la comunidad"
                      width={400}
                      height={300}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <div className="p-4">
                        <h3 className="text-white font-semibold mb-1">En Nuestra Comunidad</h3>
                        <p className="text-sm text-white/90">Donde nacimos y donde servimos</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Road Photo Placeholder */}
                <div className="relative group">
                  <div className="aspect-w-4 aspect-h-3 w-full rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <Image
                      src="/placeholder-road.jpg"
                      alt="En la carretera"
                      width={400}
                      height={300}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <div className="p-4">
                        <h3 className="text-white font-semibold mb-1">En la Carretera</h3>
                        <p className="text-sm text-white/90">Donde sucede nuestro trabajo</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3D Model Viewer Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
          <div className="content-constrained px-6">
            <div className="space-y-6">
              {/* Lazy load the 3D model viewer - it will only load when it enters the viewport */}
              <div className="relative">
                <ThreeDModelViewer
                  modelPath="/models/grua.glb"
                  className="min-h-[500px]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="values-section py-20">
          <div className="content-constrained px-6">
            <div className="values-content space-y-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-6">
                Lo que nos mueve
              </h2>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* Confianza */}
                <div className="value-card bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300 group">
                  <div className="p-6">
                    <div className="w-14 h-14 mb-4 flex items-center justify-center bg-red-50 dark:bg-red-900/20 rounded-full">
                      <FaShieldAlt className="h-6 w-6 text-red-600 dark:text-red-400"/>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      Confianza
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      Construimos cada relación sobre la base de la transparencia absoluta.
                      Lo que prometemos, lo cumplimos. Lo que decimos, lo hacemos.
                    </p>
                  </div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-red-500/90 flex items-center justify-center">
                    <p className="text-white text-center px-4">
                      Sin sorpresas, sin letras pequeñas, solo palabra empeñada.
                    </p>
                  </div>
                </div>

                {/* Profesionalismo */}
                <div className="value-card bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300 group">
                  <div className="p-6">
                    <div className="w-14 h-14 mb-4 flex items-center justify-center bg-red-50 dark:bg-red-900/20 rounded-full">
                      <FaUser className="h-6 w-6 text-red-600 dark:text-red-400"/>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      Profesionalismo
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      Cada intervención es una oportunidad para demostrar que el trabajo bien hecho
                      no necesita gritos, solo resultados que hablan por sí mismos.
                    </p>
                  </div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-red-500/90 flex items-center justify-center">
                    <p className="text-white text-center px-4">
                      Preparación, respeto y excelencia en cada detalle.
                    </p>
                  </div>
                </div>

                {/* Cercanía */}
                <div className="value-card bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300 group">
                  <div className="p-6">
                    <div className="w-14 h-14 mb-4 flex items-center justify-center bg-red-50 dark:bg-red-900/20 rounded-full">
                      <FaHandsHelping className="h-6 w-6 text-red-600 dark:text-red-400"/>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      Cercanía
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      No estamos aquí para completar un servicio, estamos aquí para estar contigo
                      en el momento en que más nos necesitas. Esa proximidad es nuestro verdadero valor.
                    </p>
                  </div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-red-500/90 flex items-center justify-center">
                    <p className="text-white text-center px-4">
                      Porque una empresa pequeña no mide su éxito en kilómetros, sino en momentos compartidos.
                    </p>
                  </div>
                </div>

                {/* Justicia */}
                <div className="value-card bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300 group">
                  <div className="p-6">
                    <div className="w-14 h-14 mb-4 flex items-center justify-center bg-red-50 dark:bg-red-900/20 rounded-full">
                      <FaHeart className="h-6 w-6 text-red-600 dark:text-red-400"/>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      Justicia
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      Tratamos a cada vehículo como si fuera el nuestro, y a cada persona como si fuera familia.
                      Porque en la carretera, todos merecen el mismo respeto y cuidado.
                    </p>
                  </div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-red-500/90 flex items-center justify-center">
                    <p className="text-white text-center px-4">
                      Sin distinciones, sin preferencias, solo ayuda genuina cuando se necesita.
                    </p>
                  </div>
                </div>

                {/* Pasión */}
                <div className="value-card bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300 group">
                  <div className="p-6">
                    <div className="w-14 h-14 mb-4 flex items-center justify-center bg-red-50 dark:bg-red-900/20 rounded-full">
                      <FaBolt className="h-6 w-6 text-red-600 dark:text-red-400"/>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      Pasión
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      Este no es simplemente un trabajo para nosotros. Es la forma en que elegimos
                      contribuir a nuestro mundo, una ayuda a la vez.
                    </p>
                  </div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-red-500/90 flex items-center justify-center">
                    <p className="text-white text-center px-4">
                      Lo hacemos no porque tengamos que hacerlo, sino porque queremos hacerlo bien.
                    </p>
                  </div>
                </div>

                {/* Legado */}
                <div className="value-card bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300 group">
                  <div className="p-6">
                    <div className="w-14 h-14 mb-4 flex items-center justify-center bg-red-50 dark:bg-red-900/20 rounded-full">
                      <FaTruck className="h-6 w-6 text-red-600 dark:text-red-400"/>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      Legado
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      Queremos que nuestro nombre se asocie no con la mayor flota, sino con la mejor
                      experiencia humana en los momentos difíciles de la carretera.
                    </p>
                  </div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-red-500/90 flex items-center justify-center">
                    <p className="text-white text-center px-4">
                      Dejamos huellas de ayuda, no de neumáticos sobre explotaciones.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action / Closing */}
        <section className="py-20 text-center">
          <div className="content-constrained px-6">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Estamos aquí para ti
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-xl mx-auto leading-relaxed">
              Cuando necesites una mano amiga en la carretera, recuerda que detrás de cada llamada
              hay alguien que entenderá exactamente lo que estás sintiendo. No dudes en llamarnos,
              estaremos encantados de servirte.
            </p>
            <div className="flex flex-col sm:flex-row sm:justify-center gap-4">
              <a
                href="/contact"
                className="flex-1 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2 sm:px-8"
              >
                <FaTruck className="h-5 w-5 mr-2"/> Contáctanos Ahora
              </a>
              <a
                href="tel:697268822"
                className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2 sm:px-8"
              >
                <FaPhone className="h-5 w-5 mr-2"/> Llamamos Ya: 697 268 822
              </a>
            </div>
          </div>
        </section>

        {/* Animation Wrapper */}
        <Suspense fallback={<div className="py-8">Cargando animaciones...</div>}>
          <AboutUsContent />
        </Suspense>
      </div>
    </div>
  );
}