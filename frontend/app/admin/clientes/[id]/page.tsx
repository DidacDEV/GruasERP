import type { Metadata } from 'next';
import ClienteProfileContent from './ClienteProfileContent';

export const metadata: Metadata = {
  title: 'Ficha de cliente - Grúas Sánfer',
  robots: { index: false, follow: false },
};

export default async function ClienteProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ClienteProfileContent customerId={Number(id)} />;
}
