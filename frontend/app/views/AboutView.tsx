import Image from "next/image";
import Link from "next/link";
import type { IconType } from "react-icons";
import { FaTruck, FaUser, FaHeart, FaShieldAlt, FaBolt, FaHandsHelping, FaWhatsapp, FaPaw } from "react-icons/fa";
import ModelViewerComingSoon from "../components/ModelViewerComingSoon";
import ImagePlaceholder from "../components/ImagePlaceholder";
import { AnimatedFeatureSection } from "../components/AnimatedFeatureSection";
import { company } from "../lib/company";
import { pagePaths, type Locale } from "../lib/i18n";

// Página "Sobre nosotros" (/sobre-nosotros y /ca/qui-som).

// Kicker rojo en mayúsculas + título, mismo patrón que WhyChooseUs.tsx, reutilizado en todas las
// cabeceras de sección de esta página para mantener coherencia visual con el resto del sitio.
function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="text-center">
      <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-red-600 dark:text-red-400 mb-3">
        {kicker}
      </p>
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">{title}</h2>
    </div>
  );
}

type Card = { title: string; text: string };
type ValueCard = Card & { hover: string };

const es = {
  eyebrow: `Empresa familiar de grúas · ${company.address.city} (${company.address.province})`,
  heading: "Somos más que una grúa",
  intro: `Grúas Sánfer nació de la pasión de ${company.founder} por el mundo del motor. Dinos cuándo y dónde lo quieres llevar, y allí estaremos: tratamos cada vehículo como si fuera nuestra posesión más valiosa.`,
  badges: ["Cuidado por tu vehículo", "Disponibilidad 24/365", "Cobertura sin límites", "Apta para mascotas · 2 acompañantes"],
  heroPhoto: "Jorge y la grúa — foto próximamente",
  storyKicker: "Quiénes somos",
  storyTitle: "Nuestra Historia",
  story: `Grúas Sánfer fue fundada por ${company.founder}, un apasionado y conocedor del mundo del motor que decidió crear una empresa especializada en servicios de grúa.`,
  quote: "Dinos cuándo y dónde lo quieres llevar y allí estaremos.",
  philosophyTitle: "Nuestra Filosofía",
  philosophy: [
    "Creemos firmemente que una empresa pequeña no vende tamaño, vende presencia. No vende alcance, vende atención. No vende volumen, vende voluntad genuina de ayudar.",
    "Tratamos cada vehículo como si se tratara de nuestra joya más preciada. Cuando escribas a Grúas Sánfer, no estarás hablando con una centralita ni con un protocolo, sino con alguien que hará todo lo posible para llevar tu vehículo donde lo necesites.",
  ],
  commitmentTitle: "Nuestro Compromiso",
  commitments: [
    { title: "Disponibilidad real", text: "24/7, 365 días al año. No porque lo diga un horario, sino porque lo sentimos." },
    {
      title: "Trato personal",
      text: "Conocemos tu nombre, tu vehículo, tus rutas habituales. Porque para nosotros, cada cliente es una persona, no un número de ticket.",
    },
    {
      title: "Respuesta humana",
      text: "Nunca dejamos una llamada sin respuesta. Incluso si estamos ocupados, te devolvemos la llamada antes de que termine el próximo viaje.",
    },
    {
      title: "Viaja con toda la familia",
      text: "Cabina pet friendly, con espacio para hasta 2 acompañantes además del conductor. Tu mascota también es bienvenida.",
    },
  ] as Card[],
  photosKicker: "La grúa",
  photosTitle: "Nuestra Grúa",
  truckAlt: "Camión grúa de Grúas Sánfer",
  truck: { title: "Nuestro Camión", text: "Donde todo comenzó" } as Card,
  founderPhoto: "Foto del fundador",
  founder: { title: "Fundador", text: "Corazón y manos del servicio" } as Card,
  platformAlt: "Grúa Sánfer transportando dos vehículos en la plataforma de dos pisos",
  platform: { title: "Plataforma de dos pisos", text: "Hasta 2 vehículos a la vez" } as Card,
  valuesKicker: "Nuestros valores",
  valuesTitle: "Lo que nos mueve",
  values: [
    {
      title: "Confianza",
      text: "Construimos cada relación sobre la base de la transparencia absoluta. Lo que prometemos, lo cumplimos. Lo que decimos, lo hacemos.",
      hover: "Sin sorpresas, sin letras pequeñas, solo palabra empeñada.",
    },
    {
      title: "Profesionalismo",
      text: "Cada intervención es una oportunidad para demostrar que el trabajo bien hecho no necesita gritos, solo resultados que hablan por sí mismos.",
      hover: "Preparación, respeto y excelencia en cada detalle.",
    },
    {
      title: "Cercanía",
      text: "No estamos aquí para completar un servicio, estamos aquí para estar contigo en el momento en que más nos necesitas. Esa proximidad es nuestro verdadero valor.",
      hover: "Porque una empresa pequeña no mide su éxito en kilómetros, sino en momentos compartidos.",
    },
    {
      title: "Justicia",
      text: "Tratamos a cada vehículo como si fuera el nuestro, y a cada persona como si fuera familia. Porque en la carretera, todos merecen el mismo respeto y cuidado.",
      hover: "Sin distinciones, sin preferencias, solo ayuda genuina cuando se necesita.",
    },
    {
      title: "Pasión",
      text: "Este no es simplemente un trabajo para nosotros. Es la forma en que elegimos contribuir a nuestro mundo, una ayuda a la vez.",
      hover: "Lo hacemos no porque tengamos que hacerlo, sino porque queremos hacerlo bien.",
    },
    {
      title: "Legado",
      text: "Queremos que nuestro nombre se asocie no con la mayor flota, sino con la mejor experiencia humana en los momentos difíciles de la carretera.",
      hover: "Dejamos huellas de ayuda, no de neumáticos sobre explotaciones.",
    },
  ] as ValueCard[],
  closingTitle: "Estamos aquí para ti",
  closing:
    "Cuando necesites una mano amiga en la carretera, recuerda que detrás de cada llamada hay alguien que entenderá exactamente lo que estás sintiendo. No dudes en llamarnos, estaremos encantados de servirte.",
  contactNow: "Contáctanos Ahora",
  writeUs: "Escríbenos",
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    eyebrow: `Empresa familiar de grues · ${company.address.city} (${company.address.province})`,
    heading: "Som més que una grua",
    intro: `Grúas Sánfer va néixer de la passió de ${company.founder} pel món del motor. Digues-nos quan i on el vols portar, i allà serem: tractem cada vehicle com si fos la nostra possessió més valuosa.`,
    badges: ["Cura pel teu vehicle", "Disponibilitat 24/365", "Cobertura sense límits", "Apta per a mascotes · 2 acompanyants"],
    heroPhoto: "En Jorge i la grua — foto properament",
    storyKicker: "Qui som",
    storyTitle: "La nostra història",
    story: `Grúas Sánfer la va fundar ${company.founder}, un apassionat i coneixedor del món del motor que va decidir crear una empresa especialitzada en serveis de grua.`,
    quote: "Digues-nos quan i on el vols portar i allà serem.",
    philosophyTitle: "La nostra filosofia",
    philosophy: [
      "Creiem fermament que una empresa petita no ven mida, ven presència. No ven abast, ven atenció. No ven volum, ven una voluntat genuïna d'ajudar.",
      "Tractem cada vehicle com si es tractés de la nostra joia més preuada. Quan escriguis a Grúas Sánfer, no parlaràs amb una centraleta ni amb un protocol, sinó amb algú que farà tot el possible per portar el teu vehicle on el necessitis.",
    ],
    commitmentTitle: "El nostre compromís",
    commitments: [
      { title: "Disponibilitat real", text: "24/7, 365 dies l'any. No perquè ho digui un horari, sinó perquè ho sentim." },
      {
        title: "Tracte personal",
        text: "Coneixem el teu nom, el teu vehicle, les teves rutes habituals. Perquè per a nosaltres cada client és una persona, no un número de tiquet.",
      },
      {
        title: "Resposta humana",
        text: "Mai no deixem una trucada sense resposta. Fins i tot si estem ocupats, et tornem la trucada abans que acabi el proper viatge.",
      },
      {
        title: "Viatja amb tota la família",
        text: "Cabina apta per a mascotes, amb espai per a fins a 2 acompanyants a més del conductor. La teva mascota també hi és benvinguda.",
      },
    ],
    photosKicker: "La grua",
    photosTitle: "La nostra grua",
    truckAlt: "Camió grua de Grúas Sánfer",
    truck: { title: "El nostre camió", text: "On va començar tot" },
    founderPhoto: "Foto del fundador",
    founder: { title: "Fundador", text: "Cor i mans del servei" },
    platformAlt: "Grua Sánfer transportant dos vehicles a la plataforma de dos pisos",
    platform: { title: "Plataforma de dos pisos", text: "Fins a 2 vehicles alhora" },
    valuesKicker: "Els nostres valors",
    valuesTitle: "El que ens mou",
    values: [
      {
        title: "Confiança",
        text: "Construïm cada relació sobre la base de la transparència absoluta. El que prometem, ho complim. El que diem, ho fem.",
        hover: "Sense sorpreses, sense lletra petita, només paraula donada.",
      },
      {
        title: "Professionalitat",
        text: "Cada intervenció és una oportunitat per demostrar que la feina ben feta no necessita crits, només resultats que parlen per si sols.",
        hover: "Preparació, respecte i excel·lència en cada detall.",
      },
      {
        title: "Proximitat",
        text: "No som aquí per completar un servei, som aquí per estar amb tu en el moment que més ens necessites. Aquesta proximitat és el nostre veritable valor.",
        hover: "Perquè una empresa petita no mesura el seu èxit en quilòmetres, sinó en moments compartits.",
      },
      {
        title: "Justícia",
        text: "Tractem cada vehicle com si fos el nostre, i cada persona com si fos de la família. Perquè a la carretera tothom mereix el mateix respecte i la mateixa cura.",
        hover: "Sense distincions, sense preferències, només ajuda genuïna quan es necessita.",
      },
      {
        title: "Passió",
        text: "Per a nosaltres això no és simplement una feina. És la manera que triem de contribuir al nostre món, ajuda rere ajuda.",
        hover: "No ho fem perquè ho hàgim de fer, sinó perquè ho volem fer bé.",
      },
      {
        title: "Llegat",
        text: "Volem que el nostre nom s'associï no amb la flota més gran, sinó amb la millor experiència humana en els moments difícils de la carretera.",
        hover: "Deixem petjades d'ajuda, no de pneumàtics sobre explotacions.",
      },
    ],
    closingTitle: "Som aquí per a tu",
    closing:
      "Quan necessitis una mà amiga a la carretera, recorda que darrere de cada trucada hi ha algú que entendrà exactament el que sents. No dubtis a trucar-nos, estarem encantats d'ajudar-te.",
    contactNow: "Contacta'ns ara",
    writeUs: "Escriu-nos",
  },
};

// Iconos y colores de los distintivos, compromisos y valores, en el mismo orden que los textos.
const badgeIcons: [IconType, string][] = [
  [FaHeart, "text-pink-500"],
  [FaTruck, "text-red-600"],
  [FaShieldAlt, "text-emerald-500"],
  [FaPaw, "text-red-600"],
];
const commitmentIcons: IconType[] = [FaHeart, FaShieldAlt, FaBolt, FaPaw];
const valueIcons: IconType[] = [FaShieldAlt, FaUser, FaHandsHelping, FaHeart, FaBolt, FaTruck];

const photoCardClass = "animate-item relative group w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]";
const photoFrameClass =
  "aspect-4/3 w-full rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 relative";

// Texto que aparece sobre una foto al pasar el ratón.
function PhotoCaption({ card }: { card: Card }) {
  return (
    <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
      <div className="p-4">
        <h3 className="text-white font-semibold mb-1">{card.title}</h3>
        <p className="text-sm text-white/90">{card.text}</p>
      </div>
    </div>
  );
}

export default function AboutView({ locale }: { locale: Locale }) {
  const t = texts[locale];

  return (
    <div className="min-h-[calc(100vh-4rem)] relative overflow-hidden">
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="relative py-24 sm:py-28">
          <div className="content-constrained">
            <div className="grid md:grid-cols-2 lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
              {/* Text Content */}
              <div className="hero-text space-y-6">
                <div>
                  <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-red-600 dark:text-red-400 mb-3">
                    {t.eyebrow}
                  </p>
                  <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">{t.heading}</h1>
                </div>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6 max-w-xl">{t.intro}</p>
                <div className="flex flex-wrap gap-4">
                  {t.badges.map((badge, index) => {
                    const [BadgeIcon, color] = badgeIcons[index];
                    return (
                      <span
                        key={badge}
                        className="inline-flex items-center px-4 py-2 bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-full text-sm font-medium text-gray-800 dark:text-gray-200 shadow-sm hover:bg-white/80 dark:hover:bg-gray-800/60 transition-all"
                      >
                        <BadgeIcon className={`mr-2 h-4 w-4 ${color}`} /> {badge}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Image Placeholder: sin foto real todavía, mismo componente honesto que el resto de fotos pendientes */}
              <div className="relative hero-image-placeholder self-center">
                <div className="aspect-4/3 w-full rounded-2xl overflow-hidden shadow-2xl ring-1 ring-inset ring-gray-200 dark:ring-gray-700/50">
                  <ImagePlaceholder label={t.heroPhoto} className="w-full h-full" />
                </div>

                {/* Floating decorative elements */}
                <div className="absolute -top-8 -left-8 w-16 h-16 bg-red-500/10 rounded-full blur-3xl animate-float-slow"></div>
                <div className="absolute bottom-6 right-6 w-12 h-12 bg-red-500/10 rounded-full blur-md animate-float-fast"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="story-section py-20">
          <div className="content-constrained">
            <div className="story-content space-y-8">
              <div>
                <SectionHeading kicker={t.storyKicker} title={t.storyTitle} />
                <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-center">{t.story}</p>
              </div>

              <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700/50 rounded-2xl p-8 text-center shadow-sm">
                <p className="text-xl font-medium text-gray-900 dark:text-white italic">&ldquo;{t.quote}&rdquo;</p>
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy & Commitment */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
          <div className="content-constrained">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              {/* Philosophy */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t.philosophyTitle}</h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{t.philosophy[0]}</p>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mt-2">{t.philosophy[1]}</p>
              </div>

              {/* Commitment */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t.commitmentTitle}</h2>
                <div className="space-y-4">
                  {t.commitments.map((commitment, index) => {
                    const CommitmentIcon = commitmentIcons[index];
                    return (
                      <div key={commitment.title} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 h-8 w-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center mt-0.5">
                          <CommitmentIcon className="h-4 w-4" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{commitment.title}</h3>
                          <p className="text-gray-600 dark:text-gray-300 text-sm">{commitment.text}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Photos Section */}
        <section className="photos-section py-20">
          <div className="content-constrained">
            <div className="space-y-8">
              <SectionHeading kicker={t.photosKicker} title={t.photosTitle} />

              <AnimatedFeatureSection variant="fade-up">
                <div className="photo-grid flex flex-wrap justify-center gap-6">
                  {/* Truck Photo */}
                  <div className={photoCardClass}>
                    <div className={photoFrameClass}>
                      <Image
                        src="/images/grua.png"
                        alt={t.truckAlt}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                      <PhotoCaption card={t.truck} />
                    </div>
                  </div>

                  {/* Owner Photo Placeholder */}
                  <div className={photoCardClass}>
                    <div className={photoFrameClass}>
                      <ImagePlaceholder label={t.founderPhoto} className="w-full h-full" />
                      <PhotoCaption card={t.founder} />
                    </div>
                  </div>

                  {/* Plataforma Photo */}
                  <div className={photoCardClass}>
                    <div className={photoFrameClass}>
                      <Image
                        src="/images/grua_2coches.png"
                        alt={t.platformAlt}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                      <PhotoCaption card={t.platform} />
                    </div>
                  </div>
                </div>
              </AnimatedFeatureSection>
            </div>
          </div>
        </section>

        {/* 3D Model Viewer Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
          <div className="content-constrained">
            <div className="space-y-6">
              {/* Visor 3D pausado hasta tener los modelos .glb definitivos - ver ModelViewerComingSoon.tsx */}
              <div className="relative">
                <ModelViewerComingSoon locale={locale} className="min-h-[500px]" />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="values-section py-20">
          <div className="content-constrained">
            <div className="values-content space-y-8">
              <SectionHeading kicker={t.valuesKicker} title={t.valuesTitle} />

              <AnimatedFeatureSection variant="fade-up">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {t.values.map((value, index) => {
                    const ValueIcon = valueIcons[index];
                    return (
                      <div
                        key={value.title}
                        className="animate-item value-card relative bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300 group"
                      >
                        <div className="p-6">
                          <div className="w-14 h-14 mb-4 flex items-center justify-center bg-red-50 dark:bg-red-900/20 rounded-full">
                            <ValueIcon className="h-6 w-6 text-red-600 dark:text-red-400" />
                          </div>
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{value.title}</h3>
                          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{value.text}</p>
                        </div>
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-red-500/90 flex items-center justify-center">
                          <p className="text-white text-center px-4">{value.hover}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </AnimatedFeatureSection>
            </div>
          </div>
        </section>

        {/* Call to Action / Closing */}
        <section className="py-20 text-center">
          <div className="content-constrained">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{t.closingTitle}</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-xl mx-auto leading-relaxed">{t.closing}</p>
            <div className="flex flex-col sm:flex-row sm:justify-center gap-4">
              <Link
                href={pagePaths.contact[locale]}
                className="px-6 py-3 sm:px-8 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
              >
                <FaTruck className="h-5 w-5 mr-2" /> {t.contactNow}
              </Link>
              <a
                href={company.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 sm:px-8 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
              >
                <FaWhatsapp className="h-5 w-5 mr-2" /> {t.writeUs}: {company.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
