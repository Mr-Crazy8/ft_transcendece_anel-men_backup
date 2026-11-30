from typing import Annotated

from pydantic import AfterValidator, BaseModel, EmailStr, Field, field_validator

Email = Annotated[EmailStr, AfterValidator(str.lower)]


class user_create(BaseModel):
    username: str = Field(min_length=3, pattern=r"^\S(?:.*\S)?$", max_length=20)
    email: Email
    password: str = Field(min_length=8, max_length=72)

    @field_validator("password")
    @classmethod
    def c(cls, v: str) -> str:
        if len(v.encode()) > 72:
            raise ValueError("Password is too long")
        return v


class update_username(BaseModel):
    username: str = Field(min_length=3, pattern=r"^\S(?:.*\S)?$", max_length=20)


class change_pass(BaseModel):
    c_password: str = Field(min_length=8, max_length=72)
    n_password: str = Field(min_length=8, max_length=72)

    @field_validator("n_password", "c_password")
    @classmethod
    def c(cls, v: str) -> str:
        if len(v.encode()) > 72:
            raise ValueError("Password is too long")
        return v


class reset(BaseModel):
    email: Email
    password: str = Field(min_length=8, max_length=72)
    code: str = Field(pattern=r"^\d{6}$")

    @field_validator("password")
    @classmethod
    def c(cls, v: str) -> str:
        if len(v.encode()) > 72:
            raise ValueError("Password is too long")
        return v


class verify_one_code(BaseModel):
    email: Email
    code: str = Field(pattern=r"^\d{6}$")


class send_m(BaseModel):
    email: Email


class deletes(BaseModel):
    password: str = Field(min_length=8, max_length=72)

    @field_validator("password")
    @classmethod
    def c(cls, v: str) -> str:
        if len(v.encode()) > 72:
            raise ValueError("Password is too long")
        return v


class user_login(BaseModel):
    email: Email
    password: str = Field(min_length=8, max_length=72)

    @field_validator("password")
    @classmethod
    def c(cls, v: str) -> str:
        if len(v.encode()) > 72:
            raise ValueError("Password is too long")
        return v
