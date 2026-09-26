import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceView from "../../../views/ServiceView";
import { services } from "../../../lib/company";
import { serviceAlternates } from "../../../lib/i18n";

// Solo existen los servicios de company.ts: cualquier otra dirección bajo /servicios/ da 404.
export const dynamicParams = false;

// Las 5 páginas se generan como HTML estático al hacer el build.
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

function findService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) return {};

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: serviceAlternates(service.id, "es"),
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();

  return <ServiceView service={service} locale="es" />;
}
