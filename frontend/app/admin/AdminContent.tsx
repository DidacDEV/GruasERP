'use client';

import { useEffect, useState } from 'react';
import { FaStar, FaSignOutAlt, FaTrash, FaRedo } from 'react-icons/fa';
import { API_URL } from '../lib/api';
import { services } from '../lib/company';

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

type Review = {
  id: number;
  author_name: string;
  rating: number;
  comment: string;
  is_published: boolean;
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

const SERVICE_LABELS: Record<string, string> = Object.fromEntries(
  services.map((s) => [s.slug, s.title])
);

const AUTH_STORAGE_KEY = 'admin_auth';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' });
}

export default function AdminContent() {
  const [authHeader, setAuthHeader] = useState<string | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [backendDown, setBackendDown] = useState(false);

  const loadData = async (header: string) => {
    setIsLoadingData(true);
    setLoadError(null);
    try {
      const [messagesRes, reviewsRes] = await Promise.all([
        fetch(`${API_URL}/admin/contact-messages`, { headers: { Authorization: header } }),
        fetch(`${API_URL}/admin/reviews`, { headers: { Authorization: header } }),
      ]);

      if (messagesRes.status === 401 || reviewsRes.status === 401) {
        sessionStorage.removeItem(AUTH_STORAGE_KEY);
        setAuthHeader(null);
        setLoginError('Sesión caducada, vuelve a iniciar sesión.');
        return;
      }

      setBackendDown(false);
      setMessages(await messagesRes.json());
      setReviews(await reviewsRes.json());
    } catch {
      setBackendDown(true);
      setLoadError('No se pudieron cargar los datos. El backend parece estar apagado.');
    } finally {
      setIsLoadingData(false);
    }
  };

  // Si ya había una sesión guardada en este navegador, la reutilizamos.
  useEffect(() => {
    const stored = sessionStorage.getItem(AUTH_STORAGE_KEY);
    if (stored) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAuthHeader(stored);
      loadData(stored);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError(null);

    const header = `Basic ${btoa(`${username}:${password}`)}`;

    try {
      const res = await fetch(`${API_URL}/admin/contact-messages`, { headers: { Authorization: header } });
      if (res.status === 401) {
        setLoginError('Usuario o contraseña incorrectos.');
        return;
      }
      if (!res.ok) {
        setLoginError('No se pudo conectar con el backend.');
        return;
      }
      sessionStorage.setItem(AUTH_STORAGE_KEY, header);
      setAuthHeader(header);
      await loadData(header);
    } catch {
      setLoginError('No se pudo conectar con el backend.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    setAuthHeader(null);
    setMessages([]);
    setReviews([]);
  };

  const togglePublished = async (review: Review) => {
    if (!authHeader) return;
    const res = await fetch(`${API_URL}/admin/reviews/${review.id}`, {
      method: 'PATCH',
      headers: { Authorization: authHeader, 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_published: !review.is_published }),
    });
    if (res.ok) {
      const updated = await res.json();
      setReviews((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
    }
  };

  const deleteReview = async (review: Review) => {
    if (!authHeader) return;
    if (!confirm(`¿Eliminar la reseña de ${review.author_name}? Esta acción no se puede deshacer.`)) return;
    const res = await fetch(`${API_URL}/admin/reviews/${review.id}`, {
      method: 'DELETE',
      headers: { Authorization: authHeader },
    });
    if (res.ok) {
      setReviews((prev) => prev.filter((r) => r.id !== review.id));
    }
  };

  const deleteMessage = async (message: ContactMessage) => {
    if (!authHeader) return;
    if (!confirm(`¿Eliminar el formulario de ${message.name}? Esta acción no se puede deshacer.`)) return;
    const res = await fetch(`${API_URL}/admin/contact-messages/${message.id}`, {
      method: 'DELETE',
      headers: { Authorization: authHeader },
    });
    if (res.ok) {
      setMessages((prev) => prev.filter((m) => m.id !== message.id));
    }
  };

  if (!authHeader) {
    return (
      <div className="content-constrained py-24 max-w-sm mx-auto">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-900 dark:text-white">Moderación</h1>
        <form onSubmit={handleLogin} className="space-y-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Usuario
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Contraseña
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
            />
          </div>
          <button
            type="submit"
            disabled={isLoggingIn}
            className="w-full rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
          >
            {isLoggingIn ? 'Entrando...' : 'Entrar'}
          </button>
          {loginError && <p className="text-sm text-red-600 dark:text-red-400 text-center">{loginError}</p>}
        </form>
      </div>
    );
  }

  return (
    <div className="content-constrained py-16 space-y-12">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Moderación</h1>
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400"
        >
          <FaSignOutAlt className="h-4 w-4" /> Cerrar sesión
        </button>
      </div>

      {isLoadingData && <p className="text-gray-500 dark:text-gray-400">Cargando...</p>}
      {loadError && (
        <div className="flex items-center justify-between gap-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg px-4 py-3">
          <p className="text-red-600 dark:text-red-400 text-sm">{loadError}</p>
          {backendDown && (
            <button
              onClick={() => authHeader && loadData(authHeader)}
              disabled={isLoadingData}
              className="inline-flex items-center gap-2 shrink-0 text-sm font-medium text-red-700 dark:text-red-300 hover:underline disabled:opacity-50"
            >
              <FaRedo className="h-3.5 w-3.5" /> Reintentar conexión
            </button>
          )}
        </div>
      )}

      <section>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Formularios de contacto ({messages.length})
        </h2>
        {messages.length === 0 ? (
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
                    <td className="px-4 py-3 text-right">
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

      <section>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Reseñas ({reviews.length})
        </h2>
        {reviews.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">Todavía no hay ninguna reseña.</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-4"
              >
                <div>
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar
                        key={star}
                        className={`h-4 w-4 ${star <= review.rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
                      />
                    ))}
                  </div>
                  <p className="text-gray-900 dark:text-white font-medium">{review.author_name}</p>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{review.comment}</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{formatDate(review.created_at)}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      review.is_published
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                        : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                    }`}
                  >
                    {review.is_published ? 'Publicada' : 'Sin publicar'}
                  </span>
                  <button
                    onClick={() => togglePublished(review)}
                    className="text-sm font-medium text-red-600 dark:text-red-400 hover:underline"
                  >
                    {review.is_published ? 'Ocultar' : 'Publicar'}
                  </button>
                  <button
                    onClick={() => deleteReview(review)}
                    title="Eliminar reseña"
                    className="text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                  >
                    <FaTrash className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
