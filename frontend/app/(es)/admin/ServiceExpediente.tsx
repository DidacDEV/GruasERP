'use client';

import { useEffect, useState } from 'react';
import { FaArrowLeft, FaCamera, FaMapMarkedAlt, FaTrash, FaWhatsapp } from 'react-icons/fa';
import SearchSelect from '../../components/SearchSelect';
import { company, services as serviceCatalog } from '../../lib/company';
import { sanitizePhoneInput, whatsappNumber } from '../../lib/phone';
import CollapsibleSection from './CollapsibleSection';
import SignaturePad from './SignaturePad';
import { useAdminApi } from './useAdminApi';
import { useProtectedFileUrl } from './useProtectedFileUrl';

export type Customer = {
  id: number;
  name: string;
  phone: string;
  dni: string | null;
  address: string | null;
};

export type Vehicle = {
  id: number;
  vehicle_type: string;
  brand: string | null;
  model: string | null;
  plate: string | null;
  color: string | null;
  mileage_km: number | null;
  insurance_company: string | null;
  insurance_policy_number: string | null;
};

export type Driver = { id: number; name: string; phone: string };

export type Service = {
  id: number;
  service_type: string;
  status: 'pending' | 'assigned' | 'in_progress' | 'completed' | 'cancelled';
  scheduled_at: string;
  pickup_location: string;
  delivery_location: string | null;
  price: number | null;
  notes: string | null;
  signature: string | null;
  contact_message_id: number | null;
  claim_number: string | null;
  insurance_notes: string | null;
  payment_method: string | null;
  initial_conditions: string[];
  initial_conditions_notes: string | null;
  damages: string[];
  damages_notes: string | null;
  arrival_time: string | null;
  start_time: string | null;
  end_time: string | null;
  final_notes: string | null;
  created_at: string;
  updated_at: string;
  customer: Customer;
  vehicle: Vehicle | null;
  driver: Driver | null;
};

type Document = {
  id: number;
  doc_type: 'document' | 'photo';
  original_filename: string;
  stored_filename: string;
  uploaded_at: string;
};

type ApiFetch = (path: string, options?: RequestInit) => Promise<Response>;

// El endpoint que sirve la foto exige Basic Auth, así que no puede ser un <img src> directo (ver
// useProtectedFileUrl.ts) — mientras se descarga se muestra un placeholder.
function PhotoThumbnail({ apiFetch, photo, onDelete }: { apiFetch: ApiFetch; photo: Document; onDelete: () => void }) {
  const url = useProtectedFileUrl(apiFetch, photo.stored_filename);
  return (
    <div className="relative aspect-square">
      {url ? (
        <a href={url} target="_blank" rel="noopener noreferrer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={url}
            alt={photo.original_filename}
            className="h-full w-full object-cover rounded-md border border-gray-200 dark:border-gray-700"
          />
        </a>
      ) : (
        <div className="h-full w-full rounded-md border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 animate-pulse" />
      )}
      <button
        type="button"
        onClick={onDelete}
        className="absolute -top-1.5 -right-1.5 h-6 w-6 flex items-center justify-center rounded-full bg-gray-900/80 text-white"
        aria-label="Eliminar foto"
      >
        <FaTrash className="h-2.5 w-2.5" />
      </button>
    </div>
  );
}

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

const VEHICLE_TYPES = [
  ['automovil', 'Automóvil'],
  ['4x4', '4x4'],
  ['moto', 'Motocicleta'],
  ['quad', 'Quad'],
  ['furgoneta', 'Furgoneta / Furgón'],
  ['maquinaria', 'Maquinaria'],
  ['otros', 'Otros'],
] as const;

const INITIAL_CONDITIONS = [
  ['accidente', 'Accidente'],
  ['averia', 'Avería'],
  ['sin_bateria', 'Sin batería'],
  ['pinchazo', 'Pinchazo'],
  ['no_arranca', 'No arranca'],
  ['siniestro', 'Siniestro'],
  ['inmovilizado', 'Vehículo inmovilizado'],
  ['otro', 'Otro'],
] as const;

// Mismas formas de pago que se aceptan hoy (docs/company_information.md). "Sin especificar" no es
// una opción real, se representa como payment_method = null hasta que el conductor elija una.
export const PAYMENT_METHODS = [
  ['efectivo', 'Efectivo'],
  ['bizum', 'Bizum'],
  ['transferencia', 'Transferencia'],
  ['seguro', 'A cargo del seguro'],
  ['otro', 'Otro'],
] as const;

const DAMAGE_AREAS = [
  ['delantero', 'Delantero'],
  ['trasero', 'Trasero'],
  ['lateral_izquierdo', 'Lateral izquierdo'],
  ['lateral_derecho', 'Lateral derecho'],
  ['techo', 'Techo'],
  ['lunas', 'Lunas'],
  ['llantas', 'Llantas'],
  ['otros', 'Otros'],
] as const;

// Estilos compartidos: pensados para usarse con guantes y poca luz, así que priorizan objetivos
// táctiles grandes y buen contraste sobre densidad de información.
const inputClass =
  'w-full px-3 py-3 text-base border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white';
const labelClass = 'block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1';

function toDatetimeLocalValue(iso: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function fromDatetimeLocalValue(value: string): string | null {
  return value ? new Date(value).toISOString() : null;
}

function formatDateTime(iso: string | null): string {
  if (!iso) return '—';
  return new Date(iso).toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' });
}

// Ruta de Google Maps (sale desde donde esté el móvil). Con recogida y entrega, mientras no se ha
// registrado la hora de llegada al cliente, pasa primero por la recogida como parada; después va
// directa a la entrega, para no volver atrás si se abre otra vez con el vehículo ya cargado. Sin
// entrega (p. ej. un arranque de batería), va a la recogida. Si una app de Google Maps no admite
// paradas (waypoints), las ignora y va directa al destino.
export function navigationUrl(service: Service): string {
  const params = new URLSearchParams({ api: '1', travelmode: 'driving' });
  if (!service.delivery_location) {
    params.set('destination', service.pickup_location);
  } else {
    params.set('destination', service.delivery_location);
    if (!service.arrival_time) params.set('waypoints', service.pickup_location);
  }
  return `https://www.google.com/maps/dir/?${params}`;
}

// Enlace de "Pedir reseña por WhatsApp": abre un chat con el cliente con el mensaje ya escrito (se
// puede retocar antes de enviarlo). El enlace de la reseña sale de company.reviewUrl (ficha de
// Google). El mensaje no dice "si te ha gustado": Google prohíbe pedir reseñas solo a los clientes
// contentos (docs/seo.md, "Paso 2. Reseñas").
function reviewRequestUrl(customer: Customer): string {
  const message =
    `Hola, ${customer.name}. Gracias por confiar en ${company.name}.\n` +
    `¿Nos dejarías tu opinión en Google? Nos ayuda mucho a que otros conductores de la zona nos encuentren:\n` +
    company.reviewUrl;
  return `https://wa.me/${whatsappNumber(customer.phone)}?text=${encodeURIComponent(message)}`;
}

type VehicleDraft = {
  vehicle_type: string;
  brand: string;
  model: string;
  plate: string;
  color: string;
  mileage_km: string;
  insurance_company: string;
  insurance_policy_number: string;
};

function vehicleToDraft(vehicle: Vehicle | null): VehicleDraft {
  return {
    vehicle_type: vehicle?.vehicle_type ?? 'automovil',
    brand: vehicle?.brand ?? '',
    model: vehicle?.model ?? '',
    plate: vehicle?.plate ?? '',
    color: vehicle?.color ?? '',
    mileage_km: vehicle?.mileage_km != null ? String(vehicle.mileage_km) : '',
    insurance_company: vehicle?.insurance_company ?? '',
    insurance_policy_number: vehicle?.insurance_policy_number ?? '',
  };
}

// Vehículo ya guardado de un cliente, para ofrecerlo como opción antes de crear uno nuevo (evita
// duplicar el mismo coche cada vez que el cliente pide otro servicio).
type CustomerVehicleOption = {
  id: number;
  customer_id: number;
  brand: string | null;
  model: string | null;
  plate: string | null;
};

type Props = {
  service: Service;
  authHeader: string;
  onUnauthorized: () => void;
  onBack: () => void;
  onServiceUpdated: (updated: Service) => void;
};

// El expediente completo de un servicio: todo lo que el conductor conoce del aviso más el parte
// que tiene que rellenar en campo (estado del vehículo, daños, fotos, horarios, firma).
// Sustituye a la tarjeta simple de "Mis servicios" cuando el conductor abre un servicio.
export default function ServiceExpediente({ service: initialService, authHeader, onUnauthorized, onBack, onServiceUpdated }: Props) {
  const apiFetch = useAdminApi(authHeader, onUnauthorized);
  const [service, setService] = useState(initialService);
  const [vehicleDraft, setVehicleDraft] = useState<VehicleDraft>(vehicleToDraft(initialService.vehicle));
  const [photos, setPhotos] = useState<Document[]>([]);
  const [customerVehicles, setCustomerVehicles] = useState<CustomerVehicleOption[]>([]);
  const [isAddingNewVehicle, setIsAddingNewVehicle] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setService(initialService);
    setVehicleDraft(vehicleToDraft(initialService.vehicle));
    setIsAddingNewVehicle(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialService.id]);

  // Vehículos que el cliente ya tiene guardados, para poder elegir uno en vez de tener que
  // volver a escribir sus datos (y sin querer, crear un duplicado) en cada servicio nuevo.
  useEffect(() => {
    if (service.vehicle) return;
    const loadCustomerVehicles = async () => {
      const res = await apiFetch('/admin/vehicles');
      if (res.ok) {
        const allVehicles: CustomerVehicleOption[] = await res.json();
        setCustomerVehicles(allVehicles.filter((v) => v.customer_id === service.customer.id));
      }
    };
    loadCustomerVehicles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [service.customer.id, service.vehicle]);

  const loadPhotos = async (serviceId: number) => {
    const res = await apiFetch(`/admin/services/${serviceId}/documents`);
    if (res.ok) {
      const documents: Document[] = await res.json();
      setPhotos(documents.filter((d) => d.doc_type === 'photo'));
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadPhotos(service.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [service.id]);

  const patchService = async (patch: Record<string, unknown>) => {
    const res = await apiFetch(`/admin/services/${service.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      const updated: Service = await res.json();
      setService(updated);
      onServiceUpdated(updated);
    }
    return res.ok;
  };

  const patchCustomer = async (patch: Record<string, unknown>) => {
    const res = await apiFetch(`/admin/customers/${service.customer.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      const updatedCustomer: Customer = await res.json();
      const updatedService = { ...service, customer: updatedCustomer };
      setService(updatedService);
      onServiceUpdated(updatedService);
    }
  };

  // Si el servicio ya tiene un vehículo vinculado, cada campo se guarda solo al perder el foco,
  // igual que el resto del expediente. Si todavía no tiene ninguno, el campo solo actualiza el
  // borrador local (vehicleDraft) — crear el vehículo es una acción explícita (createVehicleFromDraft),
  // no algo que ocurra sin querer campo a campo (eso duplicaba el vehículo, ver docs/CHANGELOG.md).
  const saveVehicleField = async (field: keyof VehicleDraft, rawValue: string) => {
    if (!service.vehicle) return;

    const value = field === 'mileage_km' ? (rawValue ? Number(rawValue) : null) : rawValue || null;
    const res = await apiFetch(`/admin/vehicles/${service.vehicle.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ [field]: value }),
    });
    if (res.ok) {
      const updatedVehicle: Vehicle = await res.json();
      const updatedService = { ...service, vehicle: updatedVehicle };
      setService(updatedService);
      onServiceUpdated(updatedService);
    }
  };

  const linkVehicle = async (vehicleId: number) => {
    const res = await apiFetch(`/admin/services/${service.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ vehicle_id: vehicleId }),
    });
    if (res.ok) {
      const updatedService: Service = await res.json();
      setService(updatedService);
      setVehicleDraft(vehicleToDraft(updatedService.vehicle));
      setIsAddingNewVehicle(false);
      onServiceUpdated(updatedService);
    }
  };

  // Desvincula el vehículo elegido por error, sin borrar su registro (sigue disponible para este
  // u otro servicio del mismo cliente): vuelve a mostrar el buscador en vez de dejar la selección
  // atascada sin marcha atrás. También limpia el borrador local para no arrastrar datos del
  // vehículo anterior si a continuación se crea uno nuevo.
  const unlinkVehicle = async () => {
    const ok = await patchService({ vehicle_id: null });
    if (ok) {
      setVehicleDraft(vehicleToDraft(null));
      setIsAddingNewVehicle(false);
    }
  };

  const createVehicleFromDraft = async () => {
    const createRes = await apiFetch('/admin/vehicles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_id: service.customer.id,
        vehicle_type: vehicleDraft.vehicle_type || 'automovil',
        brand: vehicleDraft.brand || null,
        model: vehicleDraft.model || null,
        plate: vehicleDraft.plate || null,
        color: vehicleDraft.color || null,
        mileage_km: vehicleDraft.mileage_km ? Number(vehicleDraft.mileage_km) : null,
        insurance_company: vehicleDraft.insurance_company || null,
        insurance_policy_number: vehicleDraft.insurance_policy_number || null,
      }),
    });
    if (!createRes.ok) return;
    const newVehicle: Vehicle = await createRes.json();
    await linkVehicle(newVehicle.id);
  };

  const toggleInList = (list: string[], value: string) =>
    list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

  const uploadPhoto = async (file: File) => {
    const body = new FormData();
    body.append('file', file);
    body.append('doc_type', 'photo');
    const res = await apiFetch(`/admin/services/${service.id}/documents`, { method: 'POST', body });
    if (res.ok) loadPhotos(service.id);
  };

  const deletePhoto = async (documentId: number) => {
    if (!confirm('¿Eliminar esta foto? El archivo se borrará también del servidor.')) return;
    const res = await apiFetch(`/admin/services/documents/${documentId}`, { method: 'DELETE' });
    if (res.ok) loadPhotos(service.id);
  };

  const acceptService = () => patchService({ status: 'in_progress' });
  const completeService = (signature: string) => patchService({ status: 'completed', signature });

  const registerTimeNow = (field: 'arrival_time' | 'start_time' | 'end_time') => patchService({ [field]: new Date().toISOString() });

  return (
    <div>
      <div className="sticky top-0 z-10 bg-gray-50 dark:bg-gray-950 flex items-center gap-3 py-2 mb-4 -mt-1">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center justify-center h-11 w-11 rounded-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300"
          aria-label="Volver"
        >
          <FaArrowLeft className="h-4 w-4" />
        </button>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-gray-900 dark:text-white truncate">{service.customer.name}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Expediente #{service.id}</p>
        </div>
        <span className={`text-xs font-medium px-2.5 py-1.5 rounded-full ${STATUS_COLORS[service.status]}`}>
          {STATUS_LABELS[service.status]}
        </span>
      </div>

      {service.status === 'assigned' && (
        <button
          type="button"
          onClick={acceptService}
          className="w-full mb-4 rounded-md bg-red-600 px-4 py-3.5 text-base font-semibold text-white hover:bg-red-700"
        >
          Aceptar servicio
        </button>
      )}

      {/* Al terminar el servicio es cuando más fácil resulta conseguir una reseña. */}
      {service.status === 'completed' && (
        <a
          href={reviewRequestUrl(service.customer)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full mb-4 items-center justify-center gap-2 rounded-md bg-green-600 px-4 py-3.5 text-base font-semibold text-white hover:bg-green-700"
        >
          <FaWhatsapp className="h-5 w-5" /> Pedir reseña por WhatsApp
        </a>
      )}

      <div className="space-y-3">
        <CollapsibleSection title="Información del servicio" defaultOpen>
          <label className={labelClass}>
            Estado
            <select
              value={service.status}
              onChange={(e) => patchService({ status: e.target.value })}
              className={`${inputClass} mt-1`}
            >
              {Object.entries(STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className={labelClass}>
            Fecha y hora
            <input
              type="datetime-local"
              defaultValue={toDatetimeLocalValue(service.scheduled_at)}
              onBlur={(e) => patchService({ scheduled_at: fromDatetimeLocalValue(e.target.value) })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className={labelClass}>
            Tipo de servicio
            <select
              value={service.service_type}
              onChange={(e) => patchService({ service_type: e.target.value })}
              className={`${inputClass} mt-1`}
            >
              {serviceCatalog.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
          </label>
          <label className={labelClass}>
            Observaciones
            <textarea
              defaultValue={service.notes ?? ''}
              onBlur={(e) => patchService({ notes: e.target.value || null })}
              maxLength={1000}
              rows={3}
              className={`${inputClass} mt-1`}
            />
          </label>
        </CollapsibleSection>

        <CollapsibleSection title="Cliente" subtitle={service.customer.name}>
          <label className={labelClass}>
            Nombre
            <input
              defaultValue={service.customer.name}
              onBlur={(e) => patchCustomer({ name: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className={labelClass}>
            Teléfono
            <input
              type="tel"
              inputMode="tel"
              defaultValue={service.customer.phone}
              onChange={(e) => {
                e.target.value = sanitizePhoneInput(e.target.value);
              }}
              onBlur={(e) => patchCustomer({ phone: e.target.value })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className={labelClass}>
            DNI
            <input
              defaultValue={service.customer.dni ?? ''}
              onBlur={(e) => patchCustomer({ dni: e.target.value || null })}
              maxLength={20}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className={labelClass}>
            Dirección
            <textarea
              defaultValue={service.customer.address ?? ''}
              onBlur={(e) => patchCustomer({ address: e.target.value || null })}
              maxLength={500}
              rows={2}
              className={`${inputClass} mt-1`}
            />
          </label>
        </CollapsibleSection>

        {/* key por vehículo: si se elige otro vehículo del cliente (o se crea uno), los campos de
            abajo usan defaultValue (no controlados) y deben remontarse para reflejar sus datos. */}
        <CollapsibleSection key={`seguro-${service.vehicle?.id ?? 'new'}`} title="Seguro" subtitle={service.vehicle?.insurance_company ?? undefined}>
          <label className={labelClass}>
            Compañía aseguradora
            <input
              defaultValue={vehicleDraft.insurance_company}
              onBlur={(e) => {
                setVehicleDraft((prev) => ({ ...prev, insurance_company: e.target.value }));
                saveVehicleField('insurance_company', e.target.value);
              }}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className={labelClass}>
            Número de póliza
            <input
              defaultValue={vehicleDraft.insurance_policy_number}
              onBlur={(e) => {
                setVehicleDraft((prev) => ({ ...prev, insurance_policy_number: e.target.value }));
                saveVehicleField('insurance_policy_number', e.target.value);
              }}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className={labelClass}>
            Número de expediente o asistencia
            <input
              defaultValue={service.claim_number ?? ''}
              onBlur={(e) => patchService({ claim_number: e.target.value || null })}
              maxLength={60}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className={labelClass}>
            Observaciones del seguro
            <textarea
              defaultValue={service.insurance_notes ?? ''}
              onBlur={(e) => patchService({ insurance_notes: e.target.value || null })}
              maxLength={1000}
              rows={2}
              className={`${inputClass} mt-1`}
            />
          </label>
        </CollapsibleSection>

        <CollapsibleSection
          key={`vehiculo-${service.vehicle?.id ?? 'new'}`}
          title="Vehículo"
          subtitle={[vehicleDraft.brand, vehicleDraft.model, vehicleDraft.plate].filter(Boolean).join(' ') || undefined}
        >
          {!service.vehicle && !isAddingNewVehicle && customerVehicles.length > 0 ? (
            <SearchSelect
              id="expediente-vehicle-picker"
              label="Vehículo del cliente"
              placeholder="Buscar por marca, modelo o matrícula..."
              options={customerVehicles.map((v) => ({
                value: String(v.id),
                label: [v.brand, v.model].filter(Boolean).join(' ') || `Vehículo #${v.id}`,
                sublabel: v.plate ?? undefined,
              }))}
              selectedValue=""
              onSelect={(value) => linkVehicle(Number(value))}
              extraAction={{ label: '+ Vehículo nuevo', onClick: () => setIsAddingNewVehicle(true) }}
            />
          ) : (
            <>
              {!service.vehicle && customerVehicles.length > 0 && (
                <button
                  type="button"
                  onClick={() => setIsAddingNewVehicle(false)}
                  className="text-sm font-medium text-red-600 dark:text-red-400"
                >
                  ← Elegir uno de los vehículos del cliente
                </button>
              )}
              {service.vehicle && (
                <button
                  type="button"
                  onClick={unlinkVehicle}
                  className="text-sm font-medium text-red-600 dark:text-red-400"
                >
                  ← Cambiar vehículo
                </button>
              )}
              <label className={labelClass}>
                Matrícula
                <input
                  defaultValue={vehicleDraft.plate}
                  onBlur={(e) => {
                    setVehicleDraft((prev) => ({ ...prev, plate: e.target.value }));
                    saveVehicleField('plate', e.target.value);
                  }}
                  className={`${inputClass} mt-1`}
                />
              </label>
              <label className={labelClass}>
                Marca
                <input
                  defaultValue={vehicleDraft.brand}
                  onBlur={(e) => {
                    setVehicleDraft((prev) => ({ ...prev, brand: e.target.value }));
                    saveVehicleField('brand', e.target.value);
                  }}
                  className={`${inputClass} mt-1`}
                />
              </label>
              <label className={labelClass}>
                Modelo
                <input
                  defaultValue={vehicleDraft.model}
                  onBlur={(e) => {
                    setVehicleDraft((prev) => ({ ...prev, model: e.target.value }));
                    saveVehicleField('model', e.target.value);
                  }}
                  className={`${inputClass} mt-1`}
                />
              </label>
              <label className={labelClass}>
                Color
                <input
                  defaultValue={vehicleDraft.color}
                  onBlur={(e) => {
                    setVehicleDraft((prev) => ({ ...prev, color: e.target.value }));
                    saveVehicleField('color', e.target.value);
                  }}
                  className={`${inputClass} mt-1`}
                />
              </label>
              <label className={labelClass}>
                Kilómetros
                <input
                  type="number"
                  inputMode="numeric"
                  min="0"
                  defaultValue={vehicleDraft.mileage_km}
                  onBlur={(e) => {
                    setVehicleDraft((prev) => ({ ...prev, mileage_km: e.target.value }));
                    saveVehicleField('mileage_km', e.target.value);
                  }}
                  className={`${inputClass} mt-1`}
                />
              </label>
              <label className={labelClass}>
                Tipo de vehículo
                <select
                  value={vehicleDraft.vehicle_type}
                  onChange={(e) => {
                    setVehicleDraft((prev) => ({ ...prev, vehicle_type: e.target.value }));
                    saveVehicleField('vehicle_type', e.target.value);
                  }}
                  className={`${inputClass} mt-1`}
                >
                  {VEHICLE_TYPES.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              {!service.vehicle && (
                <button
                  type="button"
                  onClick={createVehicleFromDraft}
                  className="w-full rounded-md bg-red-600 px-4 py-3 text-base font-semibold text-white hover:bg-red-700"
                >
                  Guardar vehículo nuevo
                </button>
              )}
            </>
          )}
        </CollapsibleSection>

        <CollapsibleSection title="Ubicación" defaultOpen>
          <label className={labelClass}>
            Punto de recogida
            <textarea
              defaultValue={service.pickup_location}
              onBlur={(e) => patchService({ pickup_location: e.target.value })}
              maxLength={500}
              rows={2}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className={labelClass}>
            Punto de entrega
            <textarea
              defaultValue={service.delivery_location ?? ''}
              onBlur={(e) => patchService({ delivery_location: e.target.value || null })}
              maxLength={500}
              rows={2}
              className={`${inputClass} mt-1`}
            />
          </label>
          <a
            href={navigationUrl(service)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-base font-medium text-red-600 dark:text-red-400"
          >
            <FaMapMarkedAlt className="h-4 w-4" /> Ver ruta en Google Maps
          </a>
        </CollapsibleSection>

        <CollapsibleSection title="Estado inicial del vehículo">
          <div className="grid grid-cols-2 gap-2">
            {INITIAL_CONDITIONS.map(([value, label]) => {
              const isSelected = service.initial_conditions.includes(value);
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => patchService({ initial_conditions: toggleInList(service.initial_conditions, value) })}
                  className={`px-3 py-3 rounded-md text-sm font-medium border text-left ${
                    isSelected
                      ? 'bg-red-600 border-red-600 text-white'
                      : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <label className={labelClass}>
            Observaciones
            <textarea
              defaultValue={service.initial_conditions_notes ?? ''}
              onBlur={(e) => patchService({ initial_conditions_notes: e.target.value || null })}
              maxLength={1000}
              rows={2}
              className={`${inputClass} mt-1`}
            />
          </label>
        </CollapsibleSection>

        <CollapsibleSection title="Daños visibles">
          <div className="grid grid-cols-2 gap-2">
            {DAMAGE_AREAS.map(([value, label]) => {
              const isSelected = service.damages.includes(value);
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => patchService({ damages: toggleInList(service.damages, value) })}
                  className={`px-3 py-3 rounded-md text-sm font-medium border text-left ${
                    isSelected
                      ? 'bg-red-600 border-red-600 text-white'
                      : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <label className={labelClass}>
            Descripción de los daños
            <textarea
              defaultValue={service.damages_notes ?? ''}
              onBlur={(e) => patchService({ damages_notes: e.target.value || null })}
              maxLength={1000}
              rows={2}
              className={`${inputClass} mt-1`}
            />
          </label>
        </CollapsibleSection>

        <CollapsibleSection title="Fotografías" subtitle={photos.length > 0 ? `${photos.length} foto(s)` : undefined}>
          <label className="inline-flex items-center gap-2 text-base font-medium text-red-600 dark:text-red-400 cursor-pointer">
            <FaCamera className="h-4 w-4" /> Añadir fotografía
            <input
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && uploadPhoto(e.target.files[0])}
            />
          </label>
          {photos.length > 0 && (
            <div className="grid grid-cols-3 gap-2">
              {photos.map((photo) => (
                <PhotoThumbnail key={photo.id} apiFetch={apiFetch} photo={photo} onDelete={() => deletePhoto(photo.id)} />
              ))}
            </div>
          )}
        </CollapsibleSection>

        <CollapsibleSection title="Horarios">
          <p className="text-sm text-gray-600 dark:text-gray-300">Hora de aviso: {formatDateTime(service.created_at)}</p>
          {(
            [
              ['arrival_time', 'Hora de llegada'],
              ['start_time', 'Hora de inicio'],
              ['end_time', 'Hora de finalización'],
            ] as const
          ).map(([field, label]) => (
            <div key={field}>
              <span className={labelClass}>{label}</span>
              <div className="flex gap-2">
                <input
                  type="datetime-local"
                  defaultValue={toDatetimeLocalValue(service[field])}
                  onBlur={(e) => patchService({ [field]: fromDatetimeLocalValue(e.target.value) })}
                  className={`${inputClass} flex-1`}
                />
                <button
                  type="button"
                  onClick={() => registerTimeNow(field)}
                  className="px-4 rounded-md bg-gray-100 dark:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600"
                >
                  Ahora
                </button>
              </div>
            </div>
          ))}
        </CollapsibleSection>

        <CollapsibleSection
          title="Pago"
          subtitle={PAYMENT_METHODS.find(([value]) => value === service.payment_method)?.[1]}
        >
          <label className={labelClass}>
            Importe €
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              defaultValue={service.price ?? ''}
              onBlur={(e) => patchService({ price: e.target.value ? Number(e.target.value) : null })}
              className={`${inputClass} mt-1`}
            />
          </label>
          <label className={labelClass}>
            Forma de pago
            <select
              value={service.payment_method ?? ''}
              onChange={(e) => patchService({ payment_method: e.target.value || null })}
              className={`${inputClass} mt-1`}
            >
              <option value="">Sin especificar</option>
              {PAYMENT_METHODS.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            De momento se anota a mano. Más adelante se podrá cobrar directamente con datáfono desde aquí.
          </p>
        </CollapsibleSection>

        {/* key por status: cuando el conductor acepta el servicio mientras ya tiene el expediente
            abierto, esta sección debe volver a montarse para que defaultOpen se reevalúe y se
            abra sola (defaultOpen solo se lee una vez, al montar). */}
        <CollapsibleSection key={service.status} title="Firma" defaultOpen={service.status === 'in_progress'}>
          {service.signature ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={service.signature} alt="Firma del cliente" className="h-24 bg-white border border-gray-200 rounded" />
          ) : service.status === 'in_progress' ? (
            <>
              <p className="text-sm text-gray-600 dark:text-gray-300">Pide al cliente que firme aquí para completar el servicio:</p>
              <SignaturePad onSave={completeService} />
            </>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Disponible al aceptar el servicio y pedir la firma del cliente.
            </p>
          )}
        </CollapsibleSection>

        <CollapsibleSection title="Observaciones finales">
          <textarea
            defaultValue={service.final_notes ?? ''}
            onBlur={(e) => patchService({ final_notes: e.target.value || null })}
            maxLength={2000}
            rows={5}
            placeholder="Cualquier detalle adicional sobre cómo se resolvió el servicio..."
            className={inputClass}
          />
        </CollapsibleSection>
      </div>
    </div>
  );
}
