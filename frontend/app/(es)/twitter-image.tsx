import { company } from "../lib/company";
import { ogSubtitle, renderBrandOgImage } from "../lib/brandOgImage";

export const alt = `${company.name} - ${ogSubtitle.es}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return renderBrandOgImage("es");
}
