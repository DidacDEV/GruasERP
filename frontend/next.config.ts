import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permite probar `next dev` desde el móvil conectándose por IP local (misma WiFi que el
  // ordenador), p. ej. http://192.168.1.38:3000. Sin esto, Next.js bloquea en silencio el
  // WebSocket de Hot Reload para cualquier origen que no sea "localhost" (protección de
  // seguridad por defecto) - la página carga con normalidad pero, en cuanto el hot-reload se
  // desincroniza durante una sesión de desarrollo, la interactividad del cliente (botones,
  // menús) puede quedar rota sin ningún error visible. Ajusta el rango si tu red usa otro.
  allowedDevOrigins: ["192.168.1.*"],
};

export default nextConfig;
