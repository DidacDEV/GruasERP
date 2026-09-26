'use client';

import { useState } from 'react';
import AddressAutocomplete, { type SelectedAddress } from '../../components/AddressAutocomplete';
import { sanitizePhoneInput } from '../../lib/phone';
import type { Customer } from './CustomersSection';
import { useAdminApi } from './useAdminApi';

const EMPTY_FORM = { name: '', phone: '', email: '', dni: '' };

type Props = {
  authHeader: string;
  onUnauthorized: () => void;
  onClose: () => void;
  onCreated: (customer: Customer) => void;
};

// Alta rápida de cliente desde el buscador del formulario de servicio: se usa cuando el cliente
// buscado no existe todavía, sin abandonar el servicio que se está creando.
export default function CustomerQuickCreateModal({ authHeader, onUnauthorized, onClose, onCreated }: Props) {
  const apiFetch = useAdminApi(authHeader, onUnauthorized);
  const [form, setForm] = useState(EMPTY_FORM);
  const [address, setAddress] = useState<SelectedAddress>({ label: '' });
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSaving(true);
    try {
      const res = await apiFetch('/admin/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email || null,
          dni: form.dni || null,
          address: address.label || null,
        }),
      });
      if (!res.ok) {
        setError('No se pudo crear el cliente. Revisa los datos.');
        return;
      }
      const customer: Customer = await res.json();
      onCreated(customer);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-6 space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Añadir cliente</h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            required
            autoFocus
            placeholder="Nombre"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
          />
          <input
            type="tel"
            inputMode="tel"
            required
            placeholder="Teléfono"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: sanitizePhoneInput(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
          />
          <input
            placeholder="DNI (opcional)"
            value={form.dni}
            onChange={(e) => setForm({ ...form, dni: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
          />
          <input
            type="email"
            placeholder="Email (opcional)"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm"
          />
          <AddressAutocomplete
            id="quick-create-address"
            label="Dirección (opcional)"
            placeholder="Calle, número, población..."
            value={address}
            onChange={setAddress}
            required={false}
          />
          {error && <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
            >
              {isSaving ? 'Guardando...' : 'Crear cliente'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
