'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FaTrash } from 'react-icons/fa';
import type { Customer } from './CustomersSection';
import { useAdminApi } from './useAdminApi';

export type Vehicle = {
  id: number;
  customer_id: number;
  vehicle_type: string;
  brand: string | null;
  model: string | null;
  plate: string | null;
  color: string | null;
  mileage_km: number | null;
  insurance_company: string | null;
  insurance_policy_number: string | null;
};

export const VEHICLE_TYPES = [
  ['automovil', 'Automóvil'],
  ['4x4', '4x4'],
  ['moto', 'Motocicleta'],
  ['quad', 'Quad'],
  ['furgoneta', 'Furgoneta / Furgón'],
  ['maquinaria', 'Maquinaria'],
  ['otros', 'Otros'],
] as const;

const EMPTY_FORM = { customer_id: '', vehicle_type: 'automovil', brand: '', model: '', plate: '' };

type Props = {
  authHeader: string;
  onUnauthorized: () => void;
};

export default function VehiclesSection({ authHeader, onUnauthorized }: Props) {
  const router = useRouter();
  const apiFetch = useAdminApi(authHeader, onUnauthorized);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setIsLoading(true);
    try {
      const [vehiclesRes, customersRes] = await Promise.all([
        apiFetch('/admin/vehicles'),
        apiFetch('/admin/customers'),
      ]);
      setVehicles(await vehiclesRes.json());
      setCustomers(await customersRes.json());
    } catch {
      setError('No se pudieron cargar los vehículos.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const customerName = (customerId: number) => customers.find((c) => c.id === customerId)?.name ?? `Cliente #${customerId}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.customer_id) {
      setError('Elige un cliente.');
      return;
    }
    const res = await apiFetch('/admin/vehicles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_id: Number(form.customer_id),
        vehicle_type: form.vehicle_type,
        brand: form.brand || null,
        model: form.model || null,
        plate: form.plate || null,
      }),
    });
    if (res.ok) {
      setForm(EMPTY_FORM);
      load();
    } else {
      setError('No se pudo crear el vehículo. Revisa los datos.');
    }
  };

  const deleteVehicle = async (vehicle: Vehicle) => {
    if (!confirm('¿Eliminar este vehículo?')) return;
    const res = await apiFetch(`/admin/vehicles/${vehicle.id}`, { method: 'DELETE' });
    if (res.ok) setVehicles((prev) => prev.filter((v) => v.id !== vehicle.id));
  };

  return (
    <section>
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Vehículos ({vehicles.length})</h2>

      <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-6 mb-6">
        <select
          value={form.customer_id}
          onChange={(e) => setForm({ ...form, customer_id: e.target.value })}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm sm:col-span-2"
        >
          <option value="">Cliente...</option>
          {customers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          value={form.vehicle_type}
          onChange={(e) => setForm({ ...form, vehicle_type: e.target.value })}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
        >
          {VEHICLE_TYPES.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <input
          placeholder="Marca"
          value={form.brand}
          onChange={(e) => setForm({ ...form, brand: e.target.value })}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
        />
        <input
          placeholder="Modelo"
          value={form.model}
          onChange={(e) => setForm({ ...form, model: e.target.value })}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
        />
        <input
          placeholder="Matrícula"
          value={form.plate}
          onChange={(e) => setForm({ ...form, plate: e.target.value })}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
        />
        <button type="submit" className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 sm:col-span-6">
          Añadir vehículo
        </button>
      </form>
      {error && <p className="text-red-600 dark:text-red-400 text-sm mb-4">{error}</p>}

      {isLoading ? (
        <p className="text-gray-500 dark:text-gray-400">Cargando...</p>
      ) : vehicles.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">Todavía no hay vehículos.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              <tr>
                <th className="px-4 py-3">Cliente</th>
                <th className="px-4 py-3">Tipo</th>
                <th className="px-4 py-3">Marca / Modelo</th>
                <th className="px-4 py-3">Matrícula</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-900">
              {vehicles.map((v) => (
                <tr
                  key={v.id}
                  onClick={() => router.push(`/admin/clientes/${v.customer_id}`)}
                  className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <td className="px-4 py-3 text-gray-900 dark:text-white">{customerName(v.customer_id)}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                    {VEHICLE_TYPES.find(([value]) => value === v.vehicle_type)?.[1] ?? v.vehicle_type}
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{[v.brand, v.model].filter(Boolean).join(' ') || '—'}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{v.plate ?? '—'}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteVehicle(v);
                      }}
                      title="Eliminar vehículo"
                      className="text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                    >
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
