from datetime import datetime
from typing import Literal

from pydantic import BaseModel, EmailStr, Field

# Mismas opciones que los <select> de frontend/app/components/ContactForm.tsx.
VehicleType = Literal["automovil", "4x4", "moto", "quad", "furgoneta", "maquinaria", "otros"]
ServiceType = Literal[
    "auxilio-en-carretera",
    "arranque-de-bateria",
    "cambio-de-ruedas",
    "transporte-de-vehiculos",
    "baja-de-vehiculos",
]

# Ciclo de vida de un Service: pending (recién creado) -> assigned (con conductor asignado)
# -> in_progress (el conductor lo ha aceptado) -> completed. cancelled desde cualquier estado.
ServiceStatus = Literal["pending", "assigned", "in_progress", "completed", "cancelled"]

# Opciones de las casillas del parte de servicio (Service.initial_conditions / Service.damages en
# models.py). "otro"/"otros" cubre lo que no encaja en el resto.
InitialCondition = Literal[
    "accidente", "averia", "sin_bateria", "pinchazo", "no_arranca", "siniestro", "inmovilizado", "otro"
]
DamageArea = Literal[
    "delantero", "trasero", "lateral_izquierdo", "lateral_derecho", "techo", "lunas", "llantas", "otros"
]

# Formas de pago aceptadas (docs/company_information.md, "Formas de pago"). Se anota a mano por
# ahora; cuando haya datáfono esto se rellenará solo (ver docs/roadmap.md).
PaymentMethod = Literal["efectivo", "bizum", "transferencia", "seguro", "otro"]


class ContactMessageCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    phone: str = Field(min_length=1, max_length=30)
    vehicle_type: VehicleType
    service_type: ServiceType
    location: str = Field(min_length=1, max_length=500)


class ContactMessageSubmit(ContactMessageCreate):
    """Lo que envía realmente el formulario público: los mismos campos más un campo trampa para
    bots, oculto en el formulario real y que un humano nunca rellena (ver
    frontend/app/components/ContactForm.tsx y app/routers/contact.py).

    El campo se llama "hp_check" (no "website", "url", "company"...) a propósito: un nombre que
    suena a un campo real de verdad es justo lo que el autocompletado del navegador puede intentar
    rellenar por su cuenta, disparando la trampa con un envío legítimo y perdiéndolo en silencio
    sin que nadie se entere (ver docs/CHANGELOG.md, "el formulario decía enviado pero no llegaba")."""

    hp_check: str = Field(default="", max_length=200)


class ContactMessageOut(ContactMessageCreate):
    id: int
    created_at: datetime

    model_config = {"from_attributes": True}


class ReviewCreate(BaseModel):
    author_name: str = Field(min_length=1, max_length=120)
    rating: int = Field(ge=1, le=5)
    comment: str = Field(min_length=1, max_length=500)


class ReviewSubmit(ReviewCreate):
    """Igual que ReviewCreate más el mismo campo trampa para bots que ContactMessageSubmit."""

    hp_check: str = Field(default="", max_length=200)


class ReviewOut(BaseModel):
    id: int
    author_name: str
    rating: int
    comment: str
    created_at: datetime

    model_config = {"from_attributes": True}


class ReviewAdminOut(ReviewOut):
    """Igual que ReviewOut pero incluyendo el estado de moderación, solo para /admin."""

    is_published: bool


class ReviewPublishUpdate(BaseModel):
    is_published: bool


class PushSubscriptionKeys(BaseModel):
    p256dh: str = Field(min_length=1, max_length=255)
    auth: str = Field(min_length=1, max_length=255)


class PushSubscriptionCreate(BaseModel):
    """Misma forma que devuelve `PushSubscription.toJSON()` en el navegador, para poder enviarla
    tal cual desde el frontend (ver frontend/app/(es)/admin/usePushNotifications.ts)."""

    endpoint: str = Field(min_length=1, max_length=2000)
    keys: PushSubscriptionKeys


class PushUnsubscribe(BaseModel):
    endpoint: str = Field(min_length=1, max_length=2000)


# --- ERP (Fase 2 y 3 de docs/roadmap.md) ---


class CustomerCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    phone: str = Field(min_length=1, max_length=30)
    email: EmailStr | None = None
    dni: str | None = Field(default=None, max_length=20)
    address: str | None = Field(default=None, max_length=500)
    notes: str | None = Field(default=None, max_length=1000)


class CustomerOut(CustomerCreate):
    id: int
    created_at: datetime

    model_config = {"from_attributes": True}


class CustomerUpdate(BaseModel):
    """Edición desde /admin o desde el expediente del conductor: cualquier campo es opcional,
    solo se actualiza lo que se envíe (ver update_customer en crud.py)."""

    name: str | None = Field(default=None, min_length=1, max_length=120)
    phone: str | None = Field(default=None, min_length=1, max_length=30)
    email: EmailStr | None = None
    dni: str | None = Field(default=None, max_length=20)
    address: str | None = Field(default=None, max_length=500)
    notes: str | None = Field(default=None, max_length=1000)


class VehicleCreate(BaseModel):
    customer_id: int
    vehicle_type: VehicleType
    brand: str | None = Field(default=None, max_length=80)
    model: str | None = Field(default=None, max_length=80)
    plate: str | None = Field(default=None, max_length=20)
    color: str | None = Field(default=None, max_length=40)
    mileage_km: int | None = Field(default=None, ge=0)
    weight_kg: int | None = Field(default=None, gt=0)
    length_m: float | None = Field(default=None, gt=0)
    # El seguro va con el vehículo, no con el servicio: ver docs/decisions.md.
    insurance_company: str | None = Field(default=None, max_length=120)
    insurance_policy_number: str | None = Field(default=None, max_length=60)


class VehicleOut(VehicleCreate):
    id: int
    created_at: datetime

    model_config = {"from_attributes": True}


class VehicleUpdate(BaseModel):
    """Edición desde /admin o desde el expediente del conductor: cualquier campo es opcional."""

    vehicle_type: VehicleType | None = None
    brand: str | None = Field(default=None, max_length=80)
    model: str | None = Field(default=None, max_length=80)
    plate: str | None = Field(default=None, max_length=20)
    color: str | None = Field(default=None, max_length=40)
    mileage_km: int | None = Field(default=None, ge=0)
    weight_kg: int | None = Field(default=None, gt=0)
    length_m: float | None = Field(default=None, gt=0)
    insurance_company: str | None = Field(default=None, max_length=120)
    insurance_policy_number: str | None = Field(default=None, max_length=60)


class DriverCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    phone: str = Field(min_length=1, max_length=30)


class DriverOut(BaseModel):
    id: int
    name: str
    phone: str
    is_active: bool
    created_at: datetime

    model_config = {"from_attributes": True}


class DriverActiveUpdate(BaseModel):
    is_active: bool


class CustomerBrief(BaseModel):
    id: int
    name: str
    phone: str
    dni: str | None
    address: str | None

    model_config = {"from_attributes": True}


class VehicleBrief(BaseModel):
    id: int
    vehicle_type: str
    brand: str | None
    model: str | None
    plate: str | None
    color: str | None
    mileage_km: int | None
    insurance_company: str | None
    insurance_policy_number: str | None

    model_config = {"from_attributes": True}


class DriverBrief(BaseModel):
    id: int
    name: str
    phone: str

    model_config = {"from_attributes": True}


class ServiceCreate(BaseModel):
    customer_id: int
    vehicle_id: int | None = None
    service_type: ServiceType
    pickup_location: str = Field(min_length=1, max_length=500)
    delivery_location: str | None = Field(default=None, max_length=500)
    price: float | None = Field(default=None, ge=0)
    notes: str | None = Field(default=None, max_length=1000)


class ServiceUpdate(BaseModel):
    """Edición desde /admin o desde el expediente del conductor ("Mis servicios"): reasignar
    conductor/vehículo, cambiar estado, y todos los apartados del parte de servicio. Cualquier
    campo es opcional, solo se actualiza lo que se envíe (ver update_service en crud.py)."""

    vehicle_id: int | None = None
    driver_id: int | None = None
    status: ServiceStatus | None = None
    service_type: ServiceType | None = None
    scheduled_at: datetime | None = None
    pickup_location: str | None = Field(default=None, min_length=1, max_length=500)
    delivery_location: str | None = Field(default=None, max_length=500)
    price: float | None = Field(default=None, ge=0)
    notes: str | None = Field(default=None, max_length=1000)
    # PNG en base64 de un canvas de firma: unas pocas decenas de KB en un caso normal. El límite
    # evita que una petición mal formada o maliciosa mande una cadena arbitrariamente grande
    # (docs/pre_launch_audit.md, punto 🟡 #5).
    signature: str | None = Field(default=None, max_length=1_000_000)

    # Seguro propio de este aviso (compañía/póliza viven en el vehículo, ver VehicleUpdate).
    claim_number: str | None = Field(default=None, max_length=60)
    insurance_notes: str | None = Field(default=None, max_length=1000)

    payment_method: PaymentMethod | None = None

    # Estado inicial del vehículo y daños visibles.
    initial_conditions: list[InitialCondition] | None = None
    initial_conditions_notes: str | None = Field(default=None, max_length=1000)
    damages: list[DamageArea] | None = None
    damages_notes: str | None = Field(default=None, max_length=1000)

    # Horarios de campo.
    arrival_time: datetime | None = None
    start_time: datetime | None = None
    end_time: datetime | None = None

    final_notes: str | None = Field(default=None, max_length=2000)


class ServiceOut(BaseModel):
    id: int
    service_type: str
    status: ServiceStatus
    scheduled_at: datetime
    pickup_location: str
    delivery_location: str | None
    price: float | None
    notes: str | None
    signature: str | None
    contact_message_id: int | None
    claim_number: str | None
    insurance_notes: str | None
    payment_method: PaymentMethod | None
    initial_conditions: list[str]
    initial_conditions_notes: str | None
    damages: list[str]
    damages_notes: str | None
    arrival_time: datetime | None
    start_time: datetime | None
    end_time: datetime | None
    final_notes: str | None
    created_at: datetime
    updated_at: datetime
    customer: CustomerBrief
    vehicle: VehicleBrief | None
    driver: DriverBrief | None

    model_config = {"from_attributes": True}


class ServiceFromContactMessage(BaseModel):
    """Datos que faltan para convertir un ContactMessage en un Service (el resto ya está en el mensaje)."""

    price: float | None = Field(default=None, ge=0)


class DocumentOut(BaseModel):
    id: int
    service_id: int
    doc_type: Literal["document", "photo"]
    original_filename: str
    stored_filename: str
    uploaded_at: datetime

    model_config = {"from_attributes": True}


class InvoiceCreate(BaseModel):
    service_id: int
    amount: float = Field(gt=0)


class InvoiceOut(BaseModel):
    id: int
    service_id: int
    invoice_number: str
    amount: float
    is_paid: bool
    issued_at: datetime
    paid_at: datetime | None

    model_config = {"from_attributes": True}


class InvoicePaidUpdate(BaseModel):
    is_paid: bool


class StatsOut(BaseModel):
    customers_total: int
    drivers_total: int
    services_by_status: dict[str, int]
    revenue_paid: float
    revenue_pending: float
