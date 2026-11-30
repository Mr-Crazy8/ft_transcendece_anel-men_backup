#!/usr/bin/env python3
"""
user_a.py – Chat participant A
--------------------------------
Prerequisites:
    python mint_cookies.py        # creates alice_cookie.txt

Usage:
    python user_a.py
"""

import sys
import time
import threading
from pathlib import Path

# ------------------------------------------------------------------
# 1️⃣ Load the Session cookie for user A
# ------------------------------------------------------------------
cookie_file = Path("alice_cookie.txt")
if not cookie_file.is_file():
    sys.exit("❌ alice_cookie.txt not found – run mint_cookies.py first.")
session_cookie = cookie_file.read_text().strip()
if not session_cookie:
    sys.exit("❌ Empty cookie in alice_cookie.txt")

# ------------------------------------------------------------------
# 2️⃣ Socket.IO client setup
# ------------------------------------------------------------------
import socketio

client = socketio.Client(logger=False, engineio_logger=False)

# ------------------------------------------------------------------
# 3️⃣ Event handlers
# ------------------------------------------------------------------

@client.event
def on_connect():
    print("\n✅ user_A connected (sid:", client.sid, ")")
    _join_conversation(1)


@client.event
def on_disconnect():
    print("\n❌ user_A disconnected")


@client.event
def message_new(data):
    """Backend emits `message:new`; we rename it to `message_new`."""
    content = data.get("content", "")
    sender  = data.get("sender_username", "?")
    print(f"\n🗣️  [{sender}] {content}", end="")


@client.event
def connect_error(data):
    print("\n❌ connection error:", data)


# ------------------------------------------------------------------
# 4️⃣ Helper: join a conversation room
# ------------------------------------------------------------------
def _join_conversation(conv_id: int):
    deadline = time.time() + 5.0
    while not client.connected:
        if time.time() > deadline:
            print("⚠️  Timeout waiting for connect – giving up join")
            return
        time.sleep(0.1)

    client.emit("conversation:join", {"conversation_id": conv_id})
    print(f"🚀 user_A joins conversation {conv_id}")


# ------------------------------------------------------------------
# 5️⃣ Read lines from stdin and broadcast them
# ------------------------------------------------------------------
def stdin_reader():
    try:
        while True:
            line = input()               # blocks until ENTER
            if not line:
                continue
            client.emit("message:send", {
                "conversation_id": 1,
                "content": line,
            })
            print(f"📤 user_A sent: {line}", end="\r")
    except (KeyboardInterrupt, EOFError):
        pass


# ------------------------------------------------------------------
# 6️⃣ Main entry point
# ------------------------------------------------------------------
if __name__ == "__main__":
    try:
        client.connect(
            "http://localhost:22005/",
            transports="websocket",
            path="/sockets",
        )

        _join_conversation(1)

        # start the stdin thread so we can type messages
        t = threading.Thread(target=stdin_reader, daemon=True)
        t.start()

        # block forever on the socket.io event loop
        client.wait()
    except Exception as e:
        print("\n❌ Unexpected error:", e)
    finally:
        client.disconnect()
        print("\n👋 user_A exiting")