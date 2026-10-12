// Datos reales de la empresa, centralizados para no duplicarlos en cada componente.
// Fuente: docs/company_information.md (rellenado por el propietario).
// Lo que se escribe distinto en castellano y en catalán va por idioma: companyTexts, townGroups y
// los servicios (services y servicesCa, que se piden con getServices()).

import type { Locale } from "./i18n";

export const company = {
  name: "Grúas Sánfer",
  slogan: "24/365, don't stop.",
  founder: "Jorge Sánchez Campo",
  phoneDisplay: "682 41 53 69",
  phoneHref: "tel:+34682415369",
  whatsappHref: "https://wa.me/34682415369",
  email: "gruassanfer@gmail.com",
  address: {
    street: "C/ Clot de la Llacuna 1/8",
    postalCode: "25240",
    city: "Linyola",
    province: "Lleida",
  },
  // La sede en el mapa: el punto de la calle C/ Clot de la Llacuna en OpenStreetMap (Photon,
  // 2026-10-09). De aquí sale y aquí vuelve la grúa en cada presupuesto de transporte, y el
  // buscador de direcciones prioriza los resultados cercanos a este punto (lib/photon.ts).
  baseLocation: { lat: 41.7086914, lon: 0.8955387 },
  hoursShort: "24/365",
  legal: {
    fiscalName: "Jorge Sánchez Campo",
    taxId: "43541586X",
  },
  // Dominio de la web (en funcionamiento desde el 2026-09-25). Las URLs canónicas, el sitemap, el
  // robots.txt, las vistas previas al compartir y los datos estructurados salen de aquí.
  domain: "https://gruassanfer.es",
  // Ficha de Google (Perfil de Empresa), en marcha el 2026-10-03. Va en los datos estructurados
  // (sameAs) para que Google sepa que la web y la ficha son el mismo negocio. Es el enlace fijo de
  // la ficha en Google Maps (su "cid"); el enlace de compartir (share.google) lleva a la misma.
  googleProfileUrl: "https://www.google.com/maps?cid=14496475578602975714",
  // Enlace que abre directamente "Escribir una reseña" en la ficha de Google (ficha → "Pedir
  // reseñas"). Lo usan el botón de la portada y el de "Pedir reseña por WhatsApp" de /admin. Las
  // reseñas de Google son las que cuentan para salir en Google Maps.
  reviewUrl: "https://g.page/r/CeJxwa270y3JEBM/review",
} as const;

// Datos de la empresa que se escriben distinto en cada idioma.
export const companyTexts: Record<
  Locale,
  { hoursLong: string; coverageAreas: string[]; coverageNote: string; paymentMethods: string[]; country: string }
> = {
  es: {
    hoursLong: "24 horas, 365 días al año",
    coverageAreas: ["Cataluña", "Toda España", "Internacional"],
    coverageNote: "Sin límite de distancia",
    paymentMethods: ["Efectivo", "Bizum", "Transferencia instantánea", "Seguro"],
    country: "España",
  },
  ca: {
    hoursLong: "24 hores, 365 dies l'any",
    coverageAreas: ["Catalunya", "Tot Espanya", "Internacional"],
    coverageNote: "Sense límit de distància",
    paymentMethods: ["Efectiu", "Bizum", "Transferència instantània", "Assegurança"],
    country: "Espanya",
  },
};

// Tarifas de la calculadora de presupuestos (confirmadas el 2026-10-09). La grúa sale de la sede,
// va a la recogida, lleva el vehículo a la entrega y vuelve a la sede: los kilómetros sin cargar y
// los kilómetros con el vehículo cargado tienen precios distintos.
// La web no enseña estas tarifas (petición de Jorge, 2026-10-12): solo las usa /api/route-distance,
// en el servidor. Si se importan en un componente de cliente, llegarían al navegador.
export const pricing = {
  emptyPricePerKm: 0.7, // €/km sin cargar: de la sede a la recogida y de la entrega a la sede
  loadedPricePerKm: 0.8, // €/km con el vehículo cargado: de la recogida a la entrega
} as const;

// Kilómetros de cada tramo de un transporte, con un decimal (los calcula /api/route-distance).
export type TransportLegs = {
  toPickupKm: number; // de la sede a la recogida, sin cargar
  loadedKm: number; // de la recogida a la entrega, con el vehículo cargado
  returnKm: number; // de la entrega a la sede, sin cargar
};

export function transportPrice({ toPickupKm, loadedKm, returnKm }: TransportLegs): number {
  const euros = (toPickupKm + returnKm) * pricing.emptyPricePerKm + loadedKm * pricing.loadedPricePerKm;
  return Math.round(euros * 100) / 100;
}

export type Faq = {
  question: string;
  answer: string;
};

export type TownGroup = {
  comarca: string;
  towns: string[];
};

// Poblaciones que se nombran en la portada (CoverageArea.tsx), agrupadas por comarca. Jorge trabaja
// en cualquier sitio y dejó elegir la lista (2026-09-25): las capitales de comarca de Lleida y sus
// pueblos más grandes, más los cercanos de Aragón. No conviene alargarla mucho: Google trata las
// listas largas de pueblos como relleno de palabras clave (spam) y puede bajar la página.
// Los nombres de Lleida son los oficiales, iguales en los dos idiomas; los de Aragón, no.
const lleidaTownGroups: TownGroup[] = [
  {
    comarca: "Pla d'Urgell",
    towns: ["Linyola", "Mollerussa", "Bellvís", "Golmés", "Bell-lloc d'Urgell", "Torregrossa", "el Palau d'Anglesola", "Ivars d'Urgell", "Vila-sana", "Miralcamp"],
  },
  {
    comarca: "Segrià",
    towns: ["Lleida", "Alcarràs", "Almacelles", "Alpicat", "Torrefarrera", "Rosselló", "Alguaire", "Almenar", "Aitona", "Seròs"],
  },
  { comarca: "Noguera", towns: ["Balaguer", "Artesa de Segre", "Ponts", "Térmens", "Albesa", "Bellcaire d'Urgell", "Vallfogona de Balaguer"] },
  { comarca: "Urgell", towns: ["Tàrrega", "Bellpuig", "Agramunt", "Verdú", "Castellserà", "Anglesola"] },
  { comarca: "Garrigues", towns: ["Les Borges Blanques", "Juneda", "Arbeca", "Castelldans"] },
  { comarca: "Segarra", towns: ["Cervera", "Guissona", "Torà"] },
  { comarca: "Solsonès", towns: ["Solsona"] },
  { comarca: "Alt Urgell", towns: ["La Seu d'Urgell", "Oliana"] },
  { comarca: "Pallars Jussà", towns: ["Tremp", "La Pobla de Segur"] },
  { comarca: "Pallars Sobirà", towns: ["Sort", "Esterri d'Àneu"] },
  { comarca: "Alta Ribagorça", towns: ["El Pont de Suert"] },
  { comarca: "Val d'Aran", towns: ["Vielha"] },
  { comarca: "Cerdanya", towns: ["Puigcerdà", "Bellver de Cerdanya"] },
];

export const townGroups: Record<Locale, TownGroup[]> = {
  es: [
    ...lleidaTownGroups,
    { comarca: "Aragón", towns: ["Fraga", "Binéfar", "Monzón", "Tamarite de Litera", "Mequinenza", "Altorricón"] },
  ],
  ca: [
    ...lleidaTownGroups,
    { comarca: "Aragó", towns: ["Fraga", "Binèfar", "Montsó", "Tamarit de Llitera", "Mequinensa", "Altorricó"] },
  ],
};

// Identificador de cada servicio: el mismo en los dos idiomas y el mismo que guarda el backend
// (service_type en backend/app/schemas.py). No cambia aunque cambie la URL.
export type ServiceId =
  | "auxilio-en-carretera"
  | "arranque-de-bateria"
  | "cambio-de-ruedas"
  | "transporte-de-vehiculos"
  | "baja-de-vehiculos";

export type ServiceInfo = {
  id: ServiceId;
  slug: string; // parte de la URL, en el idioma de la página (en castellano coincide con el id)
  title: string;
  shortDescription: string;
  whenNeeded: string;
  includes: string[];
  image: string;
  // Contenido de la página propia del servicio (/servicios/[slug]). Todo sale de
  // docs/company_information.md: si cambia algo del servicio, hay que cambiarlo también aquí.
  seoTitle: string; // <title> sin la marca: el layout añade " | Grúas Sánfer"
  seoDescription: string; // descripción para Google, 120-160 caracteres
  heading: string; // h1 de la página
  intro: string[]; // párrafos de presentación
  faqs: Faq[];
};

// Los 5 servicios reales ofrecidos actualmente (docs/company_information.md).
export const services: ServiceInfo[] = [
  {
    id: "auxilio-en-carretera",
    slug: "auxilio-en-carretera",
    title: "Auxilio en carretera",
    shortDescription: "Ayuda inmediata para vehículos averiados en la vía.",
    whenNeeded: "Cuando tu vehículo sufre una avería y no puede continuar la marcha por sus propios medios.",
    includes: [
      "Desplazamiento hasta tu ubicación",
      "Diagnóstico básico de la avería",
      "Solución en el lugar cuando es posible",
    ],
    image: "/images/asistenciaencarretera.jpg",
    seoTitle: "Auxilio en carretera 24 horas en Lleida",
    seoDescription:
      "¿Avería en carretera? Vamos a donde estés las 24 horas, los 365 días del año, desde Linyola a toda la provincia de Lleida, Cataluña y el resto de España.",
    heading: "Auxilio en carretera 24 horas en Lleida",
    intro: [
      "Si tu vehículo se ha averiado y no puede seguir la marcha, escríbenos por WhatsApp con tu ubicación y vamos a donde estés, a cualquier hora del día o de la noche, festivos incluidos.",
      "Si la avería se puede resolver en el sitio, lo hacemos allí mismo. Si no, cargamos tu vehículo en la grúa y lo llevamos al taller o al lugar que nos indiques, sin límite de distancia.",
    ],
    faqs: [
      {
        question: "¿A qué horas podéis venir?",
        answer: "A cualquier hora: el servicio está disponible las 24 horas del día, los 365 días del año, festivos incluidos.",
      },
      {
        question: "¿Qué pasa si la avería no se puede arreglar en el momento?",
        answer: "Cargamos tu vehículo en la grúa y lo trasladamos al taller o al destino que prefieras.",
      },
      {
        question: "¿Cuál es la forma más rápida de avisaros?",
        answer: `Por WhatsApp, al ${company.phoneDisplay}: mándanos tu ubicación y cuéntanos brevemente qué le pasa al vehículo.`,
      },
    ],
  },
  {
    id: "arranque-de-bateria",
    slug: "arranque-de-bateria",
    title: "Arranque por batería descargada",
    shortDescription: "Ponemos en marcha tu vehículo cuando la batería se ha quedado sin carga.",
    whenNeeded: "Cuando giras la llave y el vehículo no arranca por falta de batería.",
    includes: [
      "Cables de arranque profesionales",
      "Comprobación del estado de la batería",
      "Puesta en marcha en el propio lugar",
    ],
    image: "/images/arranquebateria.jpg",
    seoTitle: "Arranque de batería 24 horas en Lleida",
    seoDescription:
      "¿Tu vehículo no arranca por la batería? Vamos a donde esté y lo ponemos en marcha con cables profesionales. Servicio 24 horas desde Linyola (Lleida).",
    heading: "Arranque por batería descargada en Lleida",
    intro: [
      "Giras la llave y el vehículo no responde: la batería descargada es una de las averías más habituales, sobre todo con el frío o después de varios días sin usar el coche.",
      "Vamos a donde lo tengas, comprobamos el estado de la batería y lo ponemos en marcha allí mismo con cables de arranque profesionales. Si aun así no arranca, podemos llevarlo con la grúa al taller que elijas.",
    ],
    faqs: [
      {
        question: "¿Tengo que llevar el vehículo a algún sitio?",
        answer: "No. Vamos nosotros a donde esté: en la calle, en el trabajo o en plena carretera.",
      },
      {
        question: "¿Y si después de arrancarlo sigue fallando?",
        answer: "Si no arranca o la batería no aguanta, podemos trasladarlo con la grúa al taller que prefieras.",
      },
      {
        question: "¿Atendéis de noche y en festivos?",
        answer: "Sí, las 24 horas del día, los 365 días del año.",
      },
    ],
  },
  {
    id: "cambio-de-ruedas",
    slug: "cambio-de-ruedas",
    title: "Cambio de ruedas",
    shortDescription: "Sustitución de ruedas directamente en carretera.",
    whenNeeded: "Cuando sufres un pinchazo o una rueda dañada que impide seguir circulando.",
    includes: [
      "Sustitución de la rueda dañada",
      "Herramientas adecuadas para tu vehículo",
      "Revisión rápida antes de continuar viaje",
    ],
    image: "/images/cambirodes.jpg",
    seoTitle: "Cambio de ruedas en carretera en Lleida",
    seoDescription:
      "¿Pinchazo o rueda dañada? Te cambiamos la rueda en el sitio para que puedas seguir tu viaje. Asistencia en carretera 24 horas desde Linyola (Lleida).",
    heading: "Cambio de ruedas en carretera en Lleida",
    intro: [
      "Un pinchazo o una rueda dañada pueden dejarte parado en el peor momento. Acudimos a tu ubicación y sustituimos la rueda allí mismo, con las herramientas adecuadas para tu vehículo.",
      "Antes de que sigas el viaje hacemos una revisión rápida. Y si la rueda no se puede cambiar en el sitio, trasladamos tu vehículo con la grúa al taller que elijas.",
    ],
    faqs: [
      {
        question: "¿Cambiáis la rueda en plena carretera?",
        answer: "Sí: acudimos a donde estés y la cambiamos en el propio lugar siempre que se pueda hacer con seguridad.",
      },
      {
        question: "¿Qué pasa si no se puede cambiar allí?",
        answer: "Cargamos el vehículo en la grúa y lo llevamos al taller o al destino que nos digas.",
      },
      {
        question: "¿Cuándo estáis disponibles?",
        answer: "Las 24 horas del día, los 365 días del año.",
      },
    ],
  },
  {
    id: "transporte-de-vehiculos",
    slug: "transporte-de-vehiculos",
    title: "Transporte de vehículos",
    shortDescription: "Trasladamos tu vehículo desde donde se encuentra hasta el destino que necesites.",
    whenNeeded: "Cuando tu vehículo no puede o no debe circular y necesita ser trasladado a otro lugar.",
    includes: [
      "Carga, transporte y descarga",
      "Automóviles, 4x4, motos, quads, furgonetas, furgones y maquinaria",
      "Hasta 3 vehículos simultáneos (2 en plataforma + 1 en cuchara)",
      "Hasta 7 metros de longitud y 3.500 kg en orden de marcha",
      "Cabina pet friendly, con espacio para hasta 2 acompañantes además del conductor",
    ],
    image: "/images/transportedevehiculos.jpg",
    seoTitle: "Transporte de vehículos en grúa desde Lleida",
    seoDescription:
      "Trasladamos coches, 4x4, motos, furgonetas y maquinaria a cualquier punto de España o del extranjero. Hasta 3 vehículos a la vez. Calcula tu presupuesto.",
    heading: "Transporte de vehículos en grúa desde Lleida",
    intro: [
      "Llevamos tu vehículo desde donde está hasta el destino que necesites y nos encargamos de todo: la carga, el transporte y la descarga.",
      "Nuestra grúa tiene plataforma de dos pisos y cuchara de remolque, así que puede llevar hasta 3 vehículos a la vez: dos sobre la plataforma y un tercero en la cuchara. Admitimos automóviles, 4x4, motocicletas, quads, furgonetas, furgones y maquinaria de hasta 7 metros de longitud y 3.500 kg en orden de marcha.",
      "No hay límite de distancia: trabajamos en Cataluña, en toda España y fuera de ella. Y si quieres acompañar a tu vehículo, en la cabina caben hasta 2 acompañantes además del conductor, también con mascota.",
    ],
    faqs: [
      {
        question: "¿Cuánto cuesta transportar un vehículo?",
        answer:
          "Depende de los kilómetros que recorre la grúa, que sale de Linyola y vuelve allí al terminar. En la página de presupuestos puedes calcular al momento un precio orientativo; el importe final siempre lo confirmamos contigo antes de empezar.",
      },
      {
        question: "¿Podéis llevar varios vehículos a la vez?",
        answer: "Sí, hasta 3: dos en la plataforma de dos pisos y uno más en la cuchara de remolque.",
      },
      {
        question: "¿Qué tamaño y peso máximos admitís?",
        answer: "Vehículos de hasta 7 metros de longitud y 3.500 kg en orden de marcha.",
      },
      {
        question: "¿Puedo viajar con mi vehículo?",
        answer: "Sí. En la cabina caben hasta 2 acompañantes además del conductor, y es apta para mascotas.",
      },
      {
        question: "¿Hacéis traslados fuera de España?",
        answer: "Sí. Trabajamos sin límite de distancia: Cataluña, toda España e internacional.",
      },
    ],
  },
  {
    id: "baja-de-vehiculos",
    slug: "baja-de-vehiculos",
    title: "Baja de vehículos",
    shortDescription: "Tramitamos la baja de tu vehículo y su traslado al punto autorizado.",
    whenNeeded: "Cuando necesitas dar de baja un vehículo y trasladarlo a un centro de reciclaje o destrucción.",
    includes: [
      "Tramitación de la baja del vehículo",
      "Traslado al punto autorizado de reciclaje o destrucción",
      "Gestión completa del proceso",
    ],
    image: "/images/bajadel-vehiculo.jpg",
    seoTitle: "Baja de vehículos y traslado al desguace",
    seoDescription:
      "Tramitamos la baja de tu vehículo y lo llevamos en grúa a un centro autorizado de reciclaje o destrucción, aunque no pueda circular. Desde Linyola (Lleida).",
    heading: "Baja de vehículos en Lleida",
    intro: [
      "Si tu vehículo ha llegado al final de su vida útil, nos encargamos de todo: tramitamos su baja y lo trasladamos con nuestra grúa hasta un punto autorizado de reciclaje o destrucción.",
      "Te ahorras gestiones y desplazamientos: recogemos el vehículo donde esté, aunque ya no pueda circular.",
    ],
    faqs: [
      {
        question: "¿Qué incluye el servicio?",
        answer:
          "La tramitación de la baja del vehículo y su traslado al punto autorizado de reciclaje o destrucción: nos ocupamos de todo el proceso.",
      },
      {
        question: "¿Tengo que llevar yo el vehículo?",
        answer: "No. Lo recogemos con la grúa donde esté, aunque no pueda circular.",
      },
      {
        question: "¿Qué documentación necesito?",
        answer: "Escríbenos por WhatsApp y te indicamos qué hace falta en tu caso.",
      },
    ],
  },
];

// Los mismos 5 servicios en catalán, en el mismo orden y con el mismo id. Si cambia algo de un
// servicio en castellano, hay que cambiarlo también aquí.
export const servicesCa: ServiceInfo[] = [
  {
    id: "auxilio-en-carretera",
    slug: "auxili-en-carretera",
    title: "Auxili en carretera",
    shortDescription: "Ajuda immediata per a vehicles avariats a la via.",
    whenNeeded: "Quan el teu vehicle pateix una avaria i no pot continuar la marxa pels seus propis mitjans.",
    includes: [
      "Desplaçament fins a la teva ubicació",
      "Diagnòstic bàsic de l'avaria",
      "Solució al mateix lloc quan és possible",
    ],
    image: "/images/asistenciaencarretera.jpg",
    seoTitle: "Auxili en carretera 24 hores a Lleida",
    seoDescription:
      "Avaria a la carretera? Anem on siguis les 24 hores, els 365 dies de l'any, des de Linyola a tota la província de Lleida, Catalunya i la resta d'Espanya.",
    heading: "Auxili en carretera 24 hores a Lleida",
    intro: [
      "Si el teu vehicle s'ha avariat i no pot continuar, escriu-nos per WhatsApp amb la teva ubicació i anirem on siguis, a qualsevol hora del dia o de la nit, festius inclosos.",
      "Si l'avaria es pot resoldre al lloc, ho fem allà mateix. Si no, carreguem el teu vehicle a la grua i el portem al taller o al lloc que ens indiquis, sense límit de distància.",
    ],
    faqs: [
      {
        question: "A quina hora podeu venir?",
        answer: "A qualsevol hora: el servei està disponible les 24 hores del dia, els 365 dies de l'any, festius inclosos.",
      },
      {
        question: "Què passa si l'avaria no es pot arreglar al moment?",
        answer: "Carreguem el teu vehicle a la grua i el traslladem al taller o a la destinació que prefereixis.",
      },
      {
        question: "Quina és la manera més ràpida d'avisar-vos?",
        answer: `Per WhatsApp, al ${company.phoneDisplay}: envia'ns la teva ubicació i explica'ns breument què li passa al vehicle.`,
      },
    ],
  },
  {
    id: "arranque-de-bateria",
    slug: "arrencada-de-bateria",
    title: "Arrencada per bateria descarregada",
    shortDescription: "Posem en marxa el teu vehicle quan la bateria s'ha quedat sense càrrega.",
    whenNeeded: "Quan gires la clau i el vehicle no arrenca per falta de bateria.",
    includes: [
      "Cables d'arrencada professionals",
      "Comprovació de l'estat de la bateria",
      "Posada en marxa al mateix lloc",
    ],
    image: "/images/arranquebateria.jpg",
    seoTitle: "Arrencada de bateria 24 hores a Lleida",
    seoDescription:
      "El teu vehicle no arrenca per la bateria? Anem on sigui i el posem en marxa amb cables professionals. Servei 24 hores des de Linyola (Lleida).",
    heading: "Arrencada per bateria descarregada a Lleida",
    intro: [
      "Gires la clau i el vehicle no respon: la bateria descarregada és una de les avaries més habituals, sobretot amb el fred o després de diversos dies sense fer servir el cotxe.",
      "Anem on el tinguis, comprovem l'estat de la bateria i el posem en marxa allà mateix amb cables d'arrencada professionals. Si tot i així no arrenca, el podem portar amb la grua al taller que triïs.",
    ],
    faqs: [
      {
        question: "He de portar el vehicle a algun lloc?",
        answer: "No. Hi anem nosaltres, sigui on sigui: al carrer, a la feina o enmig de la carretera.",
      },
      {
        question: "I si després d'arrencar-lo continua fallant?",
        answer: "Si no arrenca o la bateria no aguanta, el podem traslladar amb la grua al taller que prefereixis.",
      },
      {
        question: "Ateneu de nit i en festius?",
        answer: "Sí, les 24 hores del dia, els 365 dies de l'any.",
      },
    ],
  },
  {
    id: "cambio-de-ruedas",
    slug: "canvi-de-rodes",
    title: "Canvi de rodes",
    shortDescription: "Substitució de rodes directament a la carretera.",
    whenNeeded: "Quan tens una punxada o una roda malmesa que impedeix continuar circulant.",
    includes: [
      "Substitució de la roda malmesa",
      "Eines adequades per al teu vehicle",
      "Revisió ràpida abans de continuar el viatge",
    ],
    image: "/images/cambirodes.jpg",
    seoTitle: "Canvi de rodes a la carretera a Lleida",
    seoDescription:
      "Punxada o roda malmesa? Et canviem la roda al lloc perquè puguis continuar el viatge. Assistència en carretera 24 hores des de Linyola (Lleida).",
    heading: "Canvi de rodes a la carretera a Lleida",
    intro: [
      "Una punxada o una roda malmesa et poden deixar aturat en el pitjor moment. Anem a la teva ubicació i substituïm la roda allà mateix, amb les eines adequades per al teu vehicle.",
      "Abans que continuïs el viatge fem una revisió ràpida. I si la roda no es pot canviar al lloc, traslladem el teu vehicle amb la grua al taller que triïs.",
    ],
    faqs: [
      {
        question: "Canvieu la roda enmig de la carretera?",
        answer: "Sí: anem on siguis i la canviem al mateix lloc sempre que es pugui fer amb seguretat.",
      },
      {
        question: "Què passa si no es pot canviar allà?",
        answer: "Carreguem el vehicle a la grua i el portem al taller o a la destinació que ens diguis.",
      },
      {
        question: "Quan esteu disponibles?",
        answer: "Les 24 hores del dia, els 365 dies de l'any.",
      },
    ],
  },
  {
    id: "transporte-de-vehiculos",
    slug: "transport-de-vehicles",
    title: "Transport de vehicles",
    shortDescription: "Traslladem el teu vehicle des d'on es troba fins a la destinació que necessitis.",
    whenNeeded: "Quan el teu vehicle no pot o no ha de circular i s'ha de traslladar a un altre lloc.",
    includes: [
      "Càrrega, transport i descàrrega",
      "Automòbils, 4x4, motos, quads, furgonetes, furgons i maquinària",
      "Fins a 3 vehicles alhora (2 a la plataforma + 1 a la cullera)",
      "Fins a 7 metres de llargada i 3.500 kg en ordre de marxa",
      "Cabina apta per a mascotes, amb espai per a fins a 2 acompanyants a més del conductor",
    ],
    image: "/images/transportedevehiculos.jpg",
    seoTitle: "Transport de vehicles en grua des de Lleida",
    seoDescription:
      "Traslladem cotxes, 4x4, motos, furgonetes i maquinària a qualsevol punt d'Espanya o de l'estranger. Fins a 3 vehicles alhora. Calcula el teu pressupost.",
    heading: "Transport de vehicles en grua des de Lleida",
    intro: [
      "Portem el teu vehicle des d'on és fins a la destinació que necessitis i ens encarreguem de tot: la càrrega, el transport i la descàrrega.",
      "La nostra grua té plataforma de dos pisos i cullera de remolc, així que pot portar fins a 3 vehicles alhora: dos sobre la plataforma i un tercer a la cullera. Admetem automòbils, 4x4, motocicletes, quads, furgonetes, furgons i maquinària de fins a 7 metres de llargada i 3.500 kg en ordre de marxa.",
      "No hi ha límit de distància: treballem a Catalunya, a tot Espanya i fora. I si vols acompanyar el teu vehicle, a la cabina hi caben fins a 2 acompanyants a més del conductor, també amb mascota.",
    ],
    faqs: [
      {
        question: "Quant costa transportar un vehicle?",
        answer:
          "Depèn dels quilòmetres que fa la grua, que surt de Linyola i hi torna en acabar. A la pàgina de pressupostos pots calcular al moment un preu orientatiu; l'import final sempre el confirmem amb tu abans de començar.",
      },
      {
        question: "Podeu portar diversos vehicles alhora?",
        answer: "Sí, fins a 3: dos a la plataforma de dos pisos i un més a la cullera de remolc.",
      },
      {
        question: "Quina mida i quin pes màxims admeteu?",
        answer: "Vehicles de fins a 7 metres de llargada i 3.500 kg en ordre de marxa.",
      },
      {
        question: "Puc viatjar amb el meu vehicle?",
        answer: "Sí. A la cabina hi caben fins a 2 acompanyants a més del conductor, i és apta per a mascotes.",
      },
      {
        question: "Feu trasllats fora d'Espanya?",
        answer: "Sí. Treballem sense límit de distància: Catalunya, tot Espanya i internacional.",
      },
    ],
  },
  {
    id: "baja-de-vehiculos",
    slug: "baixa-de-vehicles",
    title: "Baixa de vehicles",
    shortDescription: "Tramitem la baixa del teu vehicle i el seu trasllat al punt autoritzat.",
    whenNeeded: "Quan has de donar de baixa un vehicle i traslladar-lo a un centre de reciclatge o destrucció.",
    includes: [
      "Tramitació de la baixa del vehicle",
      "Trasllat al punt autoritzat de reciclatge o destrucció",
      "Gestió completa del procés",
    ],
    image: "/images/bajadel-vehiculo.jpg",
    seoTitle: "Baixa de vehicles i trasllat al desballestament",
    seoDescription:
      "Tramitem la baixa del teu vehicle i el portem en grua a un centre autoritzat de reciclatge o destrucció, encara que no pugui circular. Des de Linyola (Lleida).",
    heading: "Baixa de vehicles a Lleida",
    intro: [
      "Si el teu vehicle ha arribat al final de la seva vida útil, ens encarreguem de tot: en tramitem la baixa i el traslladem amb la nostra grua fins a un punt autoritzat de reciclatge o destrucció.",
      "T'estalvies gestions i desplaçaments: recollim el vehicle on sigui, encara que ja no pugui circular.",
    ],
    faqs: [
      {
        question: "Què inclou el servei?",
        answer:
          "La tramitació de la baixa del vehicle i el seu trasllat al punt autoritzat de reciclatge o destrucció: ens ocupem de tot el procés.",
      },
      {
        question: "He de portar-hi jo el vehicle?",
        answer: "No. El recollim amb la grua on sigui, encara que no pugui circular.",
      },
      {
        question: "Quina documentació necessito?",
        answer: "Escriu-nos per WhatsApp i t'indiquem què cal en el teu cas.",
      },
    ],
  },
];

export function getServices(locale: Locale): ServiceInfo[] {
  return locale === "ca" ? servicesCa : services;
}
