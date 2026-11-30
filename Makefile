# ─────────────────────────────────────────────────────────────────────
# ft_transcendence — dev orchestration
# ─────────────────────────────────────────────────────────────────────

PG_SERVICE   := postgresql
BACKEND_CMD  := cd backend && uv run uvicorn app.main:socket_app --reload --port 22005
FRONTEND_CMD := cd frontend && npm run dev

# ─── One-shot: db + wait + backend + frontend ────────────────────────
dev:
	@docker compose -f docker-compose.yml up -d
	@echo "Waiting for PostgreSQL..."
	@n=0; until docker compose exec -T $(PG_SERVICE) pg_isready -U TEST -d testdb >/dev/null 2>&1; do \
		n=$$((n+1)); \
		if [ $$n -ge 60 ]; then \
			echo "PostgreSQL not ready after 60s — showing status and logs:"; \
			docker compose -f docker-compose.yml ps; \
			docker compose -f docker-compose.yml logs --tail=40 $(PG_SERVICE); \
			exit 1; \
		fi; \
		sleep 1; \
	done
	@echo "PostgreSQL is ready!"
	@echo "Starting backend (22005) + frontend (5173). Ctrl-C to stop both."
	@trap 'trap - INT TERM; kill 0' INT TERM; \
	( $(BACKEND_CMD) ) & \
	( $(FRONTEND_CMD) ) & \
	wait

# ─── Individual services (run each in its own terminal) ──────────────
up:
	@docker compose -f docker-compose.yml up -d
	@echo "Waiting for PostgreSQL..."
	@n=0; until docker compose exec -T $(PG_SERVICE) pg_isready -U TEST -d testdb >/dev/null 2>&1; do \
		n=$$((n+1)); \
		if [ $$n -ge 60 ]; then \
			echo "PostgreSQL not ready after 60s — showing status and logs:"; \
			docker compose -f docker-compose.yml ps; \
			docker compose -f docker-compose.yml logs --tail=40 $(PG_SERVICE); \
			exit 1; \
		fi; \
		sleep 1; \
	done
	@echo "PostgreSQL is ready!"
	@echo "Run backend"
	$(BACKEND_CMD)

backend:
	$(BACKEND_CMD)

frontend:
	$(FRONTEND_CMD)

db:
	docker compose -f docker-compose.yml up -d

db-down:
	docker compose -f docker-compose.yml down

# ─── Shutdown ────────────────────────────────────────────────────────
down:
	docker compose -f docker-compose.yml down
	@pkill -f "[u]vicorn app.main:socket_app" || true
	@pkill -f "[v]ite" || true

stop-backend:
	@pkill -f "[u]vicorn app.main:socket_app" || true

stop-frontend:
	@pkill -f "[v]ite" || true

stop: stop-backend stop-frontend
	docker compose -f docker-compose.yml stop

start:
	docker compose -f docker-compose.yml start

restart: stop start

# ─── Build / clean ───────────────────────────────────────────────────
build:
	docker compose -f docker-compose.yml build

clean:
	docker compose -f docker-compose.yml down -v --rmi all

fclean: clean
	sudo rm -fr /home/${USER}/data

re: fclean all

.PHONY: dev up backend frontend db db-down down stop-backend stop-frontend stop start restart build clean fclean re