
from pydantic import BaseModel, Field, field_validator
from datetime import datetime


class post_create(BaseModel):
    content: str = Field(min_length=10, max_length=5000)

    @field_validator("content")
    @classmethod
    def _strip_and_check(cls, v: str) -> str:
        v = v.strip()
        if len(v) < 10:
            raise ValueError("Content must be at least 10 characters")
        return v

class post_update(BaseModel):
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
    model_config = {"from_attributes": True}

