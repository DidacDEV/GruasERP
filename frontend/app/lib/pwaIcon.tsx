import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Compone el logo centrado sobre fondo blanco a un tamaño dado, usado por los iconos de
// instalación de la PWA (app/pwa-icon-192, app/pwa-icon-512 — ver
// app/(es)/admin/manifest.webmanifest/route.ts). Mismo enfoque que app/apple-icon.tsx: no hay un
// archivo cuadrado a esas resoluciones exactas.
export async function renderPwaIcon(size: number): Promise<ImageResponse> {
  const logoData = await readFile(join(process.cwd(), "public/images/Logo.png"), "base64");
  const logoSrc = `data:image/png;base64,${logoData}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "white",
        }}
      >
        {/* ImageResponse genera un PNG en el servidor: aquí no existe next/image, solo <img>. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} alt="" width={size * 0.75} height={size * 0.75} />
      </div>
    ),
    { width: size, height: size }
  );
}
