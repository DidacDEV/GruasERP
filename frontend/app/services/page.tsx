import type { Metadata } from "next";
import Image from "next/image";

const services = [
  {
    id: 1,
    title: "Asistencia en carretera",
    imageSrc: "/placeholder-service-1.jpg", // placeholder
    explanation: "Servicio rápido de auxilio para vehículos que presentan problemas menores en la vía pública.",
    whenNeeded: "Cuando tu vehículo tiene una falla leve que no requiere traslado, como pinchazo, batería descargada o falta de combustible.",
    includes: [
      "Cambio de neumáticos",
      "Arranque de batería",
      "Suministro de combustible",
      "Revisión básica de sistemas"
    ],
    ctaText: "Solicitar asistencia",
    ctaHref: "/contact",
    issueValue: "asistencia"
  },
  {
    id: 2,
    title: "Transporte de vehículos",
    imageSrc: "/placeholder-service-2.jpg",
    explanation: "Traslado seguro de tu vehículo de un punto a otro dentro de nuestra zona de cobertura.",
    whenNeeded: "Cuando necesitas mover tu vehículo porque no puede circular por cuenta propia o por razones de seguridad.",
    includes: [
      "Grúa plataforma o tow truck",
      "Chofer especializado",
      "Seguro de carga durante el traslado",
      "Seguimiento en tiempo real"
    ],
    ctaText: "Solicitar transporte",
    ctaHref: "/contact",
    issueValue: "transporte"
  },
  {
    id: 3,
    title: "Arranque de batería",
    imageSrc: "/placeholder-service-3.jpg",
    explanation: "Servicio de energía externa para poner en marcha vehículos con batería descargada.",
    whenNeeded: "Cuando giras la llave y el motor no responde debido a una batería sin carga.",
    includes: [
      "Cables de arranque profesionales",
      "Batería de respaldo de alta capacidad",
      "Verificación del sistema de carga",
      "Recomendaciones para mantenimiento de batería"
    ],
    ctaText: "Solicitar arranque",
    ctaHref: "/contact",
    issueValue: "arranque"
  },
  {
    id: 4,
    title: "Cambio de rueda",
    imageSrc: "/placeholder-service-4.jpg",
    explanation: "Reemplazo rápido y seguro de un neumático dañado por la llanta de repuesto o una nueva.",
    whenNeeded: "Cuando sufres un pinchazo o daño en la rueda que impide continuar la marcha.",
    includes: [
      "Herramientas adecuadas para tu vehículo",
      "Llanta de repuesto (si la tienes)",
      "Neumático nuevo (opcional, con costo adicional)",
      "Equilibrado básico al reinstalar"
    ],
    ctaText: "Solicitar cambio de rueda",
    ctaHref: "/contact",
    issueValue: "cambio"
  },
  {
    id: 5,
    title: "Apertura de vehículos",
    imageSrc: "/placeholder-service-5.jpg",
    explanation: "Servicio de apertura de puertas cuando las llaves quedan dentro del vehículo o se pierden.",
    whenNeeded: "Cuando olvidas las llaves dentro del auto, se rompen o no funciona el control remoto.",
    includes: [
      "Herramientas no destructivas para abrir puertas",
      "Técnicos certificados en sistemas de cierre",
      "Revisión del sistema de cierre tras la apertura",
      "Duplicado de llaves (servicio opcional)"
    ],
    ctaText: "Solicitar apertura",
    ctaHref: "/contact",
    issueValue: "apertura"
  },
  {
    id: 6,
    title: "Transporte especial",
    imageSrc: "/placeholder-service-6.jpg",
    explanation: "Traslado de vehículos con requerimientos especiales como autos clásicos, motocicletas o maquinaria ligera.",
    whenNeeded: "Cuando tu vehículo necesita cuidados adicionales durante el traslado debido a su valor, tamaño o fragilidad.",
    includes: [
      "Plataforma con sujeciones especiales",
      "Acabado protegido para evitar rayaduras",
      "Personal entrenado en manejo de vehículos especiales",
      "Cobertura de seguro adicional"
    ],
    ctaText: "Solicitar transporte especial",
    ctaHref: "/contact",
    issueValue: "especial"
  }
];

export const metadata: Metadata = {
  title: "Nuestros Servicios - Gruas Sanfer",
  description: "Descubre nuestros servicios de grúa y asistencia en carretera: asistencia vehicular, servicios de grúa, traslado de vehículos, rescate y más.",
  keywords: "servicios de grúa, asistencia en carretera, traslado de vehículos, rescate vehicular, asistencia en accidentes, servicio de emergencia 24/7",
};

export default function Services() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <div className="px-6 py-20 sm:py-24 lg:py-28">
        <div className="content-constrained">
          <h1 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Nuestros Servicios
          </h1>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full">
                <div className="flex-1 p-6 flex flex-col">
                  {/* Image placeholder */}
                  <Image
                    src={service.imageSrc}
                    alt={`${service.title} - ilustración`}
                    width={800}
                    height={450}
                    className="w-full rounded-t-lg"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {service.explanation}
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
                    <a
                      href={`/contact?servicio=${service.issueValue}`}
                      className="mt-auto inline-block bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition-colors"
                    >
                      {service.ctaText}
                    </a>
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