import type { Metadata } from "next";
import { Suspense } from "react";
import AdminContent from "./AdminContent";

export const metadata: Metadata = {
  title: "Moderación - Grúas Sánfer",
  robots: { index: false, follow: false },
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
