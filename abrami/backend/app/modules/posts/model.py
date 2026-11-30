from sqlalchemy.orm import mapped_column, Mapped, relationship, column_property
# define the shape of data returned by an API.
from databases import Base
from sqlalchemy.orm import mapped_column, Mapped, relationship, column_property
from pydantic import BaseModel, Field, EmailStr, field_validator, AfterValidator
from datetime import datetime, timezone
from typing import Annotated
import bcrypt
from sqlalchemy import String, DateTime, ForeignKey, UniqueConstraint, func, select


class Post(Base):
    __tablename__ = "POSTS"
    id: Mapped[int] = mapped_column(primary_key=True)
    content: Mapped[str] = mapped_column(String(5000), nullable=False)
    author_id: Mapped[int] = mapped_column(ForeignKey("USERS.id", ondelete="CASCADE"), index=True,)
    created_at: Mapped[datetime] = mapped_column( DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), nullable=False, index=True)
    edited_at: Mapped[datetime | None] = mapped_column( DateTime(timezone=True), onupdate=lambda: datetime.now(timezone.utc), nullable=True)
    likes: Mapped[list["PostLike"]] = relationship(back_populates="post", cascade="all, delete-orphan")
    comments: Mapped[list["Comment"]] = relationship(back_populates="post", cascade="all, delete-orphan")
    author: Mapped["user"] = relationship(back_populates="posts")


class PostLike(Base):
    __tablename__ = "POST_LIKES"
    __table_args__ = (UniqueConstraint("post_id", "user_id", name="uq_post_likes_post_user"),)
    id: Mapped[int] = mapped_column(primary_key=True)
    post_id: Mapped[int] = mapped_column(ForeignKey("POSTS.id", ondelete="CASCADE"),index=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("USERS.id", ondelete="CASCADE"),index=True)
    created_at: Mapped[datetime] = mapped_column( DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), nullable=False, index=True)
    post: Mapped["Post"] = relationship(back_populates="likes")

class Comment(Base):
    __tablename__ = "COMMENTS"

    id: Mapped[int] = mapped_column(primary_key=True)
    post_id: Mapped[int] = mapped_column(ForeignKey("POSTS.id", ondelete="CASCADE"), index=True)
    author_id: Mapped[int] = mapped_column(ForeignKey("USERS.id", ondelete="CASCADE"), index=True,)
    content: Mapped[str] = mapped_column(String(2000), nullable=False)
    created_at: Mapped[datetime] = mapped_column( DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), nullable=False, index=True)
    post: Mapped["Post"] = relationship(back_populates="comments")
    author: Mapped["user"] = relationship()
    

# edit them later
Post.like_count = column_property(select(func.count(PostLike.id)).where(PostLike.post_id == Post.id).correlate_except(PostLike).scalar_subquery())
Post.comment_count = column_property(select(func.count(Comment.id)).where(Comment.post_id == Post.id).correlate_except(Comment).scalar_subquery())
