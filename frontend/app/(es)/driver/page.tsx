import { redirect } from "next/navigation";

// El conductor y el administrador son la misma persona en esta empresa (1 camión, 1 conductor):
// todo vive ahora en /admin, pestaña "Mis servicios" (ver docs/decisions.md, "Panel único").
// Se mantiene esta redirección por si algún enlace o marcador antiguo sigue apuntando aquí.
export default function Driver() {
  redirect("/admin");
}
