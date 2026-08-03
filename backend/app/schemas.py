from datetime import datetime
from typing import Literal

from pydantic import BaseModel, EmailStr, Field

# Mismas opciones que los <select> de frontend/app/contact/ContactForm.tsx.
VehicleType = Literal["automovil", "4x4", "moto", "quad", "furgoneta", "maquinaria", "otros"]
ServiceType = Literal[
    "auxilio-en-carretera",
    "arranque-de-bateria",
    "cambio-de-ruedas",
    "transporte-de-vehiculos",
    "baja-de-vehiculos",
]


class ContactMessageCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    phone: str = Field(min_length=1, max_length=30)
    vehicle_type: VehicleType
    service_type: ServiceType
    location: str = Field(min_length=1, max_length=2000)


class ContactMessageOut(ContactMessageCreate):
    id: int
    created_at: datetime

    model_config = {"from_attributes": True}


class ReviewCreate(BaseModel):
    author_name: str = Field(min_length=1, max_length=120)
    rating: int = Field(ge=1, le=5)
    comment: str = Field(min_length=1, max_length=2000)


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
