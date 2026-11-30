# Backend-Frontend Integration Plan

## Context
- **Problem**: The frontend currently uses mock data and needs to connect to the FastAPI backend for full functionality.
- **Goal**: Replace mock data with live API calls for chat and notifications, and integrate real-time Socket.IO communication.
- **Intended Outcome**: A fully functional chat and notification system leveraging backend services, enabling real-time interaction and persistent data.

---

## Backend Requirements & API Endpoints

Based on the backend analysis (`backend/app/main.py`, `backend/app/modules/auth/router.py`, `backend/app/modules/chat/router.py`, `backend/app/socket_manager.py`, `README_files/SOCKET_EVENTS.md`), the existing API endpoints and Socket.IO setup are **sufficient** for the planned frontend integration. No immediate backend changes are required.

### REST Endpoints
- **Authentication (`/auth`, `/users`)**:
  - `POST /auth/login` - Authenticate user (returns session cookie)
  - `POST /auth/logout` - Clear user session
  - `GET /auth/me` - Fetch currently authenticated user details
  - `POST /users` - Register a new user
  - `GET /users` - Fetch list of registered users
  - `GET /crypto/public-key` - Fetch RSA public key for client envelope encryption
- **Chat & Notifications (`/chat`)**:
  - `GET /chat/conversations` - Fetch user's active conversations
  - `GET /chat/conversations/{id}` - Fetch single conversation details
  - `GET /chat/conversations/{id}/messages` - Fetch paginated message history (`?limit=50&offset=0`)
  - `POST /chat/conversations` - Create a new conversation (`{ recipient_id: int }`)
  - `POST /chat/notifications/{id}/read` - Mark a notification as read

### Socket.IO Events (`/sockets`)
- **Client → Server**:
  - `message:send` - `{ conversation_id: int, content: str }`
  - `conversation:join` / `leave` - `{ conversation_id: int }`
  - `typing:start` / `stop` - `{ conversation_id: int }`
  - `message:read` - `{ conversation_id: int }`
- **Server → Client**:
  - `message:new` - `{ id, conversation_id, sender_id, content, created_at }`
  - `notification:new` - `{ id, type, payload, created_at }`
  - `user:online` / `user:offline` - `{ user_id }`

---

## Frontend Implementation Steps

### Step 1: Centralize Interfaces (`frontend/src/types/api.ts`)
- Create `frontend/src/types/api.ts` mirroring FastAPI Pydantic schemas:
  - Auth: `UserRead`, `UserCreate`, `UserLogin`
  - Chat: `MessageResponse`, `ConversationResponse`, `ConversationCreate`, `MessageCreate`, `ConversationParticipantResponse`
  - Notifications: `NotificationResponse`
- Update existing mock files (`mockMessages.ts`, `mockNotifications.ts`) to import these centralized types.

### Step 2: HTTP API Clients
- **`frontend/src/api/client.ts`**:
  - Generic `fetcher` wrapper handling `/api` base URL proxying, `credentials: 'include'` for cookies, and JSON error parsing.
- **`frontend/src/api/authApi.ts`**:
  - `login()`, `logout()`, `getMe()`, `register()`, `getPublicKey()`
- **`frontend/src/api/chatApi.ts`**:
  - `fetchConversations()`, `fetchConversation()`, `fetchMessages()`, `createConversation()`, `markNotificationAsRead()`

### Step 3: Real-Time Socket.IO Client (`frontend/src/api/socket.ts`)
- Singleton wrapper over `socket.io-client` connecting to `/sockets`.
- Expose typed methods: `connect()`, `disconnect()`, `emit()`, `on()`.

### Step 4: UI & State Integration (`App.tsx` & Components)
- **Auth Flow**: Add global user state via `authApi.getMe()`.
- **Conversations & Messages**: Fetch live conversations and messages in `App.tsx`, connect Socket.IO on login, and emit `message:send` / listen to `message:new`.
- **Notifications**: Connect `NotificationSection` to `markNotificationAsRead()` and handle `notification:new` real-time pushes.

---

## Files to Create / Modify
- `frontend/src/types/api.ts` *(New)*
- `frontend/src/api/client.ts` *(New)*
- `frontend/src/api/authApi.ts` *(New)*
- `frontend/src/api/chatApi.ts` *(New)*
- `frontend/src/api/socket.ts` *(New)*
- `frontend/src/App.tsx`
- `frontend/src/components/NotificationSection.tsx`
- `frontend/src/components/chat/ConversationListPane.tsx`
- `frontend/src/components/chat/MessageComposer.tsx`

---

## Verification Plan
1. Start FastAPI backend (`make backend`) and Vite frontend (`npm run dev` in `frontend/`).
2. Verify session persistence on page refresh (`GET /auth/me`).
3. Test authentication: register, login, logout.
4. Test real-time chat: send messages, receive live `message:new` events across active sessions.
5. Test notifications: verify `notification:new` events update the UI and mark read status persists.
