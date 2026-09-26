'use client';

import { useEffect, useState } from 'react';
import { FaTrash, FaTruck } from 'react-icons/fa';
import { services } from '../../lib/company';
import { useAdminApi } from './useAdminApi';

type ContactMessage = {
  id: number;
  name: string;
  email: string;
  phone: string;
  vehicle_type: string;
  service_type: string;
  location: string;
  created_at: string;
};

const VEHICLE_LABELS: Record<string, string> = {
  automovil: 'Automóvil',
  '4x4': '4x4',
  moto: 'Motocicleta',
  quad: 'Quad',
  furgoneta: 'Furgoneta / Furgón',
  maquinaria: 'Maquinaria',
  otros: 'Otros',
};

const SERVICE_LABELS: Record<string, string> = Object.fromEntries(services.map((s) => [s.id, s.title]));

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' });
}

type Props = {
  authHeader: string;
  onUnauthorized: () => void;
};

export default function ContactMessagesSection({ authHeader, onUnauthorized }: Props) {
  const apiFetch = useAdminApi(authHeader, onUnauthorized);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [convertedIds, setConvertedIds] = useState<Set<number>>(new Set());

  const load = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await apiFetch('/admin/contact-messages');
      setMessages(await res.json());
    } catch {
      setError('No se pudieron cargar los formularios. El backend parece estar apagado.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const deleteMessage = async (message: ContactMessage) => {
    if (!confirm(`¿Eliminar el formulario de ${message.name}? Esta acción no se puede deshacer.`)) return;
    const res = await apiFetch(`/admin/contact-messages/${message.id}`, { method: 'DELETE' });
    if (res.ok) {
      setMessages((prev) => prev.filter((m) => m.id !== message.id));
    }
  };

  const createServiceFromMessage = async (message: ContactMessage) => {
    const res = await apiFetch(`/admin/services/from-contact-message/${message.id}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    if (res.ok) {
      setConvertedIds((prev) => new Set(prev).add(message.id));
    }
  };

  return (
    <section>
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
        Formularios de contacto ({messages.length})
      </h2>

      {isLoading && <p className="text-gray-500 dark:text-gray-400">Cargando...</p>}
      {error && <p className="text-red-600 dark:text-red-400 text-sm mb-4">{error}</p>}

      {!isLoading && messages.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">Todavía no hay ningún envío.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              <tr>
                <th className="px-4 py-3">Fecha</th>
                <th className="px-4 py-3">Nombre</th>
                <th className="px-4 py-3">Contacto</th>
                <th className="px-4 py-3">Vehículo</th>
                <th className="px-4 py-3">Servicio</th>
                <th className="px-4 py-3">Ubicación / mensaje</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-900">
              {messages.map((m) => (
                <tr key={m.id}>
                  <td className="px-4 py-3 whitespace-nowrap text-gray-500 dark:text-gray-400">{formatDate(m.created_at)}</td>
                  <td className="px-4 py-3 text-gray-900 dark:text-white">{m.name}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                    <div>{m.email}</div>
                    <div>{m.phone}</div>
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{VEHICLE_LABELS[m.vehicle_type] ?? m.vehicle_type}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{SERVICE_LABELS[m.service_type] ?? m.service_type}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300 max-w-xs">{m.location}</td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    {convertedIds.has(m.id) ? (
                      <span className="text-xs text-green-600 dark:text-green-400">Convertido</span>
                    ) : (
                      <button
                        onClick={() => createServiceFromMessage(m)}
                        title="Crear servicio a partir de este formulario"
                        className="inline-flex items-center gap-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400 mr-3"
                      >
                        <FaTruck className="h-4 w-4" /> <span className="text-xs">Crear servicio</span>
                      </button>
                    )}
                    <button
                      onClick={() => deleteMessage(m)}
                      title="Eliminar formulario"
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
