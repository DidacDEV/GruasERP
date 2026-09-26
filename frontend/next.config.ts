import { networkInterfaces } from "os";
import type { NextConfig } from "next";
import { company } from "./app/lib/company";

// Dirección que Render le dio a la web al crearla. Sigue respondiendo aunque la web ya esté en el
// dominio propio, así que se redirige a él (ver redirects()).
const RENDER_HOST = "gruassanfer-web.onrender.com";

// IPs locales del ordenador (todas las interfaces de red, no solo WiFi) — para permitir probar
// `next dev` desde el móvil por la misma red, p. ej. http://172.16.130.213:3000. Sin esto,
// Next.js bloquea en silencio las peticiones a sus recursos internos (hot reload, JS del cliente)
// para cualquier origen que no sea "localhost" (protección de seguridad por defecto): la página
// parece cargar pero nunca se hidrata del todo, y los formularios no responden a los clics.
// Se calcula automáticamente en vez de escribir una IP fija, porque esa IP cambia con la red WiFi
// (así fallaba antes: la IP estaba fijada a un rango que ya no era el de esta red).
function getLocalNetworkIps(): string[] {
  const interfaces = networkInterfaces();
  const ips: string[] = [];
  for (const addresses of Object.values(interfaces)) {
    for (const address of addresses ?? []) {
      if (address.family === "IPv4" && !address.internal) {
        ips.push(address.address);
      }
    }
  }
  return ips;
}

const nextConfig: NextConfig = {
  allowedDevOrigins: getLocalNetworkIps(),
  experimental: {
    // Cada idioma tiene su propio layout raíz (app/(es)/layout.tsx y app/ca/layout.tsx), así que la
    // página 404 de las direcciones que no existen es app/global-not-found.tsx. Es una opción que
    // Next.js todavía marca como experimental; si algún día deja de funcionar, se vería su 404
    // genérica en vez de la nuestra.
    globalNotFound: true,
  },
  // Las páginas públicas pasaron a tener URLs en español (2026-09-23, ver docs/seo.md). Estas
  // redirecciones permanentes evitan enlaces rotos a las direcciones antiguas y le dicen a Google
  // que la página se ha movido. Los parámetros (?servicio=...) se conservan solos.
  async redirects() {
    return [
      // Cualquier página pedida en la dirección de Render va a la misma página del dominio propio
      // (con sus parámetros): solo hay una copia de la web, los enlaces antiguos siguen funcionando
      // y Google se queda con gruassanfer.es. En local (localhost) no se aplica.
      {
        source: "/:path*",
        has: [{ type: "host", value: RENDER_HOST }],
        destination: `${company.domain}/:path*`,
        permanent: true,
      },
      { source: "/services", destination: "/servicios", permanent: true },
      { source: "/about-us", destination: "/sobre-nosotros", permanent: true },
      { source: "/contact", destination: "/contacto", permanent: true },
      { source: "/privacy-policy", destination: "/politica-de-privacidad", permanent: true },
      { source: "/terms-conditions", destination: "/aviso-legal", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        // Sin esto, el navegador puede quedarse sirviendo una versión vieja del service worker
        // en caché indefinidamente y las notificaciones push dejarían de actualizarse con él.
        source: "/sw.js",
        headers: [{ key: "Cache-Control", value: "no-cache, no-store, must-revalidate" }],
      },
    ];
  },
};

export default nextConfig;
