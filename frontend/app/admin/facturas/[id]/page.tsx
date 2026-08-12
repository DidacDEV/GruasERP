import type { Metadata } from 'next';
import FacturaPrintContent from './FacturaPrintContent';

export const metadata: Metadata = {
  title: 'Factura - Grúas Sánfer',
  robots: { index: false, follow: false },
};

export default async function FacturaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <FacturaPrintContent invoiceId={Number(id)} />;
}
