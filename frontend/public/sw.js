// Service worker mínimo para las notificaciones push reales del panel /admin (Fase 4, ver
// docs/roadmap.md). Solo hace dos cosas: mostrar la notificación cuando llega un push, y abrir/
// enfocar /admin cuando se toca. No da soporte offline (fuera de alcance de esta tarea).

self.addEventListener("push", (event) => {
  if (!event.data) return;

  const { title, body } = event.data.json();

  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: "/pwa-icon-192",
      badge: "/pwa-icon-192",
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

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
