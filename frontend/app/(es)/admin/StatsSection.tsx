'use client';

import { useEffect, useState } from 'react';
import { useAdminApi } from './useAdminApi';

type Stats = {
  customers_total: number;
  drivers_total: number;
  services_by_status: Record<string, number>;
  revenue_paid: number;
  revenue_pending: number;
};

const STATUS_LABELS: Record<string, string> = {
  pending: 'Pendientes',
  assigned: 'Asignados',
  in_progress: 'En curso',
  completed: 'Completados',
  cancelled: 'Cancelados',
};

type Props = {
  authHeader: string;
  onUnauthorized: () => void;
};

export default function StatsSection({ authHeader, onUnauthorized }: Props) {
  const apiFetch = useAdminApi(authHeader, onUnauthorized);
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiFetch('/admin/stats')
      .then((res) => res.json())
      .then(setStats)
      .catch(() => setError('No se pudieron cargar las estadísticas.'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (error) return <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>;
  if (!stats) return <p className="text-gray-500 dark:text-gray-400">Cargando...</p>;

  const totalServices = Object.values(stats.services_by_status).reduce((sum, n) => sum + n, 0);

  const tiles: [string, string | number][] = [
    ['Clientes', stats.customers_total],
    ['Conductores', stats.drivers_total],
    ['Servicios totales', totalServices],
    ['Facturado (pagado)', `${stats.revenue_paid.toFixed(2)} €`],
    ['Facturado (pendiente)', `${stats.revenue_pending.toFixed(2)} €`],
  ];

  return (
    <section>
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Resumen</h2>

      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5 mb-8">
        {tiles.map(([label, value]) => (
          <div key={label} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
          </div>
        ))}
      </div>

      <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Servicios por estado</h3>
      <ul className="space-y-1">
        {Object.entries(STATUS_LABELS).map(([status, label]) => (
          <li key={status} className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300 max-w-xs">
            <span>{label}</span>
            <span className="font-medium text-gray-900 dark:text-white">{stats.services_by_status[status] ?? 0}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
