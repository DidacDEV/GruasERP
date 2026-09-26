// Service worker mínimo para las notificaciones push reales del panel /admin (Fase 4, ver
// docs/roadmap.md). Solo muestra la notificación cuando llega un push y, al tocarla, abre/enfoca
// /admin (o, con el botón "Ocupado", el WhatsApp del cliente). No da soporte offline (fuera de
// alcance de esta tarea).

// Cuando se publica una versión nueva de este archivo, se activa en cuanto el móvil la descarga,
// sin esperar a que se cierre el panel. No hay riesgo de mezclar versiones: este service worker no
// guarda nada en caché.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("push", (event) => {
  if (!event.data) return;

  // busy_url solo llega con los formularios nuevos (backend/app/whatsapp.py): enlace al WhatsApp
  // del cliente con el mensaje de "estamos atendiendo otro servicio" ya escrito, sin enviar.
  const { title, body, busy_url: busyUrl } = event.data.json();

  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: "/pwa-icon-192",
      badge: "/pwa-icon-192",
      // Botón "Ocupado" debajo de la notificación, como el "Marcar como leído" de WhatsApp. Sale
      // en Android (Chrome); en iPhone las notificaciones de las web apps no admiten botones.
      actions: busyUrl ? [{ action: "busy", title: "Ocupado" }] : [],
      data: { busyUrl },
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  // Botón "Ocupado": abre WhatsApp con el mensaje escrito para el cliente.
  const busyUrl = event.notification.data?.busyUrl;
  if (event.action === "busy" && busyUrl) {
    event.waitUntil(self.clients.openWindow(busyUrl));
    return;
  }

  // Tocar la notificación en sí: abre (o enfoca) el panel.
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.includes("/admin") && "focus" in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow("/admin");
      }
    })
  );
});
