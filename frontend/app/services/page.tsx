import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaCalculator } from "react-icons/fa";
import { services } from "../lib/company";

const serviceImages: Record<string, string> = {
  "auxilio-en-carretera": "/placeholder-service-1.jpg",
  "arranque-de-bateria": "/placeholder-service-2.jpg",
  "cambio-de-ruedas": "/placeholder-service-3.jpg",
  "transporte-de-vehiculos": "/placeholder-service-4.jpg",
  "baja-de-vehiculos": "/placeholder-service-5.jpg",
};

export const metadata: Metadata = {
  title: "Nuestros Servicios - Grúas Sánfer",
  description: "Auxilio en carretera, arranque de batería, cambio de ruedas, transporte de vehículos y baja de vehículos. Servicio 24/365 en Linyola (Lleida).",
  keywords: "servicios de grúa, auxilio en carretera, transporte de vehículos, cambio de ruedas, arranque de batería, baja de vehículos",
};

export default function Services() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <div className="py-20 sm:py-24 lg:py-28">
        <div className="content-constrained">
          <h1 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Nuestros Servicios
          </h1>

          <div className="flex flex-wrap justify-center gap-8">
            {services.map((service) => (
              <div
                key={service.slug}
                id={service.slug}
                className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.334rem)] bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col scroll-mt-24"
              >
                <div className="flex-1 p-6 flex flex-col">
                  {/* Image placeholder */}
                  <Image
                    src={serviceImages[service.slug]}
                    alt={`${service.title} - ilustración`}
                    width={800}
                    height={450}
                    className="w-full rounded-t-lg"
                  />

                  <div className="flex-1 flex flex-col">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {service.shortDescription}
                    </p>

                    {/* Cuando lo necesitas */}
                    <div className="mb-3">
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-1">Cuándo lo necesitas</h4>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">{service.whenNeeded}</p>
                    </div>

                    {/* Qué incluye */}
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-1">Qué incluye</h4>
                      <ul className="list-disc list-inside text-gray-500 dark:text-gray-400 text-sm space-y-1">
                        {service.includes.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA */}
                    <div className="mt-auto flex flex-wrap gap-2">
                      <a
                        href={`/contact?servicio=${service.slug}`}
                        className="inline-block bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition-colors"
                      >
                        Solicitar
                      </a>
                      {service.slug === "transporte-de-vehiculos" && (
                        <Link
                          href="/presupuestos"
                          className="inline-flex items-center gap-2 border border-red-600 text-red-600 dark:text-red-400 px-4 py-2 rounded-md text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        >
                          <FaCalculator className="h-4 w-4" /> Calcular presupuesto
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
