import re
from datetime import datetime, timezone
from zoneinfo import ZoneInfo

from sqlalchemy import func, select
from sqlalchemy.orm import Session, joinedload

from app import models, schemas

# El formulario público de contacto no tiene un campo de "entrega" propio: para transporte de
# vehículos, ContactForm.tsx mete origen y destino en el único campo `location` con este formato
# (ver frontend/app/components/ContactForm.tsx). Al convertir el mensaje en un Service, que sí separa
# pickup_location/delivery_location, se deshace ese empaquetado en vez de volcarlo entero en
# pickup_location (si no, el conductor ve las dos direcciones juntas en el cajetín de recogida).
_TRANSPORT_LOCATION_RE = re.compile(r"^Recogida: (?P<pickup>.*) \| Entrega: (?P<delivery>.*)$", re.DOTALL)

# Las facturas se numeran por año natural en España. El servidor trabaja en UTC, que va una hora
# por detrás en invierno: entre las 00:00 y la 01:00 del 1 de enero (hora española), el año UTC
# todavía es el anterior.
_SPAIN_TIMEZONE = ZoneInfo("Europe/Madrid")


def _split_transport_location(location: str) -> tuple[str, str | None]:
    match = _TRANSPORT_LOCATION_RE.match(location)
    if not match:
        return location, None
    return match.group("pickup"), match.group("delivery")


def create_contact_message(db: Session, data: schemas.ContactMessageCreate) -> models.ContactMessage:
    message = models.ContactMessage(**data.model_dump())
    db.add(message)
    db.commit()
    db.refresh(message)
    return message


def create_review(db: Session, data: schemas.ReviewCreate) -> models.Review:
    review = models.Review(**data.model_dump())
    db.add(review)
    db.commit()
    db.refresh(review)
    return review


def get_published_reviews(db: Session) -> list[models.Review]:
    stmt = (
        select(models.Review)
        .where(models.Review.is_published.is_(True))
        .order_by(models.Review.created_at.desc())
    )
    return list(db.scalars(stmt))


def get_all_contact_messages(db: Session) -> list[models.ContactMessage]:
    stmt = select(models.ContactMessage).order_by(models.ContactMessage.created_at.desc())
    return list(db.scalars(stmt))


def get_all_reviews(db: Session) -> list[models.Review]:
    stmt = select(models.Review).order_by(models.Review.created_at.desc())
    return list(db.scalars(stmt))


def set_review_published(db: Session, review_id: int, is_published: bool) -> models.Review | None:
    review = db.get(models.Review, review_id)
    if review is None:
        return None
    review.is_published = is_published
    db.commit()
    db.refresh(review)
    return review


def delete_review(db: Session, review_id: int) -> bool:
    review = db.get(models.Review, review_id)
    if review is None:
        return False
    db.delete(review)
    db.commit()
    return True


def delete_contact_message(db: Session, message_id: int) -> bool:
    message = db.get(models.ContactMessage, message_id)
    if message is None:
        return False
    db.delete(message)
    db.commit()
    return True


# Push subscriptions (Fase 4, ver docs/roadmap.md)

def upsert_push_subscription(db: Session, data: schemas.PushSubscriptionCreate) -> models.PushSubscription:
    """Guarda una suscripción, o la actualiza si ese endpoint ya estaba registrado (el navegador
    puede rotar las claves de una suscripción existente sin cambiar el endpoint)."""
    subscription = db.scalar(
        select(models.PushSubscription).where(models.PushSubscription.endpoint == data.endpoint)
    )
    if subscription is None:
        subscription = models.PushSubscription(endpoint=data.endpoint, p256dh=data.keys.p256dh, auth=data.keys.auth)
        db.add(subscription)
    else:
        subscription.p256dh = data.keys.p256dh
        subscription.auth = data.keys.auth
    db.commit()
    db.refresh(subscription)
    return subscription


def delete_push_subscription_by_endpoint(db: Session, endpoint: str) -> None:
    db.query(models.PushSubscription).filter(models.PushSubscription.endpoint == endpoint).delete()
    db.commit()


def get_all_push_subscriptions(db: Session) -> list[models.PushSubscription]:
    return list(db.scalars(select(models.PushSubscription)))


# --- ERP (Fase 2 y 3 de docs/roadmap.md) ---


# Customers

def create_customer(db: Session, data: schemas.CustomerCreate) -> models.Customer:
    customer = models.Customer(**data.model_dump())
    db.add(customer)
    db.commit()
    db.refresh(customer)
    return customer


def get_all_customers(db: Session) -> list[models.Customer]:
    stmt = select(models.Customer).order_by(models.Customer.name)
    return list(db.scalars(stmt))


def update_customer(db: Session, customer_id: int, data: schemas.CustomerUpdate) -> models.Customer | None:
    customer = db.get(models.Customer, customer_id)
    if customer is None:
        return None
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(customer, field, value)
    db.commit()
    db.refresh(customer)
    return customer


def delete_customer(db: Session, customer_id: int) -> bool:
    customer = db.get(models.Customer, customer_id)
    if customer is None:
        return False
    db.delete(customer)
    db.commit()
    return True


# Vehicles

def create_vehicle(db: Session, data: schemas.VehicleCreate) -> models.Vehicle:
    vehicle = models.Vehicle(**data.model_dump())
    db.add(vehicle)
    db.commit()
    db.refresh(vehicle)
    return vehicle


def get_all_vehicles(db: Session) -> list[models.Vehicle]:
    stmt = select(models.Vehicle).order_by(models.Vehicle.created_at.desc())
    return list(db.scalars(stmt))


def update_vehicle(db: Session, vehicle_id: int, data: schemas.VehicleUpdate) -> models.Vehicle | None:
    vehicle = db.get(models.Vehicle, vehicle_id)
    if vehicle is None:
        return None
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(vehicle, field, value)
    db.commit()
    db.refresh(vehicle)
    return vehicle


def delete_vehicle(db: Session, vehicle_id: int) -> bool:
    vehicle = db.get(models.Vehicle, vehicle_id)
    if vehicle is None:
        return False
    db.delete(vehicle)
    db.commit()
    return True


# Drivers

def create_driver(db: Session, data: schemas.DriverCreate) -> models.Driver:
    driver = models.Driver(name=data.name, phone=data.phone)
    db.add(driver)
    db.commit()
    db.refresh(driver)
    return driver


def get_all_drivers(db: Session) -> list[models.Driver]:
    stmt = select(models.Driver).order_by(models.Driver.name)
    return list(db.scalars(stmt))


def set_driver_active(db: Session, driver_id: int, is_active: bool) -> models.Driver | None:
    driver = db.get(models.Driver, driver_id)
    if driver is None:
        return None
    driver.is_active = is_active
    db.commit()
    db.refresh(driver)
    return driver


def delete_driver(db: Session, driver_id: int) -> bool:
    driver = db.get(models.Driver, driver_id)
    if driver is None:
        return False
    db.delete(driver)
    db.commit()
    return True


# Services

def _service_query():
    return select(models.Service).options(
        joinedload(models.Service.customer),
        joinedload(models.Service.vehicle),
        joinedload(models.Service.driver),
    )


def _sole_active_driver_id(db: Session) -> int | None:
    """Si hay exactamente un conductor activo (el caso normal de esta empresa: 1 camión, 1
    conductor), los servicios nuevos se le asignan solos en vez de obligar a elegirlo a mano."""
    drivers = list(db.scalars(select(models.Driver).where(models.Driver.is_active.is_(True))))
    return drivers[0].id if len(drivers) == 1 else None


def create_service(db: Session, data: schemas.ServiceCreate) -> models.Service:
    service = models.Service(**data.model_dump())
    auto_driver_id = _sole_active_driver_id(db)
    if auto_driver_id is not None:
        service.driver_id = auto_driver_id
        service.status = "assigned"
    db.add(service)
    db.commit()
    return db.scalar(_service_query().where(models.Service.id == service.id))


def create_service_from_contact_message(
    db: Session, message_id: int, data: schemas.ServiceFromContactMessage
) -> models.Service | None:
    """Convierte un ContactMessage ya recibido en un Customer + Service reales, sin volver a
    teclear lo que el cliente ya escribió en la web (docs/current_state.md, "conectar formularios")."""
    message = db.get(models.ContactMessage, message_id)
    if message is None:
        return None

    customer = db.scalar(select(models.Customer).where(models.Customer.phone == message.phone))
    if customer is None:
        customer = models.Customer(name=message.name, phone=message.phone, email=message.email)
        db.add(customer)
        db.flush()  # asigna customer.id sin cerrar la transacción, para poder usarlo abajo

    pickup_location, delivery_location = _split_transport_location(message.location)
    service = models.Service(
        customer_id=customer.id,
        contact_message_id=message.id,
        service_type=message.service_type,
        pickup_location=pickup_location,
        delivery_location=delivery_location,
        price=data.price,
    )
    auto_driver_id = _sole_active_driver_id(db)
    if auto_driver_id is not None:
        service.driver_id = auto_driver_id
        service.status = "assigned"
    db.add(service)
    db.commit()
    db.refresh(service)
    return db.scalar(_service_query().where(models.Service.id == service.id))


def get_all_services(db: Session) -> list[models.Service]:
    stmt = _service_query().order_by(models.Service.created_at.desc())
    return list(db.scalars(stmt).unique())


def update_service(db: Session, service_id: int, data: schemas.ServiceUpdate) -> models.Service | None:
    service = db.get(models.Service, service_id)
    if service is None:
        return None

    updates = data.model_dump(exclude_unset=True)
    # Asignar un conductor a un servicio pendiente lo pasa automáticamente a "assigned",
    # salvo que el propio PATCH ya indique otro estado explícitamente.
    if updates.get("driver_id") is not None and service.status == "pending" and "status" not in updates:
        service.status = "assigned"
    # Completar un servicio registra la hora de finalización sola, salvo que el propio PATCH
    # ya la incluya explícitamente (el conductor puede corregirla a mano).
    if updates.get("status") == "completed" and "end_time" not in updates:
        service.end_time = datetime.now(timezone.utc)
    for field, value in updates.items():
        setattr(service, field, value)

    db.commit()
    db.refresh(service)
    return db.scalar(_service_query().where(models.Service.id == service.id))


def delete_service(db: Session, service_id: int) -> list[str] | None:
    """Borra el servicio y devuelve los nombres de archivo de sus documentos/fotos en disco,
    para que el router los borre también (si no, quedan huérfanos en `uploads/`)."""
    service = db.get(models.Service, service_id)
    if service is None:
        return None
    stored_filenames = [document.stored_filename for document in service.documents]
    db.delete(service)
    db.commit()
    return stored_filenames


# Documents

def create_document(
    db: Session, service_id: int, doc_type: str, original_filename: str, stored_filename: str
) -> models.Document:
    document = models.Document(
        service_id=service_id,
        doc_type=doc_type,
        original_filename=original_filename,
        stored_filename=stored_filename,
    )
    db.add(document)
    db.commit()
    db.refresh(document)
    return document


def get_documents_for_service(db: Session, service_id: int) -> list[models.Document]:
    stmt = select(models.Document).where(models.Document.service_id == service_id).order_by(
        models.Document.uploaded_at.desc()
    )
    return list(db.scalars(stmt))


def delete_document(db: Session, document_id: int) -> str | None:
    """Borra la fila y devuelve el nombre de archivo en disco, para que el router borre también el fichero."""
    document = db.get(models.Document, document_id)
    if document is None:
        return None
    stored_filename = document.stored_filename
    db.delete(document)
    db.commit()
    return stored_filename


# Invoices

def create_invoice(db: Session, data: schemas.InvoiceCreate) -> models.Invoice | None:
    service = db.get(models.Service, data.service_id)
    if service is None or service.invoice is not None:
        return None

    # Basado en el número más alto ya emitido este año, no en cuántas facturas quedan (docs/
    # pre_launch_audit.md, punto 🔴 #3): contar filas hacía que borrar una factura reutilizara un
    # número ya emitido en la siguiente, algo inaceptable para la numeración fiscal en España.
    year = datetime.now(_SPAIN_TIMEZONE).year
    prefix = f"{year}-"
    last_invoice_number = db.scalar(
        select(models.Invoice.invoice_number)
        .where(models.Invoice.invoice_number.like(f"{prefix}%"))
        .order_by(models.Invoice.invoice_number.desc())
        .limit(1)
    )
    next_sequence = int(last_invoice_number.removeprefix(prefix)) + 1 if last_invoice_number else 1
    invoice_number = f"{prefix}{next_sequence:04d}"

    invoice = models.Invoice(service_id=data.service_id, invoice_number=invoice_number, amount=data.amount)
    db.add(invoice)
    db.commit()
    db.refresh(invoice)
    return invoice


def get_all_invoices(db: Session) -> list[models.Invoice]:
    stmt = select(models.Invoice).order_by(models.Invoice.issued_at.desc())
    return list(db.scalars(stmt))


def set_invoice_paid(db: Session, invoice_id: int, is_paid: bool) -> models.Invoice | None:
    invoice = db.get(models.Invoice, invoice_id)
    if invoice is None:
        return None
    invoice.is_paid = is_paid
    invoice.paid_at = datetime.now(timezone.utc) if is_paid else None
    db.commit()
    db.refresh(invoice)
    return invoice


def delete_invoice(db: Session, invoice_id: int) -> bool:
    invoice = db.get(models.Invoice, invoice_id)
    if invoice is None:
        return False
    db.delete(invoice)
    db.commit()
    return True


# Stats

def get_stats(db: Session) -> schemas.StatsOut:
    customers_total = db.scalar(select(func.count()).select_from(models.Customer)) or 0
    drivers_total = db.scalar(select(func.count()).select_from(models.Driver)) or 0

    status_rows = db.execute(select(models.Service.status, func.count()).group_by(models.Service.status)).all()
    services_by_status = {status_value: count for status_value, count in status_rows}

    revenue_paid = db.scalar(
        select(func.coalesce(func.sum(models.Invoice.amount), 0)).where(models.Invoice.is_paid.is_(True))
    ) or 0
    revenue_pending = db.scalar(
        select(func.coalesce(func.sum(models.Invoice.amount), 0)).where(models.Invoice.is_paid.is_(False))
    ) or 0

    return schemas.StatsOut(
        customers_total=customers_total,
        drivers_total=drivers_total,
        services_by_status=services_by_status,
        revenue_paid=float(revenue_paid),
        revenue_pending=float(revenue_pending),
    )
