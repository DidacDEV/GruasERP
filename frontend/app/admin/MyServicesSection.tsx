'use client';

import { useEffect, useState } from 'react';
import { FaMapMarkedAlt } from 'react-icons/fa';
import { services as serviceCatalog } from '../lib/company';
import SignaturePad from './SignaturePad';
import { useAdminApi } from './useAdminApi';

type Service = {
  id: number;
  service_type: string;
  status: 'pending' | 'assigned' | 'in_progress' | 'completed' | 'cancelled';
  pickup_location: string;
  delivery_location: string | null;
  customer: { id: number; name: string; phone: string };
  vehicle: { brand: string | null; model: string | null; plate: string | null } | null;
};

const SERVICE_TYPE_LABELS: Record<string, string> = Object.fromEntries(serviceCatalog.map((s) => [s.slug, s.title]));

const STATUS_LABELS: Record<Service['status'], string> = {
  pending: 'Pendiente',
  assigned: 'Asignado',
  in_progress: 'En curso',
  completed: 'Completado',
  cancelled: 'Cancelado',
};

function navigationUrl(service: Service): string {
  const destination = service.delivery_location || service.pickup_location;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

type Props = {
  authHeader: string;
  onUnauthorized: () => void;
};

// La vista "de campo": el trabajo del día a día del conductor, pensada para usarse desde el
// móvil mientras se está en la carretera. Como el conductor y el administrador son la misma
// persona en esta empresa, vive como una pestaña más de /admin en vez de un panel con login
// aparte (ver docs/decisions.md, "Panel único").
export default function MyServicesSection({ authHeader, onUnauthorized }: Props) {
  const apiFetch = useAdminApi(authHeader, onUnauthorized);
  const [servicesList, setServicesList] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [signingServiceId, setSigningServiceId] = useState<number | null>(null);

  const load = async () => {
    setIsLoading(true);
    const res = await apiFetch('/admin/services');
    if (res.ok) setServicesList(await res.json());
    setIsLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const acceptService = async (service: Service) => {
    const res = await apiFetch(`/admin/services/${service.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'in_progress' }),
    });
    if (res.ok) load();
  };

  const completeService = async (service: Service, signature: string) => {
    const res = await apiFetch(`/admin/services/${service.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'completed', signature }),
    });
    if (res.ok) {
      setSigningServiceId(null);
      load();
    }
  };

  const uploadPhoto = async (service: Service, file: File) => {
    const body = new FormData();
    body.append('file', file);
    body.append('doc_type', 'photo');
    await apiFetch(`/admin/services/${service.id}/documents`, { method: 'POST', body });
  };

  const activeServices = servicesList.filter((s) => s.status === 'assigned' || s.status === 'in_progress');
  const pastServices = servicesList
    .filter((s) => s.status === 'completed' || s.status === 'cancelled')
    .slice(0, 10);

  return (
    <section className="max-w-2xl">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Mis servicios</h2>

      {isLoading && <p className="text-gray-500 dark:text-gray-400">Cargando...</p>}

      {activeServices.length === 0 && !isLoading ? (
        <p className="text-gray-500 dark:text-gray-400">No hay servicios asignados ahora mismo.</p>
      ) : (
        <div className="space-y-4">
          {activeServices.map((service) => (
            <div key={service.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {SERVICE_TYPE_LABELS[service.service_type] ?? service.service_type}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {service.customer.name} · {service.customer.phone}
                  </p>
                </div>
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                  {STATUS_LABELS[service.status]}
                </span>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-300">
                Recogida: {service.pickup_location}
                {service.delivery_location && (
                  <>
                    <br />
                    Entrega: {service.delivery_location}
                  </>
                )}
              </p>
              {service.vehicle && (
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Vehículo: {[service.vehicle.brand, service.vehicle.model, service.vehicle.plate].filter(Boolean).join(' ')}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={navigationUrl(service)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-red-600 dark:text-red-400 hover:underline"
                >
                  <FaMapMarkedAlt className="h-4 w-4" /> Ver ruta
                </a>

                {service.status === 'assigned' && (
                  <button
                    onClick={() => acceptService(service)}
                    className="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700"
                  >
                    Aceptar servicio
                  </button>
                )}

                {service.status === 'in_progress' && (
                  <>
                    <label className="text-sm text-gray-600 dark:text-gray-300 cursor-pointer hover:underline">
                      Subir foto
                      <input
                        type="file"
                        accept="image/*"
                        capture="environment"
                        className="hidden"
                        onChange={(e) => e.target.files?.[0] && uploadPhoto(service, e.target.files[0])}
                      />
                    </label>
                    {signingServiceId !== service.id && (
                      <button
                        onClick={() => setSigningServiceId(service.id)}
                        className="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700"
                      >
                        Completar servicio
                      </button>
                    )}
                  </>
                )}
              </div>

              {signingServiceId === service.id && (
                <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">Pide al cliente que firme aquí:</p>
                  <SignaturePad onSave={(signature) => completeService(service, signature)} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {pastServices.length > 0 && (
        <div className="mt-8">
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase mb-3">Historial reciente</h3>
          <ul className="space-y-2">
            {pastServices.map((service) => (
              <li key={service.id} className="text-sm text-gray-600 dark:text-gray-300 flex items-center justify-between">
                <span>
                  {SERVICE_TYPE_LABELS[service.service_type] ?? service.service_type} · {service.customer.name}
                </span>
                <span className="text-xs text-gray-400">{STATUS_LABELS[service.status]}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
