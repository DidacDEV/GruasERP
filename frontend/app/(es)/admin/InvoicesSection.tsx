'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FaPrint, FaTrash } from 'react-icons/fa';
import { useAdminApi } from './useAdminApi';

type Invoice = {
  id: number;
  service_id: number;
  invoice_number: string;
  amount: number;
  is_paid: boolean;
  issued_at: string;
};

type ServiceOption = {
  id: number;
  customer: { name: string };
  price: number | null;
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('es-ES', { dateStyle: 'short' });
}

type Props = {
  authHeader: string;
  onUnauthorized: () => void;
};

export default function InvoicesSection({ authHeader, onUnauthorized }: Props) {
  const apiFetch = useAdminApi(authHeader, onUnauthorized);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [services, setServices] = useState<ServiceOption[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [serviceId, setServiceId] = useState('');
  const [amount, setAmount] = useState('');

  const load = async () => {
    setIsLoading(true);
    try {
      const [invoicesRes, servicesRes] = await Promise.all([apiFetch('/admin/invoices'), apiFetch('/admin/services')]);
      setInvoices(await invoicesRes.json());
      setServices(await servicesRes.json());
    } catch {
      setError('No se pudieron cargar las facturas.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const invoicedServiceIds = new Set(invoices.map((i) => i.service_id));
  const invoiceableServices = services.filter((s) => !invoicedServiceIds.has(s.id));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!serviceId || !amount) {
      setError('Elige un servicio e importe.');
      return;
    }
    const res = await apiFetch('/admin/invoices', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ service_id: Number(serviceId), amount: Number(amount) }),
    });
    if (res.ok) {
      setServiceId('');
      setAmount('');
      load();
    } else {
      setError('No se pudo crear la factura (¿el servicio ya tiene una?).');
    }
  };

  const togglePaid = async (invoice: Invoice) => {
    const res = await apiFetch(`/admin/invoices/${invoice.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_paid: !invoice.is_paid }),
    });
    if (res.ok) {
      const updated = await res.json();
      setInvoices((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
    }
  };

  const deleteInvoice = async (invoice: Invoice) => {
    if (!confirm(`¿Eliminar la factura ${invoice.invoice_number}?`)) return;
    const res = await apiFetch(`/admin/invoices/${invoice.id}`, { method: 'DELETE' });
    if (res.ok) setInvoices((prev) => prev.filter((i) => i.id !== invoice.id));
  };

  return (
    <section>
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Facturas ({invoices.length})</h2>

      <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-3 mb-6">
        <select
          value={serviceId}
          onChange={(e) => {
            setServiceId(e.target.value);
            const service = services.find((s) => String(s.id) === e.target.value);
            if (service?.price != null) setAmount(String(service.price));
          }}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
        >
          <option value="">Servicio...</option>
          {invoiceableServices.map((s) => (
            <option key={s.id} value={s.id}>
              #{s.id} · {s.customer.name}
            </option>
          ))}
        </select>
        <input
          type="number"
          inputMode="decimal"
          min="0"
          step="0.01"
          required
          placeholder="Importe €"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
        />
        <button type="submit" className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700">
          Crear factura
        </button>
      </form>
      {error && <p className="text-red-600 dark:text-red-400 text-sm mb-4">{error}</p>}

      {isLoading ? (
        <p className="text-gray-500 dark:text-gray-400">Cargando...</p>
      ) : invoices.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">Todavía no hay facturas.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              <tr>
                <th className="px-4 py-3">Nº factura</th>
                <th className="px-4 py-3">Servicio</th>
                <th className="px-4 py-3">Fecha</th>
                <th className="px-4 py-3">Importe</th>
                <th className="px-4 py-3">Estado</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-900">
              {invoices.map((invoice) => (
                <tr key={invoice.id}>
                  <td className="px-4 py-3 text-gray-900 dark:text-white">{invoice.invoice_number}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">#{invoice.service_id}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{formatDate(invoice.issued_at)}</td>
                  <td className="px-4 py-3 text-gray-900 dark:text-white">{invoice.amount.toFixed(2)} €</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => togglePaid(invoice)}
                      className={`text-xs font-medium px-2 py-1 rounded-full ${
                        invoice.is_paid
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                          : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                      }`}
                    >
                      {invoice.is_paid ? 'Pagada' : 'Pendiente'}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <Link
                        href={`/admin/facturas/${invoice.id}`}
                        title="Ver e imprimir factura"
                        className="text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                      >
                        <FaPrint className="h-4 w-4" />
                      </Link>
                      <button onClick={() => deleteInvoice(invoice)} title="Eliminar factura" className="text-gray-400 hover:text-red-600 dark:hover:text-red-400">
                        <FaTrash className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
