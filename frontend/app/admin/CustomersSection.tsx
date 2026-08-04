'use client';

import { useEffect, useState } from 'react';
import { FaTrash } from 'react-icons/fa';
import { useAdminApi } from './useAdminApi';

export type Customer = {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  notes: string | null;
  created_at: string;
};

const EMPTY_FORM = { name: '', phone: '', email: '' };

type Props = {
  authHeader: string;
  onUnauthorized: () => void;
};

export default function CustomersSection({ authHeader, onUnauthorized }: Props) {
  const apiFetch = useAdminApi(authHeader, onUnauthorized);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setIsLoading(true);
    try {
      const res = await apiFetch('/admin/customers');
      setCustomers(await res.json());
    } catch {
      setError('No se pudieron cargar los clientes.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = await apiFetch('/admin/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, email: form.email || null }),
    });
    if (res.ok) {
      setForm(EMPTY_FORM);
      load();
    } else {
      setError('No se pudo crear el cliente. Revisa los datos.');
    }
  };

  const deleteCustomer = async (customer: Customer) => {
    if (!confirm(`¿Eliminar a ${customer.name}? También se borrarán sus vehículos y servicios.`)) return;
    const res = await apiFetch(`/admin/customers/${customer.id}`, { method: 'DELETE' });
    if (res.ok) setCustomers((prev) => prev.filter((c) => c.id !== customer.id));
  };

  return (
    <section>
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Clientes ({customers.length})</h2>

      <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-4 mb-6">
        <input
          required
          placeholder="Nombre"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
        />
        <input
          required
          placeholder="Teléfono"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
        />
        <input
          type="email"
          placeholder="Email (opcional)"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
        />
        <button type="submit" className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700">
          Añadir cliente
        </button>
      </form>
      {error && <p className="text-red-600 dark:text-red-400 text-sm mb-4">{error}</p>}

      {isLoading ? (
        <p className="text-gray-500 dark:text-gray-400">Cargando...</p>
      ) : customers.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">Todavía no hay clientes.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              <tr>
                <th className="px-4 py-3">Nombre</th>
                <th className="px-4 py-3">Teléfono</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-900">
              {customers.map((c) => (
                <tr key={c.id}>
                  <td className="px-4 py-3 text-gray-900 dark:text-white">{c.name}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{c.phone}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{c.email ?? '—'}</td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => deleteCustomer(c)} title="Eliminar cliente" className="text-gray-400 hover:text-red-600 dark:hover:text-red-400">
                      <FaTrash className="h-4 w-4" />
                    </button>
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
