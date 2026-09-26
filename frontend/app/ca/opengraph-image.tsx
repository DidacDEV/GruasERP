import { company } from "../lib/company";
import { ogSubtitle, renderBrandOgImage } from "../lib/brandOgImage";

// La misma imagen de vista previa que en castellano, con el subtítulo en catalán.
export const alt = `${company.name} - ${ogSubtitle.ca}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return renderBrandOgImage("ca");
}
