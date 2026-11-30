from sqlalchemy import select
from app.databases import session as SessionDB
from app.modules.auth.models import user as User
from app.modules.auth.sessions import read_token
from app.socket_manager import sio
from .models import ConversationParticipant
from .service import ConversationService, MessageService, notify_user


active_connections: dict[int, set[str]] = {} # user_id -> set of socket session IDs

sid_to_user_id: dict[str, int] = {} # socket session ID -> user_id


# ── CHANGED: socket auth now uses the Stack A access token (Bearer/JWT) ──
# The token arrives in the Socket.IO handshake `auth` payload, or as a
# `?token=...` query parameter fallback on the websocket/polling transport.
@sio.on("connect")
async def connect(sid, environ, auth: dict | None = None):
    token = None
    if auth and isinstance(auth, dict):
        token = auth.get("token")
    if not token:
        qs = environ.get("QUERY_STRING", "")
        for part in qs.split("&"):
            if part.startswith("token"):
                token = part.split("=", 1)[1]
    if not token:
        return False
    user_id = read_token(token)

    if user_id is None:
        return False

    db = SessionDB()
    try:
        u = db.get(User, user_id)
        if not u:
            return False
    finally:
        db.close()
    sid_to_user_id[sid] = user_id
    if user_id not in active_connections:
        active_connections[user_id] = set()
    active_connections[user_id].add(sid)
    await sio.enter_room(sid, f"user_{user_id}")


@sio.on("disconnect")
async def disconnect(sid: str):
    user_id = sid_to_user_id.pop(sid, None)
    if user_id and user_id in active_connections:
        active_connections[user_id].discard(sid)
        if not active_connections[user_id]:
            del active_connections[user_id]
    print(f"[Socket] User {user_id} disconnected (sid: {sid})")

@sio.on("conversation:join")
async def join_conversation(sid: str, data: dict):
    user_id = sid_to_user_id.get(sid)
    if not user_id:
        return
    conversation_id = data.get("conversation_id")
    if not conversation_id:
        return
    db = SessionDB()
    try:
        if not ConversationService.is_participant(db, conversation_id, user_id):
            return
    finally:
        db.close()
    room = f"conversation_{conversation_id}"
    await sio.enter_room(sid, room)
    print(f"[Socket] User {user_id} joined room {room}")

@sio.on("conversation:leave")
async def leave_conversation(sid: str, data: dict):
    user_id = sid_to_user_id.get(sid)
    if not user_id:
        return
    conversation_id = data.get("conversation_id")
    if not conversation_id:
        return
    room = f"conversation_{conversation_id}"
    await sio.leave_room(sid, room)
    print(f"[Socket] User {user_id} left room {room}")




@sio.on("message:send")
async def send_message(sid: str, data: dict):
    user_id = sid_to_user_id.get(sid)
    if not user_id:
        return
    conversation_id = data.get("conversation_id")
    content = data.get("content")
    if not conversation_id or not content:
        return
    db = SessionDB()
    try:
        if not ConversationService.is_participant(db, conversation_id, user_id):
            return
        message = MessageService.create(db, conversation_id, user_id, content)
        room = f"conversation_{conversation_id}"
        sender = db.get(User, user_id)

        payload = {
            "id": message.id,
            "conversation_id": message.conversation_id,
            "sender_id": message.sender_id,
            "sender_username": sender.username if sender else None,
            "content": message.content,
            "created_at": message.created_at.isoformat() if message.created_at else None,
            }
        
        await sio.emit("message:new", payload, room=room)
        print(f"[Socket] User {user_id} sent message to room {room}")

        participants = db.scalars(
            select(ConversationParticipant).where(
                ConversationParticipant.conversation_id == conversation_id
            )
        ).all()
        for participant in participants:
            if participant.user_id != user_id:
                await notify_user(db, participant.user_id, f"New message from {sender.username if sender else 'someone'}: {content[:60]}",)
    finally:
        db.close()

@sio.on("typing:start")
async def typing_start(sid: str, data: dict):
    user_id = sid_to_user_id.get(sid)
    conversation_id = data.get("conversation_id")
    if user_id and conversation_id:
        room = f"conversation_{conversation_id}"
        await sio.emit("typing", {"conversation_id": conversation_id, "user_id": user_id, "is_typing": True}, room=room, skip_sid=sid)
        print(f"[Socket] User {user_id} started typing in room {room}")

@sio.on("typing:stop")
async def typing_stop(sid: str, data: dict):
    user_id = sid_to_user_id.get(sid)
    conversation_id = data.get("conversation_id")
    if user_id and conversation_id:
        room = f"conversation_{conversation_id}"
        await sio.emit("typing", {"conversation_id": conversation_id, "user_id": user_id, "is_typing": False}, room=room, skip_sid=sid)
        print(f"[Socket] User {user_id} stopped typing in room {room}")



@sio.on("message:read")
async def message_read(sid: str, data: dict):
    user_id = sid_to_user_id.get(sid)
    conversation_id = data.get("conversation_id") if data else None
    if user_id and conversation_id:
       room = f"conversation_{conversation_id}"
       await sio.emit("unread:update", {"conversation_id": conversation_id, "user_id": user_id}, room=room, skip_sid=sid)
       print(f"[Socket] User {user_id} read messages in room {room}")

            







#[x] connect event
#[x] disconnect event
#[x] conversation:join event
#[x] conversation:leave event
#[x] message:send event
#[x] typing:start event
#[x] typing:stop event
#[x] message:read
