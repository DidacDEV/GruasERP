from datetime import datetime

from sqlalchemy import Boolean, DateTime, ForeignKey, Integer, Numeric, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class ContactMessage(Base):
    """Un envío del formulario de contacto de la web (app/contact)."""

    __tablename__ = "contact_messages"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(120))
    email: Mapped[str] = mapped_column(String(255))
    phone: Mapped[str] = mapped_column(String(30))
    vehicle_type: Mapped[str] = mapped_column(String(50))
    service_type: Mapped[str] = mapped_column(String(50))
    location: Mapped[str] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())


class Review(Base):
    """Una reseña enviada por un cliente. No se muestra en la web hasta ser moderada (is_published)."""

    __tablename__ = "reviews"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    author_name: Mapped[str] = mapped_column(String(120))
    rating: Mapped[int] = mapped_column(Integer)
    comment: Mapped[str] = mapped_column(Text)
    is_published: Mapped[bool] = mapped_column(Boolean, default=False, server_default="false")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())


# --- ERP (Fase 2 y 3 de docs/roadmap.md) ---
#
# Todo lo de abajo es la ampliación del ERP: clientes, vehículos, conductores y los servicios
# (trabajos) que los conectan, más documentos/fotos, firma del conductor y facturación básica.


class Customer(Base):
    """Un cliente de la empresa. Se crea a mano desde /admin o al convertir un mensaje de contacto."""

    __tablename__ = "customers"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(120))
    phone: Mapped[str] = mapped_column(String(30))
    email: Mapped[str | None] = mapped_column(String(255), nullable=True)
    notes: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    # passive_deletes=True: al borrar un Customer, dejamos que la BD aplique el ON DELETE CASCADE
    # de la foreign key (ver migración) en vez de que SQLAlchemy intente poner customer_id a NULL,
    # lo cual fallaría porque esa columna es NOT NULL.
    vehicles: Mapped[list["Vehicle"]] = relationship(back_populates="customer", passive_deletes=True)
    services: Mapped[list["Service"]] = relationship(back_populates="customer", passive_deletes=True)


class Vehicle(Base):
    """El vehículo de un cliente sobre el que se presta un servicio (no el camión de la empresa)."""

    __tablename__ = "vehicles"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id", ondelete="CASCADE"))
    vehicle_type: Mapped[str] = mapped_column(String(50))
    brand: Mapped[str | None] = mapped_column(String(80), nullable=True)
    model: Mapped[str | None] = mapped_column(String(80), nullable=True)
    plate: Mapped[str | None] = mapped_column(String(20), nullable=True)
    weight_kg: Mapped[int | None] = mapped_column(Integer, nullable=True)
    length_m: Mapped[float | None] = mapped_column(Numeric(4, 2), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    customer: Mapped["Customer"] = relationship(back_populates="vehicles")


class Driver(Base):
    """Un conductor. No tiene login propio: en una empresa de 1 camión el conductor y el
    administrador son la misma persona, así que todo se gestiona desde /admin (ver
    docs/decisions.md, "Panel único"). Esta tabla solo registra quién es, para poder asignarle
    servicios."""

    __tablename__ = "drivers"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(120))
    phone: Mapped[str] = mapped_column(String(30))
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, server_default="true")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())


class Service(Base):
    """Un servicio (trabajo): la entidad central del ERP.

    Puede nacer directamente en /admin o a partir de un ContactMessage ya recibido por la web
    (contact_message_id), para no volver a teclear los datos que el cliente ya envió.
    """

    __tablename__ = "services"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id", ondelete="CASCADE"))
    vehicle_id: Mapped[int | None] = mapped_column(ForeignKey("vehicles.id", ondelete="SET NULL"), nullable=True)
    driver_id: Mapped[int | None] = mapped_column(ForeignKey("drivers.id", ondelete="SET NULL"), nullable=True)
    contact_message_id: Mapped[int | None] = mapped_column(
        ForeignKey("contact_messages.id", ondelete="SET NULL"), nullable=True
    )

    service_type: Mapped[str] = mapped_column(String(50))
    status: Mapped[str] = mapped_column(String(20), default="pending", server_default="pending")
    pickup_location: Mapped[str] = mapped_column(Text)
    delivery_location: Mapped[str | None] = mapped_column(Text, nullable=True)
    price: Mapped[float | None] = mapped_column(Numeric(8, 2), nullable=True)
    notes: Mapped[str | None] = mapped_column(Text, nullable=True)
    signature: Mapped[str | None] = mapped_column(Text, nullable=True)  # PNG en base64, firmada por el cliente

    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )

    customer: Mapped["Customer"] = relationship(back_populates="services")
    vehicle: Mapped["Vehicle | None"] = relationship()
    driver: Mapped["Driver | None"] = relationship()
    documents: Mapped[list["Document"]] = relationship(back_populates="service", cascade="all, delete-orphan")
    invoice: Mapped["Invoice | None"] = relationship(back_populates="service", cascade="all, delete-orphan")


class Document(Base):
    """Un archivo adjunto a un servicio: documentación o una foto del conductor (doc_type)."""

    __tablename__ = "documents"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    service_id: Mapped[int] = mapped_column(ForeignKey("services.id", ondelete="CASCADE"))
    doc_type: Mapped[str] = mapped_column(String(20))  # "document" | "photo"
    original_filename: Mapped[str] = mapped_column(String(255))
    stored_filename: Mapped[str] = mapped_column(String(255), unique=True)
    uploaded_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    service: Mapped["Service"] = relationship(back_populates="documents")


class Invoice(Base):
    """Factura sencilla de un servicio (una por servicio, sin generación de PDF)."""

    __tablename__ = "invoices"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    service_id: Mapped[int] = mapped_column(ForeignKey("services.id", ondelete="CASCADE"), unique=True)
    invoice_number: Mapped[str] = mapped_column(String(30), unique=True)
    amount: Mapped[float] = mapped_column(Numeric(8, 2))
    is_paid: Mapped[bool] = mapped_column(Boolean, default=False, server_default="false")
    issued_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    paid_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)

    service: Mapped["Service"] = relationship(back_populates="invoice")
