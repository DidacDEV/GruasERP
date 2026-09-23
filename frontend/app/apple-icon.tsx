import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Icono para "Añadir a pantalla de inicio" en iOS. No existía ningún archivo real
// para esto (app-icons.md de Next.js recomienda generarlo con ImageResponse si no hay uno).
export default async function AppleIcon() {
  const logoData = await readFile(
    join(process.cwd(), "public/images/Logo.png"),
    "base64"
  );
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
        <img src={logoSrc} alt="" width={140} height={140} />
      </div>
    ),
    { ...size }
  );
}
