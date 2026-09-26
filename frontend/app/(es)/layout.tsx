import SiteShell, { siteMetadata } from "../components/SiteShell";

// Layout raíz de la web en castellano (y del panel /admin). El de catalán es app/ca/layout.tsx;
// lo que comparten está en components/SiteShell.tsx.
export const metadata = siteMetadata("es");

export default function SpanishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell locale="es">{children}</SiteShell>;
}
