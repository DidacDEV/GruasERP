'use client';

import { useEffect, useRef, useState } from 'react';
import { FaBell, FaSignOutAlt } from 'react-icons/fa';
import { API_URL } from '../lib/api';
import ContactMessagesSection from './ContactMessagesSection';
import CustomersSection from './CustomersSection';
import DriversSection from './DriversSection';
import InvoicesSection from './InvoicesSection';
import MyServicesSection from './MyServicesSection';
import ReviewsSection from './ReviewsSection';
import ServicesSection from './ServicesSection';
import StatsSection from './StatsSection';
import VehiclesSection from './VehiclesSection';

export const AUTH_STORAGE_KEY = 'admin_auth';
const NEW_MESSAGE_CHECK_INTERVAL_MS = 45_000;

const TABS = [
  { id: 'my-services', label: 'Mis servicios' },
  { id: 'stats', label: 'Resumen' },
  { id: 'services', label: 'Servicios' },
  { id: 'customers', label: 'Clientes' },
  { id: 'vehicles', label: 'Vehículos' },
  { id: 'drivers', label: 'Conductores' },
  { id: 'invoices', label: 'Facturas' },
  { id: 'messages', label: 'Formularios' },
  { id: 'reviews', label: 'Reseñas' },
] as const;

type TabId = (typeof TABS)[number]['id'];

export default function AdminContent() {
  const [authHeader, setAuthHeader] = useState<string | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>('my-services');
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission | 'unsupported'>(
    'unsupported'
  );
  const lastMessageIdRef = useRef<number | null>(null);

  // Si ya había una sesión guardada en este navegador, la reutilizamos.
  useEffect(() => {
    const stored = sessionStorage.getItem(AUTH_STORAGE_KEY);
    if (stored) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAuthHeader(stored);
    }
    setNotificationPermission(typeof Notification !== 'undefined' ? Notification.permission : 'unsupported');
  }, []);

  // Pide permiso del navegador para las notificaciones nativas de escritorio ("las típicas de
  // Google"). Debe llamarse desde un gesto del usuario (un click), no solo al cargar la página:
  // así el aviso del navegador aparece de forma fiable en vez de quedar bloqueado en silencio.
  const requestNotificationPermission = async () => {
    if (typeof Notification === 'undefined') return;
    const permission = await Notification.requestPermission();
    setNotificationPermission(permission);
  };

  // Avisa con una notificación nativa del navegador (no un aviso dentro de la propia web) cuando
  // llega un formulario de contacto nuevo, comprobando periódicamente mientras el panel está
  // abierto. Esto no es lo mismo que una notificación push real (que llega aunque la pestaña esté
  // cerrada): eso es trabajo de Fase 4 (PWA), ver docs/roadmap.md.
  useEffect(() => {
    if (!authHeader) return;

    const checkForNewMessages = async () => {
      try {
        const res = await fetch(`${API_URL}/admin/contact-messages`, { headers: { Authorization: authHeader } });
        if (!res.ok) return;
        const messages: { id: number; name: string; service_type: string }[] = await res.json();
        const newest = messages[0];

        if (lastMessageIdRef.current === null) {
          // Primera comprobación de la sesión: solo establece la referencia, no avisa de mensajes
          // que ya existían antes de abrir el panel.
          lastMessageIdRef.current = newest?.id ?? 0;
          return;
        }
        if (newest && newest.id > lastMessageIdRef.current) {
          lastMessageIdRef.current = newest.id;
          if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
            new Notification('Nuevo formulario de contacto', { body: newest.name });
          }
        }
      } catch {
        // Aviso en segundo plano: si falla, simplemente no se notifica, no bloquea el panel.
      }
    };

    checkForNewMessages();
    const interval = setInterval(checkForNewMessages, NEW_MESSAGE_CHECK_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [authHeader]);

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
      // El propio submit del formulario es el gesto del usuario que permite pedir permiso.
      if (notificationPermission === 'default') requestNotificationPermission();
    } catch {
      setLoginError('No se pudo conectar con el backend.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    setAuthHeader(null);
  };

  // Se pasa a cada sección: si el backend responde 401 (p. ej. la sesión ha caducado), volvemos al login.
  const handleUnauthorized = () => {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    setAuthHeader(null);
    setLoginError('Sesión caducada, vuelve a iniciar sesión.');
  };

  if (!authHeader) {
    return (
      <div className="content-constrained py-24 max-w-sm mx-auto">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-900 dark:text-white">Panel de administración</h1>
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
    <div className="content-constrained py-16 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Panel de administración</h1>
        <div className="flex items-center gap-4">
          {notificationPermission === 'default' && (
            <button
              onClick={requestNotificationPermission}
              title="Recibe un aviso del sistema cuando llegue un formulario de contacto nuevo"
              className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400"
            >
              <FaBell className="h-4 w-4" /> Activar notificaciones
            </button>
          )}
          {notificationPermission === 'denied' && (
            <span
              title="Bloqueadas en los ajustes del navegador: actívalas ahí para recibir aviso de formularios nuevos"
              className="inline-flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500"
            >
              <FaBell className="h-4 w-4" /> Notificaciones bloqueadas
            </span>
          )}
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400"
          >
            <FaSignOutAlt className="h-4 w-4" /> Cerrar sesión
          </button>
        </div>
      </div>

      <nav className="flex flex-wrap gap-x-4 gap-y-2 border-b border-gray-200 dark:border-gray-700 pb-3">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`text-sm font-medium pb-1 border-b-2 transition-colors ${
              activeTab === tab.id
                ? 'border-red-600 text-red-600 dark:text-red-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {activeTab === 'my-services' && <MyServicesSection authHeader={authHeader} onUnauthorized={handleUnauthorized} />}
      {activeTab === 'stats' && <StatsSection authHeader={authHeader} onUnauthorized={handleUnauthorized} />}
      {activeTab === 'services' && <ServicesSection authHeader={authHeader} onUnauthorized={handleUnauthorized} />}
      {activeTab === 'customers' && <CustomersSection authHeader={authHeader} onUnauthorized={handleUnauthorized} />}
      {activeTab === 'vehicles' && <VehiclesSection authHeader={authHeader} onUnauthorized={handleUnauthorized} />}
      {activeTab === 'drivers' && <DriversSection authHeader={authHeader} onUnauthorized={handleUnauthorized} />}
      {activeTab === 'invoices' && <InvoicesSection authHeader={authHeader} onUnauthorized={handleUnauthorized} />}
      {activeTab === 'messages' && <ContactMessagesSection authHeader={authHeader} onUnauthorized={handleUnauthorized} />}
      {activeTab === 'reviews' && <ReviewsSection authHeader={authHeader} onUnauthorized={handleUnauthorized} />}
    </div>
  );
}
