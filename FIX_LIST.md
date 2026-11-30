# Fix list

Everything that needs fixing in the project, ordered by priority inside each section.
`[x]` = done on branch `claude/youthful-hypatia-7qyvav`, `[ ]` = still to do.

Priority tags: **P0** = broken / security hole, fix before anything else · **P1** = important · **P2** = cleanup.

---

## ▶ Do this next (in order)

Work top to bottom. Each step unblocks or protects the ones after it. Details for each are in the numbered sections below.

1. **Make the project start with one command** (§0): fill in `backend/Dockerfile`, add the backend and frontend to `docker-compose.yml`, and move the database password into `.env`. Everyone on the team, and the evaluators, need this before anything else.
2. **Keep chat working after 10 minutes** (§3, first item): change `auth: { token }` in `frontend/src/api/socket.ts` to a function, so reconnects send a fresh token. It's a one-line fix for the biggest user-visible chat bug.
3. **Validate what users send** (§1, first three items): check `recipient_id` on new conversations, give message content a type and a max length, and rate-limit socket events. Right now anyone can crash the server or spam it.
4. **Build the missing features** (§6): the `friends` and `interview` backend modules are empty files, and the Connections tab has no page. These are required features, not polish.
5. **Fix the review's open items** (§9 below): logo click, message draft, auto-scroll, phone tap sizes. They're small; about an hour in total.
6. **Structured notifications** (§2, first two items): store a type and a payload instead of parsing text with a regex, and stop creating a notification for every chat message.
7. **Then the rest of P1** in §1, §4 and §5, followed by P2 cleanup (§8).

---

## 0. Build & run

- [x] **P0** `npm run build` failed: `InterviewPage.tsx` and `PendingPage.tsx` imported `react-router-dom`, which isn't a dependency. They now use the project's hash router `navigate()` (like `SuccessPage` already did).
- [ ] **P0** `backend/Dockerfile` is empty and `docker-compose.yml` only starts Postgres. The subject expects the whole stack to start with one command: add backend and frontend services (and HTTPS/nginx in front, if required).
- [ ] **P0** Hardcoded database credentials in `docker-compose.yml`. Move them to `.env` and reference them with `${POSTGRES_PASSWORD}`.
- [ ] **P1** Alembic is set up (`backend/alembic/env.py`) but has no migrations, and `db_init()` runs `create_all()` at import time (`app/main.py:19`). Generate a first migration and drop `create_all()`; otherwise every model change means wiping the database.
- [ ] **P1** `npm run lint` fails with pre-existing errors: `setState` inside effects (`App.tsx`, `NotificationSection.tsx`) and non-component exports (`ConversationListPane.tsx` exports `conversationName`; `Avatar.tsx`).
- [ ] **P2** There are no tests at all, backend or frontend. Start with pytest for auth, chat permissions and notifications.

## 1. Chat — backend (`backend/app/modules/chat/`)

- [ ] **P0** `POST /chat/conversations` doesn't check that `recipient_id` exists (500 / orphan rows), turns the "conversation with yourself" `ValueError` into a 500, and has no friend/block check (`router.py:85`).
- [ ] **P0** No validation on socket payloads (`socket_handlers.py:96`): `content` has no type, no max length, and whitespace-only messages are accepted; `conversation_id` isn't checked to be an int. Validate with a Pydantic schema (`min_length=1, max_length=2000`, strip).
- [ ] **P0** No rate limit on socket events: `message:send` and `typing:*` can be spammed, and each message also writes a notification row.
- [ ] **P1** The socket token is checked only on connect. After logout or a password change, an open socket can still send messages. Re-check the token on `message:send`, or disconnect the user's sockets when `user.token` changes.
- [ ] **P1** `typing:start`, `typing:stop` and `message:read` don't check that the user is a participant (`socket_handlers.py:131-158`).
- [ ] **P1** `GET /conversations/{id}/messages` marks messages read (a GET that writes, `router.py:63`). Move it to `POST /conversations/{id}/read`, and make `message:read` actually update the database.
- [ ] **P1** Race condition: two parallel "create conversation" requests can create duplicates (`service.py:38`). Add a unique `(user_low, user_high)` key, or lock the rows.
- [ ] **P1** N+1 queries in `GET /conversations`: `last_message` loads every message in each conversation (`models.py:19`), and unread counts are one query each. Use `selectinload` + a subquery + one grouped count.
- [ ] **P1** Synchronous SQLAlchemy inside `async def` routes and socket handlers blocks the event loop. Make the routes plain `def`; wrap socket DB work in `asyncio.to_thread`.
- [ ] **P1** `message:send` returns no ack, so the client never learns that a message was rejected. Return `{ok, message}` / `{error}`.
- [ ] **P2** Message pagination: cap `limit` (`Query(50, ge=1, le=100)`) and switch to cursor pagination (`before_id`).
- [ ] **P2** `active_connections` / `sid_to_user_id` are written but never read, and they only work with a single process. Use them (online status) or delete them.
- [ ] **P2** The `ConversationResponse(...)` construction is copy-pasted 3× in `router.py`; the socket payload is built by hand instead of from `MessageResponse`.
- [ ] **P2** Use `datetime.now(timezone.utc)` with `DateTime(timezone=True)` instead of `datetime.utcnow` (deprecated, naive). Use `model_config = ConfigDict(from_attributes=True)` instead of `class Config`.
- [ ] **P2** Socket CORS origins are hardcoded in `socket_manager.py`; read them from config. Parse the query-string token with `parse_qs` (`startswith("token")` also matches `tokenfoo=`).

## 2. Notifications

- [ ] **P1** Notifications are free text (`"New message from X: ..."`) that the frontend splits with a regex (`NotificationSection.tsx:20`). Store `type`, `actor_id` and a JSON `payload` instead.
- [ ] **P1** Every chat message creates a notification, even while the recipient has the chat open. Skip it when they're in the room, or group them ("3 new messages from X").
- [ ] **P1** "Mark all as read" sends one request per notification (`NotificationSection.tsx:174`). Add `POST /notifications/read-all`.
- [ ] **P1** A new notification remounts the whole section (`key={NotificationsRefresh}`) and refetches everything. Prepend the socket payload to state instead.
- [ ] **P2** Move notifications out of the `chat` module into their own `notifications` module. Friends and posts will need them too.
- [ ] **P2** Paginate `GET /notifications`; add a `(user_id, is_read)` index; make `is_read` `nullable=False`.
- [ ] **P2** Add an unread badge on the Notifications tab and the bell.

## 3. Chat & sockets — frontend

- [ ] **P0** The socket dies about 10 minutes after login. `auth: { token }` is a fixed object, so reconnects send an expired token (`api/socket.ts:18`). Use `auth: (cb) => cb({ token: getAccessToken() })` and refresh on `connect_error`.
- [ ] **P1** Each incoming message triggers 2 extra HTTP calls (refetch history + conversation list, `App.tsx` `handleNewMessage`). Update state from the socket payload.
- [ ] **P1** All chat state and socket wiring lives in `App.tsx`. Extract a `useChat()` hook / `ChatPage`, and give Messages and Notifications real routes (`#/messages`, `#/notifications`) so they can be linked and survive a refresh.
- [ ] **P2** `socketManager.on()` does nothing if called before `connect()`; `emit` before the connection exists is silently dropped. Handlers are typed `any`.
- [ ] **P2** No typing indicator (the backend already supports it); no "load older messages" button.
- [ ] **P2** Remove `console.log` debug output (`socket.ts`, `InterviewPage.tsx`).

## 4. Auth / users (`backend/app/modules/auth/`)

- [ ] **P1** There are two `Limiter` instances (`main.py:23` and `auth/router.py:34`); keep one and share it. `get_remote_address` returns the proxy IP once you're behind nginx: configure trusted proxy headers.
- [ ] **P1** No rate limit on `/auth/refresh`, `/auth/change-password`, `/auth/delete` and `/auth/avatar`.
- [ ] **P1** Avatar upload: only the magic bytes are checked. Re-encode the image with Pillow to strip payloads and metadata. Also, the old file is deleted *before* `db.commit()`: if the commit fails the user has no avatar file.
- [ ] **P2** Google OAuth: `info["name"]` can be missing or contain characters the username rules reject; the username loop makes one query per attempt.
- [ ] **P2** `POST /auth/delete` should be `DELETE /auth/me`; responses return bare `True` instead of a schema.
- [ ] **P2** Leftover commented-out code and questions in comments (`# why path`, `# why not .delete ???`, `# why 32`). Answer them in docs or remove them.

## 5. Posts (`backend/app/modules/posts/`)

- [ ] **P1** The frontend invents fields the backend doesn't have: `title` is the first line of `content`, and `topic` is always `"General"` (`api/postApi.ts:63-75`). The topic picker on Create Post is thrown away. Either add `title` / `topic` columns or remove them from the UI.
- [ ] **P1** `ExplorePage` and `PostDetailPage` still render mock data (`mockPost`, hardcoded "Anas/Bob/Cara" articles).
- [ ] **P2** `posts/service.py` is empty and all the logic lives in the router (unlike chat). Pick one style.
- [ ] **P2** Error messages: typos (`"Post no found"`, `"User no found"`) and a meaningless `detail="Error"` on 403.
- [ ] **P2** There are two parallel post APIs on the frontend (`api/postApi.ts` + `utils/posts.ts`) and two `PostCard` components (`components/post/` vs `components/posts/`). Merge them.

## 6. Missing features

- [ ] **P0** `friends` and `interview` backend modules are empty files. The "Connections" tab has no page (it just shows whatever route was open). Interview pages exist on the frontend with nothing behind them.
- [ ] **P1** The top-bar search updates state that nothing reads (`App.tsx` `searchQuery`).
- [ ] **P2** The profile shows hardcoded `0 connections / 0 followers`; the "About" tab and "Follow" button do nothing.

## 7. Frontend — responsive & UI

- [x] **P0** Phone layout: the sidebar stacked into a ~290px block above every page. It is now a fixed bottom tab bar on phones, an icon rail on tablets, and the full sidebar with labels from `lg` (`components/ui/Sidebar.tsx`).
- [x] **P0** The top bar overflowed by 23px on phones (`min-w-55` logo, squeezed search, cut-off avatar). Search is now hidden below `sm` and the bar shrinks cleanly (`TopNavbar.tsx`).
- [x] **P0** Pages had no side padding on phones (text touched the screen edge). Fixed once in the app shell (`px-4 sm:px-6` around `<Router />`).
- [x] **P0** Chat: on desktop the whole page scrolled and the composer ended up below the fold. The shell is now `h-dvh` with an internal scroll area; the thread scrolls on its own and the composer stays pinned.
- [x] **P0** Chat on phones: list and thread were stacked. Now it's master/detail: list → open chat full screen → back button.
- [x] **P1** Chat auto-scrolls to the newest message; bubbles go up to 85% wide on phones; long names truncate; inputs use 16px text on phones (stops iOS zoom on focus).
- [x] **P1** Profile header wraps on phones instead of crushing the buttons; the settings avatar row no longer overflows its card.
- [x] **P1** Notifications: full-bleed list on phones, tighter padding, previews clamped to 2 lines.
- [x] **P1** The serif heading font was never applied: `font-['Newsreader', Georgia, serif]` contains spaces, so Tailwind never generated the class (21 places). Replaced with `font-serif`, defined in `index.css`. The Google Fonts link in `index.html` was also broken (HTTP 400 from malformed axis values `0.6..72`, plus `rel="preconnet"`), so neither Newsreader nor Inter ever loaded; fixed.
- [x] **P1** Accessibility: sidebar buttons had no accessible name on phones (label was `display:none`), conversation rows and notifications were click-only `div`s. They now have `aria-label` / `aria-current`, are real buttons, or are keyboard-operable.
- [x] **P2** The top-bar bell opens Notifications and the avatar opens the profile (both did nothing); the avatar shows the signed-in user instead of a hardcoded "Anass Elmendili".
- [ ] **P2** Colors are hardcoded hex values everywhere (`#14151C`, `#2A2B35`, …). Move them to `@theme` tokens in `index.css`.
- [ ] **P2** Auth pages (`LoginPage`, `RegisterPage`, `ResetPassPage`) were not re-checked at phone width.

## 8. Repo hygiene

- [ ] **P1** 25 `__pycache__/*.pyc` files are committed. `git rm -r --cached` them and add `__pycache__/` + `*.pyc` to `.gitignore`.
- [ ] **P2** Stale scripts at the root that no longer run: `mint_cookies.py`, `user_a.py` and `user_b.py` import `app.database` / `sqlmodel`, which don't exist anymore. `ins.sh` / `uni.sh` install or uninstall `uv` on the host. Delete them or move them to `scripts/`.
- [ ] **P2** `frontend_nextjs_backup/` (1.3 MB) and `frontend/app/` are an old Next.js frontend. Delete them (they're in git history).
- [ ] **P2** Unused files: `data/mockNotifications.ts`, `data/mockMessages.ts`, the commented-out old `App.tsx` at the bottom of the file, about 100 lines of tutorial comments in `NotificationItem.tsx`, and the step-by-step notes in `chat/service.py` / `chat/router.py`.
- [ ] **P2** Use `logging` instead of `print()` throughout the backend.
- [ ] **P2** Too many overlapping docs at the root (`HANDOFF.md`, `INTEGRATION_PLAN.md`, `PROJECT_STATUS.md`, `THE_REST_OF_THE_FRONT.md`, `Learn.md`, `Struct.md`, …). Merge them into `README.md` + `docs/`.

## 9. Open items from the gstack `/review` of the responsive branch

The review used 5 specialists, a red team and an adversarial reviewer. It found no critical issues. These four fixes were applied: the Google Fonts link (it returned HTTP 400), the `transition.colors` typo, a height fallback for browsers without `dvh`, and two stale lines in this list. The items below change behavior, so they still need your decision:

- [ ] **P1** Clicking the "FD /" logo does nothing while you're on Messages or Notifications. Those tabs don't change the URL, and the bell now sends people there more often. Fix: make the logo click go to Feed from any tab, or give Messages and Notifications real routes (see §3).
- [ ] **P1** A half-typed message stays in the box when you switch conversations, and Enter then sends it to the wrong person. Fix: `key={selectedConversationId}` on `<MessageComposer>` in `App.tsx`.
- [ ] **P2** Chat jumps to the newest message even while you're reading older ones. Fix: scroll only the message list, and only when it's opened, after you send, or when you're already near the bottom.
- [ ] **P2** On phones, the top-bar bell and avatar are 28–32px; the finger-size guideline is 44px. The bottom tabs are icons only. iPhone safe-area padding does nothing without `viewport-fit=cover` in `index.html`.
- [ ] **P2** The conversation stays "open" after you switch away from the Messages tab, so new messages keep getting marked as read in the background. Fix: leave the socket room when the tab changes.
- [ ] **P2** Not reviewed by a second model: gstack's Codex check couldn't run because Codex isn't installed.
