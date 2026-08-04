'use client';

import { useEffect, useState } from 'react';
import { FaChevronDown, FaChevronUp, FaTrash } from 'react-icons/fa';
import { API_URL } from '../lib/api';
import { services as serviceCatalog } from '../lib/company';
import type { Customer } from './CustomersSection';
import type { Driver } from './DriversSection';
import { useAdminApi } from './useAdminApi';

type Vehicle = {
  id: number;
  customer_id: number;
  vehicle_type: string;
  brand: string | null;
  model: string | null;
  plate: string | null;
};

type Service = {
  id: number;
  service_type: string;
  status: 'pending' | 'assigned' | 'in_progress' | 'completed' | 'cancelled';
  pickup_location: string;
  delivery_location: string | null;
  price: number | null;
  notes: string | null;
  signature: string | null;
  contact_message_id: number | null;
  created_at: string;
  customer: { id: number; name: string; phone: string };
  vehicle: { id: number; brand: string | null; model: string | null; plate: string | null } | null;
  driver: { id: number; name: string; phone: string } | null;
};

type Document = {
  id: number;
  doc_type: 'document' | 'photo';
  original_filename: string;
  stored_filename: string;
  uploaded_at: string;
};

const STATUS_LABELS: Record<Service['status'], string> = {
  pending: 'Pendiente',
  assigned: 'Asignado',
  in_progress: 'En curso',
  completed: 'Completado',
  cancelled: 'Cancelado',
};

const STATUS_COLORS: Record<Service['status'], string> = {
  pending: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
  assigned: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  in_progress: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  completed: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

const SERVICE_TYPE_LABELS: Record<string, string> = Object.fromEntries(serviceCatalog.map((s) => [s.slug, s.title]));

const EMPTY_FORM = {
  customer_id: '',
  vehicle_id: '',
  service_type: serviceCatalog[0]?.slug ?? '',
  pickup_location: '',
  delivery_location: '',
  price: '',
};

type Props = {
  authHeader: string;
  onUnauthorized: () => void;
};

export default function ServicesSection({ authHeader, onUnauthorized }: Props) {
  const apiFetch = useAdminApi(authHeader, onUnauthorized);
  const [servicesList, setServicesList] = useState<Service[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [documentsByService, setDocumentsByService] = useState<Record<number, Document[]>>({});

  const load = async () => {
    setIsLoading(true);
    try {
      const [servicesRes, customersRes, vehiclesRes, driversRes] = await Promise.all([
        apiFetch('/admin/services'),
        apiFetch('/admin/customers'),
        apiFetch('/admin/vehicles'),
        apiFetch('/admin/drivers'),
      ]);
      setServicesList(await servicesRes.json());
      setCustomers(await customersRes.json());
      setVehicles(await vehiclesRes.json());
      setDrivers(await driversRes.json());
    } catch {
      setError('No se pudieron cargar los servicios.');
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
    if (!form.customer_id || !form.pickup_location) {
      setError('Cliente y dirección de recogida son obligatorios.');
      return;
    }
    const res = await apiFetch('/admin/services', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_id: Number(form.customer_id),
        vehicle_id: form.vehicle_id ? Number(form.vehicle_id) : null,
        service_type: form.service_type,
        pickup_location: form.pickup_location,
        delivery_location: form.delivery_location || null,
        price: form.price ? Number(form.price) : null,
      }),
    });
    if (res.ok) {
      setForm(EMPTY_FORM);
      load();
    } else {
      setError('No se pudo crear el servicio. Revisa los datos.');
    }
  };

  const updateService = async (service: Service, patch: Record<string, unknown>) => {
    const res = await apiFetch(`/admin/services/${service.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      const updated = await res.json();
      setServicesList((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
    }
  };

  const deleteService = async (service: Service) => {
    if (!confirm('¿Eliminar este servicio? También se borrarán su factura y documentos.')) return;
    const res = await apiFetch(`/admin/services/${service.id}`, { method: 'DELETE' });
    if (res.ok) setServicesList((prev) => prev.filter((s) => s.id !== service.id));
  };

  const loadDocuments = async (serviceId: number) => {
    const res = await apiFetch(`/admin/services/${serviceId}/documents`);
    const documents = res.ok ? await res.json() : [];
    setDocumentsByService((prev) => ({ ...prev, [serviceId]: documents }));
  };

  const toggleExpanded = (serviceId: number) => {
    const next = expandedId === serviceId ? null : serviceId;
    setExpandedId(next);
    if (next !== null && !documentsByService[next]) loadDocuments(next);
  };

  const uploadDocument = async (serviceId: number, file: File) => {
    const body = new FormData();
    body.append('file', file);
    const res = await apiFetch(`/admin/services/${serviceId}/documents`, { method: 'POST', body });
    if (res.ok) loadDocuments(serviceId);
  };

  const deleteDocument = async (serviceId: number, documentId: number) => {
    const res = await apiFetch(`/admin/services/documents/${documentId}`, { method: 'DELETE' });
    if (res.ok) loadDocuments(serviceId);
  };

  const customerVehicles = vehicles.filter((v) => String(v.customer_id) === form.customer_id);

  return (
    <section>
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Servicios ({servicesList.length})</h2>

      <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-3 mb-6 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg">
        <select
          value={form.customer_id}
          onChange={(e) => setForm({ ...form, customer_id: e.target.value, vehicle_id: '' })}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
        >
          <option value="">Cliente...</option>
          {customers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          value={form.vehicle_id}
          onChange={(e) => setForm({ ...form, vehicle_id: e.target.value })}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
        >
          <option value="">Vehículo (opcional)...</option>
          {customerVehicles.map((v) => (
            <option key={v.id} value={v.id}>
              {[v.brand, v.model, v.plate].filter(Boolean).join(' ') || `Vehículo #${v.id}`}
            </option>
          ))}
        </select>
        <select
          value={form.service_type}
          onChange={(e) => setForm({ ...form, service_type: e.target.value })}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
        >
          {serviceCatalog.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
        </select>
        <input
          required
          placeholder="Dirección de recogida"
          value={form.pickup_location}
          onChange={(e) => setForm({ ...form, pickup_location: e.target.value })}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm sm:col-span-2"
        />
        <input
          placeholder="Dirección de entrega (opcional)"
          value={form.delivery_location}
          onChange={(e) => setForm({ ...form, delivery_location: e.target.value })}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
        />
        <input
          type="number"
          min="0"
          step="0.01"
          placeholder="Precio € (opcional)"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
        />
        <button
          type="submit"
          className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 sm:col-span-2"
        >
          Crear servicio
        </button>
      </form>
      {error && <p className="text-red-600 dark:text-red-400 text-sm mb-4">{error}</p>}

      {isLoading ? (
        <p className="text-gray-500 dark:text-gray-400">Cargando...</p>
      ) : servicesList.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">Todavía no hay servicios.</p>
      ) : (
        <div className="space-y-3">
          {servicesList.map((service) => (
            <div key={service.id} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
              <div className="flex flex-wrap items-center gap-3 p-4 bg-white dark:bg-gray-900">
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${STATUS_COLORS[service.status]}`}>
                  {STATUS_LABELS[service.status]}
                </span>
                <div className="flex-1 min-w-[10rem]">
                  <p className="text-gray-900 dark:text-white font-medium">{service.customer.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {SERVICE_TYPE_LABELS[service.service_type] ?? service.service_type} · {service.pickup_location}
                    {service.delivery_location ? ` → ${service.delivery_location}` : ''}
                  </p>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">{service.driver?.name ?? 'Sin asignar'}</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {service.price != null ? `${service.price.toFixed(2)} €` : '—'}
                </p>
                <button onClick={() => toggleExpanded(service.id)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                  {expandedId === service.id ? <FaChevronUp className="h-4 w-4" /> : <FaChevronDown className="h-4 w-4" />}
                </button>
                <button onClick={() => deleteService(service)} title="Eliminar servicio" className="text-gray-400 hover:text-red-600 dark:hover:text-red-400">
                  <FaTrash className="h-4 w-4" />
                </button>
              </div>

              {expandedId === service.id && (
                <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700 space-y-4">
                  <div className="grid gap-3 sm:grid-cols-3">
                    <label className="text-sm text-gray-600 dark:text-gray-300">
                      Estado
                      <select
                        value={service.status}
                        onChange={(e) => updateService(service, { status: e.target.value })}
                        className="mt-1 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
                      >
                        {Object.entries(STATUS_LABELS).map(([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="text-sm text-gray-600 dark:text-gray-300">
                      Conductor
                      <select
                        value={service.driver?.id ?? ''}
                        onChange={(e) => updateService(service, { driver_id: e.target.value ? Number(e.target.value) : null })}
                        className="mt-1 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
                      >
                        <option value="">Sin asignar</option>
                        {drivers.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.name}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="text-sm text-gray-600 dark:text-gray-300">
                      Precio €
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        defaultValue={service.price ?? ''}
                        onBlur={(e) => updateService(service, { price: e.target.value ? Number(e.target.value) : null })}
                        className="mt-1 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
                      />
                    </label>
                  </div>

                  {service.signature && (
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Firma del cliente</p>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={service.signature} alt="Firma" className="h-20 bg-white border border-gray-200 rounded" />
                    </div>
                  )}

                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">Documentos y fotos</p>
                    <input
                      type="file"
                      onChange={(e) => e.target.files?.[0] && uploadDocument(service.id, e.target.files[0])}
                      className="text-sm mb-2"
                    />
                    <ul className="space-y-1">
                      {(documentsByService[service.id] ?? []).map((doc) => (
                        <li key={doc.id} className="flex items-center justify-between text-sm">
                          <a
                            href={`${API_URL}/uploads/${doc.stored_filename}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-red-600 dark:text-red-400 hover:underline"
                          >
                            {doc.original_filename} {doc.doc_type === 'photo' ? '(foto del conductor)' : ''}
                          </a>
                          <button onClick={() => deleteDocument(service.id, doc.id)} className="text-gray-400 hover:text-red-600 dark:hover:text-red-400">
                            <FaTrash className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
