// Los teléfonos se escriben con dígitos y espacios, y opcionalmente un "+" inicial para el
// prefijo de país (p.ej. "+34 682 41 53 69"). Filtra cualquier otro carácter a medida que se
// escribe, para que los campos de teléfono de toda la web solo acepten números.
export function sanitizePhoneInput(value: string): string {
  const allowed = value.replace(/[^\d +]/g, "");
  return allowed.replace(/(?!^)\+/g, "");
}
