import { renderPwaIcon } from "../lib/pwaIcon";

export const dynamic = "force-static";

export async function GET() {
  return renderPwaIcon(512);
}
