import ipaddress
import time
from collections import defaultdict
from threading import Lock

from fastapi import HTTPException, Request, status


def _is_local_network_ip(client_ip: str) -> bool:
    """True para localhost y cualquier IP de red privada (192.168.x.x, 10.x.x.x, 172.16-31.x.x).

    En producción, un cliente real nunca llega con una IP así (no hay forma de que un visitante
    público tenga una IP privada) — así que exentar estas IPs del límite antispam no abre ninguna
    puerta ahí. En desarrollo sí es habitual: probar el formulario varias veces seguidas agotaba
    el límite (5/hora) y el aviso de "demasiadas peticiones" parecía un fallo real (ver
    docs/CHANGELOG.md, 2026-09-21). Mismo criterio de "red local = desarrollo" que ya usa el
    allow_origin_regex de app/main.py.
    """
    try:
        return ipaddress.ip_address(client_ip).is_private
    except ValueError:
        return False


class RateLimiter:
    """Límite de peticiones por IP, en memoria.

    Suficiente para el volumen de una empresa de un camión (un solo proceso de backend, sin
    balanceo de carga): no hace falta Redis ni una librería externa para esto (docs/
    pre_launch_audit.md, punto 🟡 #3 — antispam en los formularios públicos).
    """

    def __init__(self, max_requests: int, window_seconds: int):
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self._hits_by_ip: dict[str, list[float]] = defaultdict(list)
        self._lock = Lock()

    def __call__(self, request: Request) -> None:
        client_ip = request.client.host if request.client else "unknown"
        if _is_local_network_ip(client_ip):
            return
        now = time.monotonic()
        cutoff = now - self.window_seconds

        with self._lock:
            hits = self._hits_by_ip[client_ip]
            while hits and hits[0] < cutoff:
                hits.pop(0)

            if len(hits) >= self.max_requests:
                raise HTTPException(
                    status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                    detail="Demasiadas peticiones. Inténtalo de nuevo más tarde.",
                )

            hits.append(now)
