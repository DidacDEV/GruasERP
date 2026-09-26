import type { Metadata } from "next";
import { Suspense } from "react";
import AdminContent from "./AdminContent";

export const metadata: Metadata = {
  title: "Panel de administración",
  robots: { index: false, follow: false },
  // Solo el panel enlaza el manifest de la PWA (ver app/(es)/admin/manifest.webmanifest/route.ts).
  manifest: "/admin/manifest.webmanifest",
};

export default function Admin() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <Suspense fallback={<div className="py-8 text-center">Cargando...</div>}>
        <AdminContent />
      </Suspense>
    </div>
  );
}
