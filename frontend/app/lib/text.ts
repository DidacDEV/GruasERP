// Normaliza texto para comparar sin distinguir mayusculas/acentos ("Perez" === "perez").
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}
