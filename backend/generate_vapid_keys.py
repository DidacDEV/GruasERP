"""Genera un par de claves VAPID nuevo para las notificaciones push (ver docs/roadmap.md, Fase 4).

Las claves VAPID identifican a este backend ante el servicio push del navegador (el de Google en
Android/Chrome): la privada firma cada notificación y la pública la usa el navegador para
comprobar que la notificación viene de nosotros.

Uso (con el entorno virtual activado, desde backend/):

    python generate_vapid_keys.py

Copia los dos valores que imprime:
- VAPID_PUBLIC_KEY: en el backend (.env o Render) y, con el mismo valor, en el frontend como
  NEXT_PUBLIC_VAPID_PUBLIC_KEY. No es secreta.
- VAPID_PRIVATE_KEY: solo en el backend. Es secreta: no la pegues en chats, commits ni capturas.

Cada entorno (local y producción) debe tener su propio par. Si se cambia el par de producción,
las suscripciones ya guardadas dejan de valer y hay que volver a pulsar "Activar notificaciones"
en /admin.
"""

from cryptography.hazmat.primitives import serialization
from py_vapid import Vapid02, b64urlencode


def main() -> None:
    vapid = Vapid02()
    vapid.generate_keys()

    # Formato que esperan el navegador (clave pública, punto sin comprimir de 65 bytes) y
    # pywebpush (clave privada, los 32 bytes del número secreto), ambos en base64url.
    public_key = vapid.public_key.public_bytes(
        serialization.Encoding.X962, serialization.PublicFormat.UncompressedPoint
    )
    private_key = vapid.private_key.private_numbers().private_value.to_bytes(32, "big")

    print(f"VAPID_PUBLIC_KEY={b64urlencode(public_key)}")
    print(f"VAPID_PRIVATE_KEY={b64urlencode(private_key)}")


if __name__ == "__main__":
    main()
