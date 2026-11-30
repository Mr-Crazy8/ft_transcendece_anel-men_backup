import os
from itsdangerous import BadSignature, SignatureExpired, URLSafeTimedSerializer
from dotenv import load_dotenv
from fastapi import Response, Cookie, Depends, HTTPException, status, Header
from sqlalchemy.orm import Session
# from fastapi import HTTPException
# from fastapi import status
from schemas import user
from databases import get_db, session as SessionLocal
from l_env import SECRET_KEY, COOKIE_SECURE
from modules.auth.tokens import decode_token, ac_token

def read_token(token: str) -> tuple[int, int] | None:
    payload = decode_token(token, "access")
    if payload is None:
        return None
    uid = int(payload["sub"])
    tv = payload["tv"]
    db = SessionLocal()
    try:
        db_user = db.get(user, uid)
        if db_user is None or db_user.token != tv:
            return None
        return uid
    finally:
        db.close()

def get_current_user(authorization: str | None = Header(None), db: Session = Depends(get_db)) -> user:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Not authenticated")
    token = authorization.removeprefix("Bearer ")
    payload = decode_token(token, "access")
    if payload is None:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
    uid = int(payload["sub"])
    tv = payload["tv"]
    db_user = db.get(user, uid)
    if db_user is None:
        raise HTTPException(status_code=401, detail="User no longer exists")
    if db_user.token != tv:
        raise HTTPException(status_code=401, detail="Session revoked")
    return db_user

def delete_session(response: Response) -> None:
   response.delete_cookie("refresh", path="/auth/refresh", secure=COOKIE_SECURE, httponly=True, samesite="lax")
   
def set_refresh_cookie_simple(resp, user_id: int, token_v: int) -> None:
    resp.set_cookie("refresh", ac_token(user_id, token_v, cr=False), max_age=60 * 60 * 24*2, httponly=True, secure=COOKIE_SECURE, samesite="lax", path="/auth/refresh")
