import socketio
from fastapi import FastAPI 
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded 
from slowapi.util import get_remote_address
from databases import db_init
from socket_manager import sio
from modules.chat import socket_handlers
from modules.chat.router import router as chat_router
from contextlib import asynccontextmanager
from router import router as auth
from modules.posts.router import router as posts
from fastapi.staticfiles import StaticFiles
from pathlib import Path


@asynccontextmanager
async def lifespan(app: FastAPI):
    db_init()
    yield

app = FastAPI(lifespan=lifespan)

limiter = Limiter(key_func=get_remote_address)

app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)
app.include_router(auth)
app.include_router(posts)
app.include_router(chat_router)

UPLOAD_DIR = Path(__file__).parent / "uploads"                               
UPLOAD_AVATAR = UPLOAD_DIR / "avatars"                                       
UPLOAD_AVATAR.mkdir(parents=True, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")
                                                                             
socket_app = socketio.ASGIApp(sio, app, socketio_path="/sockets")
