import re
from urllib.parse import quote


def whatsapp_number(phone: str) -> str:
    """Número para los enlaces wa.me, que lo piden completo con el prefijo de país y solo con
    dígitos (p. ej. "34682415369"). Misma regla que whatsappNumber() en frontend/app/lib/phone.ts:
    si se escribió con "+" o "00", ya lleva su prefijo; si son 9 cifras sin prefijo, es un número
    español y se le añade el 34."""
    digits = re.sub(r"\D", "", phone)
    if phone.strip().startswith("+"):
        return digits
    if digits.startswith("00"):
        return digits[2:]
    return f"34{digits}" if len(digits) == 9 else digits


def busy_message_url(name: str, phone: str) -> str:
    """Enlace del botón "Ocupado" de la notificación de un formulario nuevo (frontend/public/sw.js):
    abre WhatsApp en el chat del cliente con este mensaje ya escrito, sin enviar. Jorge solo tiene
    que pulsar enviar (o retocarlo antes)."""
    message = (
        f"Hola, {name.strip()}. Somos Grúas Sánfer y hemos recibido tu solicitud. "
        "Ahora mismo estamos atendiendo otro servicio: en cuanto terminemos, te escribimos."
    )
    return f"https://wa.me/{whatsapp_number(phone)}?text={quote(message, safe='')}"
