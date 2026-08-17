import { company } from "./lib/company";
import { renderBrandOgImage } from "./lib/brandOgImage";

export const alt = `${company.name} - Auxilio en carretera y transporte de vehículos`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return renderBrandOgImage();
}
