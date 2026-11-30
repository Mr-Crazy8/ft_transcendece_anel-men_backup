# define the shape of data returned by an API.
from databases import Base
from sqlalchemy.orm import mapped_column, Mapped, relationship, column_property
from pydantic import BaseModel, Field, EmailStr, field_validator, AfterValidator
from datetime import datetime, timezone
from typing import Annotated
import bcrypt
from sqlalchemy import String, DateTime, ForeignKey, UniqueConstraint, func, select

from pydantic import BaseModel, Field, field_validator
from datetime import datetime


class post_content(BaseModel):
    content: str = Field(min_length=10, max_length=5000)

    @field_validator("content")
    @classmethod
    def _strip_and_check(cls, v: str) -> str:
        v = v.strip()
        if len(v) < 10:
            raise ValueError("Content must be at least 10 characters")
        return v


class author_public(BaseModel):
    id: int
    username: str
    model_config = {"from_attributes": True}

class post_response(BaseModel):
    id: int
    content: str
    created_at: datetime
    edited_at: datetime | None
    author: author_public
    like_count: int = 0
    comment_count: int = 0
    model_config = {"from_attributes": True}

class like_response(BaseModel):
    liked: bool
    like_count: int

class comment_create(BaseModel):
    content: str = Field(min_length=1, max_length=2000)

    @field_validator("content")
    @classmethod
    def __str_str(cls, v:str) -> str:
        v = v.strip()
        if not v:
            raise ValueError("It's an empty comment")
        return v

class comment_res(BaseModel):
    id: int
    content: str
    created_at: datetime
    author: author_public
    model_config = {"from_attributes": True}

