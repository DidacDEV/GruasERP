import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { company } from "./company";
import type { Locale } from "./i18n";

// Subtítulo de la imagen en cada idioma (el resto es igual: marca, 24/365, Linyola).
export const ogSubtitle: Record<Locale, string> = {
  es: "Auxilio en carretera y transporte de vehículos",
  ca: "Auxili en carretera i transport de vehicles",
};

// Genera la imagen de marca (1200x630) usada tanto para Open Graph como para Twitter Card,
// a partir del logo real en public/images/Logo.png — sin depender de fotos que aún no existen.
export async function renderBrandOgImage(locale: Locale) {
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
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #1f2937 0%, #111827 55%, #7f1d1d 100%)",
          padding: "60px",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 190,
            height: 190,
            borderRadius: "50%",
            background: "white",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* ImageResponse genera un PNG en el servidor: aquí no existe next/image, solo <img>. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} alt="" width={150} height={150} />
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 72,
            fontWeight: 700,
            color: "white",
          }}
        >
          {company.name}
        </div>
        <div
          style={{
            marginTop: 16,
            fontSize: 32,
            color: "#fca5a5",
          }}
        >
          {ogSubtitle[locale]}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 12,
            fontSize: 28,
            color: "#e5e7eb",
          }}
        >
          {company.hoursShort} · {company.address.city} ({company.address.province})
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
