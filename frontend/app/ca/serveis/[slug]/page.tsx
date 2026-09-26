import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceView from "../../../views/ServiceView";
import { servicesCa } from "../../../lib/company";
import { serviceAlternates } from "../../../lib/i18n";

// Mismo funcionamiento que app/(es)/servicios/[slug]/page.tsx, con las direcciones en catalán.
export const dynamicParams = false;

export function generateStaticParams() {
  return servicesCa.map((service) => ({ slug: service.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

function findService(slug: string) {
  return servicesCa.find((service) => service.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) return {};

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: serviceAlternates(service.id, "ca"),
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();

  return <ServiceView service={service} locale="ca" />;
}
