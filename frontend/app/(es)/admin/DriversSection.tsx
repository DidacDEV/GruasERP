'use client';

import { useEffect, useState } from 'react';
import { FaTrash } from 'react-icons/fa';
import { sanitizePhoneInput } from '../../lib/phone';
import { useAdminApi } from './useAdminApi';

export type Driver = {
  id: number;
  name: string;
  phone: string;
  is_active: boolean;
};

const EMPTY_FORM = { name: '', phone: '' };

type Props = {
  authHeader: string;
  onUnauthorized: () => void;
};

export default function DriversSection({ authHeader, onUnauthorized }: Props) {
  const apiFetch = useAdminApi(authHeader, onUnauthorized);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setIsLoading(true);
    try {
      const res = await apiFetch('/admin/drivers');
      setDrivers(await res.json());
    } catch {
      setError('No se pudieron cargar los conductores.');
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
    const res = await apiFetch('/admin/drivers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm(EMPTY_FORM);
      load();
    } else {
      setError('No se pudo crear el conductor. Revisa los datos.');
    }
  };

  const toggleActive = async (driver: Driver) => {
    const res = await apiFetch(`/admin/drivers/${driver.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_active: !driver.is_active }),
    });
    if (res.ok) {
      const updated = await res.json();
      setDrivers((prev) => prev.map((d) => (d.id === updated.id ? updated : d)));
    }
  };

  const deleteDriver = async (driver: Driver) => {
    if (!confirm(`¿Eliminar al conductor ${driver.name}?`)) return;
    const res = await apiFetch(`/admin/drivers/${driver.id}`, { method: 'DELETE' });
    if (res.ok) setDrivers((prev) => prev.filter((d) => d.id !== driver.id));
  };

  return (
    <section>
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Conductores ({drivers.length})</h2>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        Los conductores no tienen usuario propio: todo se gestiona desde este mismo panel. Cuando
        hay exactamente un conductor activo, los servicios nuevos se le asignan automáticamente.
      </p>

      <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-3 mb-6">
        <input
          required
          placeholder="Nombre"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
        />
        <input
          type="tel"
          inputMode="tel"
          required
          placeholder="Teléfono"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: sanitizePhoneInput(e.target.value) })}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
        />
        <button type="submit" className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700">
          Añadir conductor
        </button>
      </form>
      {error && <p className="text-red-600 dark:text-red-400 text-sm mb-4">{error}</p>}

      {isLoading ? (
        <p className="text-gray-500 dark:text-gray-400">Cargando...</p>
      ) : drivers.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">Todavía no hay conductores.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              <tr>
                <th className="px-4 py-3">Nombre</th>
                <th className="px-4 py-3">Teléfono</th>
                <th className="px-4 py-3">Estado</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-900">
              {drivers.map((d) => (
                <tr key={d.id}>
                  <td className="px-4 py-3 text-gray-900 dark:text-white">{d.name}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{d.phone}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => toggleActive(d)}
                      className={`text-xs font-medium px-2 py-1 rounded-full ${
                        d.is_active
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                          : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                      }`}
                    >
                      {d.is_active ? 'Activo' : 'Inactivo'}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => deleteDriver(d)} title="Eliminar conductor" className="text-gray-400 hover:text-red-600 dark:hover:text-red-400">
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
