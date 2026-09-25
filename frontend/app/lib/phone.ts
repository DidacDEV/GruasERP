// Los teléfonos se escriben con dígitos y espacios, y opcionalmente un "+" inicial para el
// prefijo de país (p.ej. "+34 682 41 53 69"). Filtra cualquier otro carácter a medida que se
// escribe, para que los campos de teléfono de toda la web solo acepten números.
export function sanitizePhoneInput(value: string): string {
  const allowed = value.replace(/[^\d +]/g, "");
  return allowed.replace(/(?!^)\+/g, "");
}

// Número para los enlaces wa.me, que lo piden completo con el prefijo de país y solo con dígitos
// (p. ej. "34682415369"). Si se escribió con "+" o "00", ya lleva su prefijo; si son 9 cifras sin
// prefijo, es un número español y se le añade el 34.
export function whatsappNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (phone.trim().startsWith("+")) return digits;
  if (digits.startsWith("00")) return digits.slice(2);
  return digits.length === 9 ? `34${digits}` : digits;
}
