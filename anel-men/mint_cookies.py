#!/usr/bin/env python3
"""
mint_cookies.py – Register two test users (alice & bob) and write their
Session cookies to alice_cookie.txt and bob_cookie.txt.

Run it once in the backend directory (or any place where the FastAPI app
is importable) before running user_a.py / user_b.py.
"""
import json, sys, base64
from pathlib import Path
from fastapi.testclient import TestClient
from app.main import app as fastapi_app
from app.database import Base, engine
from app.modules.auth.sessions import create_session, authenticate
from sqlmodel import select
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding, asym_utils

# make sure tables exist
Base.metadata.create_all(bind=engine)

usernames = ["alice", "bob"]
passwords = ["password123"] * 2

cookies = {}

for name, pw in zip(usernames, passwords):
    with TestClient(fastapi_app) as client:
        # ask for public key (RSA used for envelope)
        pub_resp = client.get("/crypto/public-key")
        pem = pub_resp.text
        pub_key = serialization.load_pem_public_key(pem.encode())

        # encrypt credentials with OAEP-SHA256
        payload = json.dumps({"username": name, "password": pw}).encode()
        envelope = pub_key.encrypt(
            payload,
            asym_utils.OAEP(
                mgf=asym_utils.MGF1(algorithm=hashes.SHA256()),
                algorithm=hashes.SHA256(),
                label=None,
            ),
        )
        blob = base64.b64encode(envelope).decode()

        # register
        reg = client.post("/auth/register", json={"blob": blob})
        print(f"[mint] {name} registration status: {reg.status_code}")

        # login with same blob
        login_resp = client.post("/auth/login", json={"blob": blob})
        print(f"[mint] {name} login status: {login_resp.status_code}")
        session_cookie = client.cookies.get("Session")
        cookies[name] = session_cookie

    # persist per user
    with open(f"{name}_cookie.txt", "w") as f:
        f.write(cookies[name])

print("\n✅ Cookies written:")
print(f"  ALICE → alice_cookie.txt")
print(f"  BOB   → bob_cookie.txt")