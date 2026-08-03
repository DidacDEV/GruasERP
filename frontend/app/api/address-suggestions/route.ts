import { NextRequest, NextResponse } from "next/server";

// Mismo servicio gratuito y sin API key que /api/route-distance.
const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";
const USER_AGENT = "GruasSanferWeb/1.0 (gruassanfer@gmail.com)";

export type AddressSuggestion = {
  label: string;
  lat: number;
  lon: number;
};

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";

  if (query.length < 3) {
    return NextResponse.json({ suggestions: [] });
  }

  const url = `${NOMINATIM_URL}?format=json&addressdetails=1&limit=5&q=${encodeURIComponent(query)}`;
  const response = await fetch(url, { headers: { "User-Agent": USER_AGENT } });

  if (!response.ok) {
    return NextResponse.json({ suggestions: [] });
  }

  const results = await response.json();

  const suggestions: AddressSuggestion[] = results.map((result: { display_name: string; lat: string; lon: string }) => ({
    label: result.display_name,
    lat: parseFloat(result.lat),
    lon: parseFloat(result.lon),
  }));

  return NextResponse.json({ suggestions });
}
