import SiteShell, { siteMetadata } from "../components/SiteShell";

// Layout raíz de la web en catalán (/ca...). El de castellano es app/(es)/layout.tsx; lo que
// comparten está en components/SiteShell.tsx.
export const metadata = siteMetadata("ca");

export default function CatalanLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell locale="ca">{children}</SiteShell>;
}
