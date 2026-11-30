# Project Status & Gap Analysis — what's left to finish

> Saved for later reference. Source: full codebase inspection on branch `anel-men`
> (backend `:22005`, frontend `:5173`, Postgres `:5432`). `tsc -b` verified green.
> Regenerate mentally by re-running the checks noted at the bottom if the tree changes.

---

## Where it stands today

| Area | Status |
|---|---|
| **Auth** (register/login/refresh/logout/me/reset/Google/avatar/change-pass/delete) | ✅ Complete (JWT access + `refresh` cookie) |
| **Chat** REST + Socket.IO | ✅ Complete (conversations, messages, notifications, typing, read) |
| **Posts** REST (create/list/user/delete/edit/like/comments) | ✅ Works (logic inline in `router.py`) |
| **Feed / Create post / Post detail (read) / Profile / Settings** pages | ✅ Wired to real API |
| **Hash router + auth gate + app shell** | ✅ Working |
| **Friends / Connections** | ❌ Not started (all files 0 bytes) |
| **Interview / AI verification** | ❌ Not started (all files 0 bytes) |
| **Explore** | ⚠️ Hardcoded data |
| **Comments (write) / Likes** | ⚠️ UI exists but inert |
| **Repo hygiene / deploy** | ⚠️ Several issues |

---

## P0 — Bugs that break things right now

- [ ] **1. Interview & Pending pages crash at runtime** — they call `useNavigate()` from `react-router-dom` with no `<Router>` provider (dep only lives in root `node_modules`).
  - Where: `frontend/src/pages/InterviewPage.tsx`, `frontend/src/pages/PendingPage.tsx`
  - Fix: replace with `navigate()` from `frontend/src/router.ts` (like the other ported pages). Effort: **S**
- [ ] **2. Connections tab is dead** — clicking sets `activeTab='connections'` but no page renders; it falls through to `<Router/>` and shows the Feed.
  - Where: `frontend/src/App.tsx` (~line 229), `frontend/src/components/ui/Sidebar.tsx`
  - Fix: add a Connections page + route, or hide the tab until built. Effort: **S**
- [ ] **3. Comments can't be posted** — `CommentComposer` has no state/handler; "Contribute" does nothing.
  - Where: `frontend/src/components/discussion/CommentComposer.tsx`, `DiscussionSection.tsx`
  - Fix: wire `postApi.addComment` + refresh list. Effort: **M**
- [ ] **4. Likes are fake** — `PostActions` only flips local state; backend `toggleLike`/`likeStatus` never called.
  - Where: `frontend/src/components/post/PostActions.tsx`
  - Fix: call `postApi.toggleLike`, seed from `likeStatus`. Effort: **S**
- [ ] **5. Explore doesn't navigate** — `onClick={() => {}}`, hardcoded 3 posts.
  - Where: `frontend/src/pages/ExplorePage.tsx`
  - Fix: use `postApi.feed()`, navigate to `#/post/:id`. Effort: **S**

---

## P1 — Missing features required for "full project"

- [ ] **6. Friends / Connections module** — `friends/` router+models+schemas+service (requests, accept, list), include in `main.py`, Connections page + route. Effort: **L**
- [ ] **7. Interview / AI verification module** — `interview/` module (`InterviewSession`, `Question`, `Answer`), endpoints (`GET /interview/questions`, `POST /interview/answers`, `GET /interview/status`), include in `main.py`; wire Interview → Pending → Success → set user `verified`. Effort: **L**
- [ ] **8. "New conversation" UI** — no in-app way to start a chat (must use `POST /chat/conversations`). Add user-search + create-conversation flow. Effort: **M**
- [ ] **9. User list/search endpoint** — no `/users` or search exists; needed by #8 and #6. Effort: **M**
- [ ] **10. Google login button (frontend)** — backend `/auth/google/login` + callback exist; UI has no "Continue with Google" button or `?error=` handling. Effort: **S**
- [ ] **11. Chat extras** — backend emits `typing:start/stop` and `message:read`; frontend has no typing indicator / read receipts / presence. Effort: **M**

---

## P2 — Correctness / consistency

- [ ] **12. Two parallel post systems** — `api/postApi.ts`+`types/posts.ts` (Feed/Explore/PostDetail) **and** `utils/posts.ts`+`components/posts/*` (Profile). Two different `PostCard` files. Pick one, delete the other. Effort: **M**
- [ ] **13. Dead/duplicate components** — `components/login.tsx`+`Signin.tsx` vs `pages/LoginPage.tsx`; `components/Register.tsx`; large commented-out block in `App.tsx` (lines ~238–337); `data/mock*.ts` now unused. Effort: **M**
- [ ] **14. PostDetail mock fallback** — `mockPost` used when no `postId`; remove once routing always passes an id. Effort: **S**
- [ ] **15. `posts/service.py` empty** — logic lives in `router.py`, violating documented layering. Refactor (not a bug). Effort: **M**
- [ ] **16. `index.html` typo** — `rel="preconnet"` ×2 (should be `preconnect`). Effort: **S**

---

## P3 — Infrastructure / hygiene / deploy

- [ ] **17. 25 tracked `__pycache__/*.pyc`** — add `__pycache__/`, `*.pyc`, `*_cookie.txt`, `conversation_id.txt` to `.gitignore` + `git rm -r --cached`. Effort: **S**
- [ ] **18. Socket CORS hardcoded** — `backend/app/socket_manager.py` only allows `localhost/127.0.0.1:5173` → real-time **fails in a Codespace** (`*.app.github.dev`). Make configurable via env. Effort: **S**
- [ ] **19. `frontend_nextjs_backup/` tracked** (68 files) — delete; abandoned Next.js copy. Effort: **S**
- [ ] **20. No Alembic migrations** — planned but reality is `create_all()`; schema changes need manual `ALTER TABLE`. Add Alembic or document. Effort: **M**
- [ ] **21. Docs stale** — `HANDOFF.md` describes cookie-based auth + "no login page"; now JWT + full login UI. Update `HANDOFF.md`/`INTEGRATION_PLAN.md`. Effort: **S**
- [ ] **22. No Dockerfile / CI / tests** — only `docker-compose.yml` (Postgres). Add backend Dockerfile, test scaffolding, `.env.example`. Effort: **M**

---

## Suggested order to finish

1. **Fix P0 (#1–#5)** — one short pass; makes every route usable and discussion/likes functional.
2. **Interview module (#7)** — product differentiator (AI verification), currently a dead-end flow.
3. **Friends module (#6) + user search (#9) + New-conversation UI (#8)** — unlocks Connections and starting chats in-app.
4. **Consolidate post systems (#12, #13)** — reduces confusion before more features land.
5. **Infra pass (#17–#21)** — cheap; prevents Codespace breakage and repo churn.
6. **Polish (#10, #11, #16, #20, #22)**.

## Quick wins (under ~1 hour total)
- `#1` router crash fix, `#3` comment posting, `#4` like wiring, `#16` typo, `#17` gitignore/untrack pyc, `#18` socket CORS env, `#19` delete nextjs backup.

---

## Re-verification snapshot

```bash
# build
cd frontend && npx tsc -b --force

# which backend routers are mounted
grep -n 'include_router' backend/app/main.py

# empty backend modules (0 bytes = not started)
wc -c backend/app/modules/{friends,interview,posts}/*.py

# frontend still using mocks / react-router-dom
grep -rn "react-router-dom\|data/mock" frontend/src
```

## Verified facts at time of writing
- Backend mounts only `auth`, `chat`, `posts` routers (`main.py` lines 26–28).
- `friends/` and `interview/` are 0-byte stubs; `posts/service.py` is 0 bytes.
- Socket handlers implement: connect, disconnect, conversation:join/leave, message:send, typing:start/stop, message:read.
- Auth endpoints: `/auth/{login,refresh,register,logout,me,delete,reset-password,verify,send-password,google/login,google/callback}` + `PATCH /auth/me` + `/auth/{change-password,avatar}`.
- No `/users` list/search endpoint exists.
- 25 `__pycache__^`/`.pyc` files are tracked; root `.gitignore` only has `graphify-out/` and `demo_chat/`.
- `frontend_nextjs_backup/` is tracked (68 files).
- `react-router-dom` is NOT in `frontend/package.json`; it resolves from the repo-root `node_modules` (v7) — which is why `tsc` passes but `useNavigate()` still throws without a provider.