'use client';

import { useCallback, useEffect, useState } from 'react';

export type PushStatus = 'unsupported' | 'default' | 'subscribed' | 'denied';

function isPushSupported(): boolean {
  return typeof window !== 'undefined' && 'serviceWorker' in navigator && 'PushManager' in window;
}

// Notificaciones push reales (Fase 4, ver docs/roadmap.md): a diferencia del antiguo polling +
// Notification API, estas llegan al conductor aunque la pestaña o el navegador estén cerrados.
export function usePushNotifications(request: (path: string, options?: RequestInit) => Promise<Response>) {
  const [status, setStatus] = useState<PushStatus>('unsupported');

  useEffect(() => {
    if (!isPushSupported()) return;

    (async () => {
      const registration = await navigator.serviceWorker.register('/sw.js');
      const existingSubscription = await registration.pushManager.getSubscription();
      if (existingSubscription) {
        setStatus('subscribed');
      } else {
        setStatus(Notification.permission === 'denied' ? 'denied' : 'default');
      }
    })();
  }, []);

  // Debe llamarse desde un gesto real del usuario (el envío del formulario de login, igual que
  // antes con Notification.requestPermission): así el aviso del navegador aparece de forma
  // fiable en vez de quedar bloqueado en silencio.
  //
  // authHeaderOverride: necesario cuando se llama justo después de un login. `request` viene de
  // useAdminApi(authHeader, ...) y queda fijado con el authHeader de cuando se creó este hook; si
  // el login acaba de hacer setAuthHeader(header), ese cambio de estado todavía no se ha
  // reflejado en `request` en este mismo evento (React no vuelve a renderizar hasta después),
  // así que sin esto se enviaría la petición con la cabecera vacía de antes del login —
  // rechazada por el backend con 401, lo que además disparaba "sesión caducada" y devolvía al
  // usuario al login aunque acabara de entrar con las credenciales correctas.
  const subscribe = useCallback(
    async (authHeaderOverride?: string) => {
      if (!isPushSupported()) return;
      const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
      if (!publicKey) return;

      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        setStatus('denied');
        return;
      }

      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: publicKey,
      });

      await request('/admin/push/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(authHeaderOverride ? { Authorization: authHeaderOverride } : {}),
        },
        body: JSON.stringify(subscription.toJSON()),
      });
      setStatus('subscribed');
    },
    [request]
  );

  return { status, subscribe };
}
