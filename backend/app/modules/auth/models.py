# define the shape of data returned by an API.
from ...databases import Base
from sqlalchemy.orm import mapped_column, Mapped, relationship, column_property
from pydantic import BaseModel, Field, EmailStr, field_validator, AfterValidator
from datetime import datetime, timezone
from typing import Annotated
from sqlalchemy import String, DateTime, ForeignKey, UniqueConstraint, func, select


class user(Base):
    __tablename__ = "USERS"
    id: Mapped[int] = mapped_column(primary_key=True)
    token: Mapped[int] = mapped_column(default=0, nullable=False)
    username: Mapped[str] = mapped_column(String(20), unique=True)
    email: Mapped[str] = mapped_column(String(255), unique=True)
    password: Mapped[str] = mapped_column(String(255))
    created_at: Mapped[datetime] = mapped_column( DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), nullable=False)
    # edited_at: Mapped[datetime] = mapped_column( DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), nullable=True)
    edited_at: Mapped[datetime | None] = mapped_column( DateTime(timezone=True), onupdate=lambda: datetime.now(timezone.utc), nullable=True)
    posts: Mapped[list["Post"]] = relationship(back_populates="author", cascade="all, delete-orphan",)
    google_id: Mapped[str | None] = mapped_column(String(255), unique=True, nullable=True)
    avatar_url: Mapped[str | None] = mapped_column(String(500), nullable=True)





# In SQLAlchemy, CASCADE means that when a record in one table is deleted, the related records in another table are automatically deleted too.
# ondelete="CASCADE" — deleting a user removes their pending reset; otherwise the FK blocks the delete.
class ResetPassword(Base):
    __tablename__ = "Reset_Pass"
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("USERS.id", ondelete="CASCADE"), unique=True)
    hashed: Mapped[str] = mapped_column(String(255)) 
    expires_at: Mapped[datetime] = mapped_column( DateTime(timezone=True), index=True)
    attempts: Mapped[int] = mapped_column(default=0)