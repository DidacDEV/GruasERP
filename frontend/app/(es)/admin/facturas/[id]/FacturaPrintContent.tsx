'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FaArrowLeft, FaPrint } from 'react-icons/fa';
import { company, services as serviceCatalog } from '../../../../lib/company';
import { AUTH_STORAGE_KEY } from '../../AdminContent';
import { PAYMENT_METHODS, type Service } from '../../ServiceExpediente';
import { useAdminApi } from '../../useAdminApi';
import { VEHICLE_TYPES } from '../../VehiclesSection';

const SERVICE_TYPE_LABELS: Record<string, string> = Object.fromEntries(serviceCatalog.map((s) => [s.id, s.title]));

type Invoice = {
  id: number;
  service_id: number;
  invoice_number: string;
  amount: number;
  is_paid: boolean;
  issued_at: string;
  paid_at: string | null;
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('es-ES', { dateStyle: 'long' });
}

type Props = { invoiceId: number };

// Vista imprimible de una factura: su propia URL (/admin/facturas/[id]), pensada para
// "Imprimir → Guardar como PDF" desde el navegador en vez de generar el PDF en el backend
// (evita añadir una librería de PDF solo para esto, ver AGENTS.md "Never add dependencies
// without explaining why"). Solo el contenido con la clase print-area sale en la impresión
// (ver globals.css), así que el navbar/footer del sitio no aparecen en el PDF.
export default function FacturaPrintContent({ invoiceId }: Props) {
  const router = useRouter();
  const [authHeader, setAuthHeader] = useState<string | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem(AUTH_STORAGE_KEY);
    if (stored) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAuthHeader(stored);
    } else {
      router.push('/admin');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleUnauthorized = () => {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    router.push('/admin');
  };

  if (!authHeader) {
    return <div className="content-constrained py-16 text-gray-500 dark:text-gray-400">Cargando...</div>;
  }

  return <Factura invoiceId={invoiceId} authHeader={authHeader} onUnauthorized={handleUnauthorized} />;
}

function Factura({
  invoiceId,
  authHeader,
  onUnauthorized,
}: {
  invoiceId: number;
  authHeader: string;
  onUnauthorized: () => void;
}) {
  const apiFetch = useAdminApi(authHeader, onUnauthorized);
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [service, setService] = useState<Service | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      try {
        const invoicesRes = await apiFetch('/admin/invoices');
        const invoices: Invoice[] = await invoicesRes.json();
        const foundInvoice = invoices.find((i) => i.id === invoiceId) ?? null;
        setInvoice(foundInvoice);
        if (!foundInvoice) {
          setError('Factura no encontrada.');
          return;
        }

        const servicesRes = await apiFetch('/admin/services');
        const allServices: Service[] = await servicesRes.json();
        const foundService = allServices.find((s) => s.id === foundInvoice.service_id) ?? null;
        setService(foundService);
        if (!foundService) setError('El servicio de esta factura ya no existe.');
      } catch {
        setError('No se pudo cargar la factura.');
      } finally {
        setIsLoading(false);
      }
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [invoiceId]);

  if (isLoading) {
    return <div className="content-constrained py-16 text-gray-500 dark:text-gray-400">Cargando...</div>;
  }

  if (error || !invoice || !service) {
    return (
      <div className="content-constrained py-16 space-y-4">
        <p className="text-red-600 dark:text-red-400">{error ?? 'Factura no encontrada.'}</p>
        <Link href="/admin" className="text-red-600 dark:text-red-400 hover:underline">
          ← Volver al panel
        </Link>
      </div>
    );
  }

  const vehicleTypeLabel = service.vehicle
    ? VEHICLE_TYPES.find(([value]) => value === service.vehicle?.vehicle_type)?.[1] ?? service.vehicle.vehicle_type
    : null;
  const paymentMethodLabel = PAYMENT_METHODS.find(([value]) => value === service.payment_method)?.[1];

  return (
    <div className="content-constrained py-16 space-y-6 max-w-3xl">
      <div className="flex items-center justify-between print:hidden">
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400"
        >
          <FaArrowLeft className="h-3.5 w-3.5" /> Volver al panel
        </Link>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          <FaPrint className="h-3.5 w-3.5" /> Imprimir / Guardar PDF
        </button>
      </div>

      <div className="print-area bg-white text-gray-900 border border-gray-200 rounded-lg p-8 space-y-8">
        <div className="flex items-start justify-between gap-6 border-b border-gray-200 pb-6">
          <div className="flex items-start gap-4">
            <Image src="/images/Logo.png" alt="Logo Grúas Sánfer" width={56} height={56} className="h-14 w-14 object-contain shrink-0" />
            <div>
              <h1 className="text-xl font-bold">{company.name}</h1>
              <p className="text-sm text-gray-600">{company.legal.fiscalName}</p>
              <p className="text-sm text-gray-600">NIF: {company.legal.taxId}</p>
              <p className="text-sm text-gray-600">
                {company.address.street}, {company.address.postalCode} {company.address.city} ({company.address.province})
              </p>
              <p className="text-sm text-gray-600">
                {company.phoneDisplay} · {company.email}
              </p>
            </div>
          </div>
          <div className="text-right">
            <h2 className="text-2xl font-bold uppercase tracking-wide">Factura</h2>
            <p className="text-sm text-gray-600">Nº {invoice.invoice_number}</p>
            <p className="text-sm text-gray-600">Fecha: {formatDate(invoice.issued_at)}</p>
            <span
              className={`inline-block mt-2 text-xs font-medium px-2 py-1 rounded-full ${
                invoice.is_paid ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
              }`}
            >
              {invoice.is_paid ? `Pagada${invoice.paid_at ? ` el ${formatDate(invoice.paid_at)}` : ''}` : 'Pendiente de pago'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase mb-1">Cliente</h3>
            <p className="font-medium">{service.customer.name}</p>
            {service.customer.dni && <p className="text-sm text-gray-600">DNI/NIF: {service.customer.dni}</p>}
            {service.customer.address && <p className="text-sm text-gray-600">{service.customer.address}</p>}
            <p className="text-sm text-gray-600">{service.customer.phone}</p>
          </div>
          {service.vehicle && (
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase mb-1">Vehículo</h3>
              <p className="font-medium">
                {[service.vehicle.brand, service.vehicle.model].filter(Boolean).join(' ') || vehicleTypeLabel}
              </p>
              {service.vehicle.plate && <p className="text-sm text-gray-600">Matrícula: {service.vehicle.plate}</p>}
              {vehicleTypeLabel && <p className="text-sm text-gray-600">{vehicleTypeLabel}</p>}
            </div>
          )}
        </div>

        <div>
          <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">Detalle del servicio</h3>
          <table className="w-full text-sm border-t border-gray-200">
            <thead>
              <tr className="text-left text-gray-500">
                <th className="py-2 font-medium">Concepto</th>
                <th className="py-2 font-medium">Fecha</th>
                <th className="py-2 font-medium text-right">Importe</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-100">
                <td className="py-3 pr-4">
                  <p className="font-medium">{SERVICE_TYPE_LABELS[service.service_type] ?? service.service_type}</p>
                  <p className="text-gray-600">
                    {service.pickup_location}
                    {service.delivery_location ? ` → ${service.delivery_location}` : ''}
                  </p>
                </td>
                <td className="py-3 pr-4 text-gray-600 align-top">{formatDate(service.scheduled_at)}</td>
                <td className="py-3 text-right font-medium align-top">{invoice.amount.toFixed(2)} €</td>
              </tr>
            </tbody>
          </table>
          <div className="flex justify-end mt-2">
            <div className="text-right">
              <p className="text-sm text-gray-500">Total</p>
              <p className="text-xl font-bold">{invoice.amount.toFixed(2)} €</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase mb-1">Forma de pago</h3>
            <p className="text-sm text-gray-800">{paymentMethodLabel ?? 'No especificada'}</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase mb-1">Firma del cliente</h3>
            {service.signature ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={service.signature} alt="Firma del cliente" className="h-20 bg-white border border-gray-200 rounded" />
            ) : (
              <p className="text-sm text-gray-500">No disponible</p>
            )}
          </div>
        </div>

        <p className="text-xs text-gray-400 border-t border-gray-200 pt-4">
          Factura emitida por {company.legal.fiscalName} ({company.name}, NIF {company.legal.taxId}).
        </p>
      </div>
    </div>
  );
}
