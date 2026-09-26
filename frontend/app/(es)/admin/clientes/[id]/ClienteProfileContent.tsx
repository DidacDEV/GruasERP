'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FaArrowLeft, FaTrash } from 'react-icons/fa';
import { services as serviceCatalog } from '../../../../lib/company';
import { AUTH_STORAGE_KEY } from '../../AdminContent';
import type { Customer } from '../../CustomersSection';
import ServiceExpediente, { type Service } from '../../ServiceExpediente';
import { useAdminApi } from '../../useAdminApi';
import { VEHICLE_TYPES, type Vehicle } from '../../VehiclesSection';

const SERVICE_TYPE_LABELS: Record<string, string> = Object.fromEntries(serviceCatalog.map((s) => [s.id, s.title]));

const STATUS_LABELS: Record<Service['status'], string> = {
  pending: 'Pendiente',
  assigned: 'Asignado',
  in_progress: 'En curso',
  completed: 'Completado',
  cancelled: 'Cancelado',
};

const EMPTY_VEHICLE_FORM = { vehicle_type: 'automovil', brand: '', model: '', plate: '' };

const inputClass = 'mt-1 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm';
const labelClass = 'text-sm text-gray-600 dark:text-gray-300';

type Props = { customerId: number };

// Cartilla de cliente: su propia URL (/admin/clientes/[id]) fuera del panel de una sola página,
// con sus datos, vehículos (con seguro) y el historial de servicios, todo editable en el sitio.
export default function ClienteProfileContent({ customerId }: Props) {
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

  return <ClienteProfile customerId={customerId} authHeader={authHeader} onUnauthorized={handleUnauthorized} />;
}

function ClienteProfile({
  customerId,
  authHeader,
  onUnauthorized,
}: {
  customerId: number;
  authHeader: string;
  onUnauthorized: () => void;
}) {
  const apiFetch = useAdminApi(authHeader, onUnauthorized);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [vehicleForm, setVehicleForm] = useState(EMPTY_VEHICLE_FORM);
  const [vehicleError, setVehicleError] = useState<string | null>(null);
  const [openServiceId, setOpenServiceId] = useState<number | null>(null);

  const load = async () => {
    setIsLoading(true);
    try {
      const [customersRes, vehiclesRes, servicesRes] = await Promise.all([
        apiFetch('/admin/customers'),
        apiFetch('/admin/vehicles'),
        apiFetch('/admin/services'),
      ]);
      const customers: Customer[] = await customersRes.json();
      const found = customers.find((c) => c.id === customerId) ?? null;
      setCustomer(found);
      if (!found) setError('Cliente no encontrado.');

      const allVehicles: Vehicle[] = await vehiclesRes.json();
      setVehicles(allVehicles.filter((v) => v.customer_id === customerId));

      const allServices: Service[] = await servicesRes.json();
      setServices(allServices.filter((s) => s.customer.id === customerId));
    } catch {
      setError('No se pudo cargar la ficha del cliente.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [customerId]);

  const saveCustomerField = async (field: keyof Customer, value: string) => {
    if (!customer) return;
    const res = await apiFetch(`/admin/customers/${customer.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ [field]: value || null }),
    });
    if (res.ok) setCustomer(await res.json());
  };

  const saveVehicleField = async (vehicle: Vehicle, field: keyof Vehicle, rawValue: string) => {
    const value = field === 'mileage_km' ? (rawValue ? Number(rawValue) : null) : rawValue || null;
    const res = await apiFetch(`/admin/vehicles/${vehicle.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ [field]: value }),
    });
    if (res.ok) {
      const updated: Vehicle = await res.json();
      setVehicles((prev) => prev.map((v) => (v.id === updated.id ? updated : v)));
    }
  };

  const deleteVehicle = async (vehicle: Vehicle) => {
    if (!confirm('¿Eliminar este vehículo?')) return;
    setVehicleError(null);
    try {
      const res = await apiFetch(`/admin/vehicles/${vehicle.id}`, { method: 'DELETE' });
      if (res.ok) {
        setVehicles((prev) => prev.filter((v) => v.id !== vehicle.id));
      } else {
        setVehicleError('No se pudo eliminar el vehículo.');
      }
    } catch {
      setVehicleError('No se pudo eliminar el vehículo.');
    }
  };

  const addVehicle = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await apiFetch('/admin/vehicles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_id: customerId,
        vehicle_type: vehicleForm.vehicle_type,
        brand: vehicleForm.brand || null,
        model: vehicleForm.model || null,
        plate: vehicleForm.plate || null,
      }),
    });
    if (res.ok) {
      const created: Vehicle = await res.json();
      setVehicles((prev) => [...prev, created]);
      setVehicleForm(EMPTY_VEHICLE_FORM);
    }
  };

  const handleServiceUpdated = (updated: Service) => {
    setServices((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
  };

  // Ver un servicio del historial abre su ficha completa, mismo componente que usan "Servicios" y
  // "Mis servicios" — al volver, se regresa a la cartilla del cliente.
  const openService = services.find((s) => s.id === openServiceId);
  if (openService) {
    return (
      <div className="content-constrained py-16 max-w-2xl">
        <ServiceExpediente
          service={openService}
          authHeader={authHeader}
          onUnauthorized={onUnauthorized}
          onBack={() => setOpenServiceId(null)}
          onServiceUpdated={handleServiceUpdated}
        />
      </div>
    );
  }

  if (isLoading) {
    return <div className="content-constrained py-16 text-gray-500 dark:text-gray-400">Cargando...</div>;
  }

  if (error || !customer) {
    return (
      <div className="content-constrained py-16 space-y-4">
        <p className="text-red-600 dark:text-red-400">{error ?? 'Cliente no encontrado.'}</p>
        <Link href="/admin" className="text-red-600 dark:text-red-400 hover:underline">
          ← Volver al panel
        </Link>
      </div>
    );
  }

  return (
    <div className="content-constrained py-16 space-y-8 max-w-3xl">
      <Link
        href="/admin"
        className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400"
      >
        <FaArrowLeft className="h-3.5 w-3.5" /> Volver al panel
      </Link>

      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{customer.name}</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Cliente #{customer.id}</p>
      </div>

      <section className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-3">
        <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase">Datos del cliente</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className={labelClass}>
            Nombre
            <input defaultValue={customer.name} onBlur={(e) => saveCustomerField('name', e.target.value)} className={inputClass} />
          </label>
          <label className={labelClass}>
            Teléfono
            <input defaultValue={customer.phone} onBlur={(e) => saveCustomerField('phone', e.target.value)} className={inputClass} />
          </label>
          <label className={labelClass}>
            DNI
            <input defaultValue={customer.dni ?? ''} onBlur={(e) => saveCustomerField('dni', e.target.value)} className={inputClass} />
          </label>
          <label className={labelClass}>
            Email
            <input
              type="email"
              defaultValue={customer.email ?? ''}
              onBlur={(e) => saveCustomerField('email', e.target.value)}
              className={inputClass}
            />
          </label>
        </div>
        <label className={labelClass}>
          Dirección
          <input defaultValue={customer.address ?? ''} onBlur={(e) => saveCustomerField('address', e.target.value)} className={inputClass} />
        </label>
        <label className={labelClass}>
          Notas
          <textarea
            defaultValue={customer.notes ?? ''}
            onBlur={(e) => saveCustomerField('notes', e.target.value)}
            rows={2}
            className={inputClass}
          />
        </label>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase">Vehículos ({vehicles.length})</h2>
        {vehicleError && <p className="text-sm text-red-600 dark:text-red-400">{vehicleError}</p>}

        {vehicles.map((vehicle) => (
          <div key={vehicle.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-3">
            <div className="flex items-start justify-between">
              <p className="font-medium text-gray-900 dark:text-white">
                {[vehicle.brand, vehicle.model, vehicle.plate].filter(Boolean).join(' ') || `Vehículo #${vehicle.id}`}
              </p>
              <button onClick={() => deleteVehicle(vehicle)} title="Eliminar vehículo" className="text-gray-400 hover:text-red-600 dark:hover:text-red-400">
                <FaTrash className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <label className={labelClass}>
                Tipo
                <select
                  defaultValue={vehicle.vehicle_type}
                  onChange={(e) => saveVehicleField(vehicle, 'vehicle_type', e.target.value)}
                  className={inputClass}
                >
                  {VEHICLE_TYPES.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <label className={labelClass}>
                Marca
                <input defaultValue={vehicle.brand ?? ''} onBlur={(e) => saveVehicleField(vehicle, 'brand', e.target.value)} className={inputClass} />
              </label>
              <label className={labelClass}>
                Modelo
                <input defaultValue={vehicle.model ?? ''} onBlur={(e) => saveVehicleField(vehicle, 'model', e.target.value)} className={inputClass} />
              </label>
              <label className={labelClass}>
                Matrícula
                <input defaultValue={vehicle.plate ?? ''} onBlur={(e) => saveVehicleField(vehicle, 'plate', e.target.value)} className={inputClass} />
              </label>
              <label className={labelClass}>
                Color
                <input defaultValue={vehicle.color ?? ''} onBlur={(e) => saveVehicleField(vehicle, 'color', e.target.value)} className={inputClass} />
              </label>
              <label className={labelClass}>
                Kilómetros
                <input
                  type="number"
                  inputMode="numeric"
                  min="0"
                  defaultValue={vehicle.mileage_km ?? ''}
                  onBlur={(e) => saveVehicleField(vehicle, 'mileage_km', e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className={labelClass}>
                Compañía de seguros
                <input
                  defaultValue={vehicle.insurance_company ?? ''}
                  onBlur={(e) => saveVehicleField(vehicle, 'insurance_company', e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className={labelClass}>
                Nº de póliza
                <input
                  defaultValue={vehicle.insurance_policy_number ?? ''}
                  onBlur={(e) => saveVehicleField(vehicle, 'insurance_policy_number', e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>
          </div>
        ))}

        <form onSubmit={addVehicle} className="grid gap-3 sm:grid-cols-4 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg">
          <select
            value={vehicleForm.vehicle_type}
            onChange={(e) => setVehicleForm({ ...vehicleForm, vehicle_type: e.target.value })}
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
            value={vehicleForm.brand}
            onChange={(e) => setVehicleForm({ ...vehicleForm, brand: e.target.value })}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
          />
          <input
            placeholder="Modelo"
            value={vehicleForm.model}
            onChange={(e) => setVehicleForm({ ...vehicleForm, model: e.target.value })}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
          />
          <input
            placeholder="Matrícula"
            value={vehicleForm.plate}
            onChange={(e) => setVehicleForm({ ...vehicleForm, plate: e.target.value })}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
          />
          <button type="submit" className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 sm:col-span-4">
            Añadir vehículo
          </button>
        </form>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase">Servicios ({services.length})</h2>
        {services.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-400">Este cliente todavía no tiene servicios.</p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
            <table className="min-w-full text-sm text-left">
              <thead className="bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                <tr>
                  <th className="px-4 py-3">Nº</th>
                  <th className="px-4 py-3">Fecha</th>
                  <th className="px-4 py-3">Tipo</th>
                  <th className="px-4 py-3">Estado</th>
                  <th className="px-4 py-3">Precio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-900">
                {services
                  .slice()
                  .sort((a, b) => new Date(b.scheduled_at).getTime() - new Date(a.scheduled_at).getTime())
                  .map((service) => (
                    <tr
                      key={service.id}
                      onClick={() => setOpenServiceId(service.id)}
                      className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      <td className="px-4 py-3 text-gray-400 dark:text-gray-500 font-mono">#{service.id}</td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                        {new Date(service.scheduled_at).toLocaleDateString('es-ES')}
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                        {SERVICE_TYPE_LABELS[service.service_type] ?? service.service_type}
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{STATUS_LABELS[service.status]}</td>
                      <td className="px-4 py-3 text-gray-900 dark:text-white font-medium">
                        {service.price != null ? `${service.price.toFixed(2)} €` : '—'}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
