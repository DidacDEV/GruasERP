from sqlalchemy import select
from sqlalchemy.orm import Session

from app import models, schemas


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
