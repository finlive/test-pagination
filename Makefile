.PHONY: help up down restart logs ps build rebuild reset prune \
        test test-watch test-ui type-check \
        e2e cy-run cy-open lighthouse \
        backend-shell frontend-shell mongo-shell \
        backend-logs frontend-logs mongo-logs \
        api-test seed-check

CYPRESS_IMAGE ?= cypress/included:13.17.0
DOCKER_NETWORK ?= test-pagination_default

# ---------- Help ----------

help: ## Show this help message
	@awk 'BEGIN {FS = ":.*##"; printf "\nUsage: make \033[36m<target>\033[0m\n\nTargets:\n"} \
		/^[a-zA-Z_-]+:.*?##/ { printf "  \033[36m%-18s\033[0m %s\n", $$1, $$2 }' $(MAKEFILE_LIST)

# ---------- Lifecycle ----------

up: ## Start all services in the background
	docker compose up -d

down: ## Stop all services (keep volumes)
	docker compose down

restart: ## Restart all services
	docker compose restart

ps: ## List running containers
	docker compose ps

build: ## Build images (uses cache)
	docker compose build

rebuild: ## Rebuild images from scratch (no cache) and start
	docker compose build --no-cache
	docker compose up -d

reset: ## Wipe everything (volumes + images) and start fresh
	docker compose down -v
	docker compose build --no-cache
	docker compose up -d

prune: ## Remove dangling Docker images and build cache
	docker image prune -f
	docker builder prune -f

fix-permissions: ## Fix ownership of all local files (e.g. after docker volume creation)
	sudo chown -R $(shell id -u):$(shell id -g) .

# ---------- Logs ----------

logs: ## Tail logs from all services
	docker compose logs -f

backend-logs: ## Tail backend logs
	docker compose logs -f backend

frontend-logs: ## Tail frontend logs
	docker compose logs -f frontend

mongo-logs: ## Tail MongoDB logs
	docker compose logs -f mongo

# ---------- Shells ----------

backend-shell: ## Open a shell in the backend container
	docker exec -it test_backend sh

frontend-shell: ## Open a shell in the frontend container
	docker exec -it test_frontend sh

mongo-shell: ## Open a mongosh prompt against the shop database
	docker exec -it test_mongo mongosh shop

# ---------- Tests & checks ----------

test: ## Run both frontend and backend unit tests once
	docker exec test_backend npm run test:run
	docker exec test_frontend npm run test:run

test-frontend: ## Run frontend unit tests once
	docker exec test_frontend npm run test:run

test-backend: ## Run backend unit tests once
	docker exec test_backend npm run test:run

lint: ## Run ESLint on both backend and frontend
	docker exec test_backend npm run lint || true
	docker exec test_frontend npm run lint || true

lint-fix: ## Run ESLint with --fix on both backend and frontend
	docker exec test_backend npm run lint:fix || true
	docker exec test_frontend npm run lint:fix || true

type-check: ## Run TypeScript type check on the frontend
	docker exec test_frontend npm run type-check || true

# ---------- End-to-end tests (Cypress) ----------

e2e: cy-run ## Alias for cy-run

cy-run: ## Run Cypress E2E tests headlessly via the cypress/included image (no local install needed)
	docker run --rm \
		--network $(DOCKER_NETWORK) \
		--ipc=host \
		-v "$(PWD)/frontend:/e2e" \
		-w /e2e \
		-e CYPRESS_baseUrl=http://frontend:5173 \
		$(CYPRESS_IMAGE)

cy-open: ## Open the Cypress UI on the host (requires: cd frontend && npm install)
	cd frontend && npx cypress open

lighthouse: ## Run Lighthouse performance audit (Mobile)
	docker run --rm \
		--network $(DOCKER_NETWORK) \
		-v "$(PWD)/lighthouse-reports:/home/chrome/reports" \
		femtopixel/google-lighthouse \
		http://frontend:5173 --chrome-flags="--no-sandbox --headless --disable-gpu"

lighthouse-desktop: ## Run Lighthouse performance audit (Desktop)
	docker run --rm \
		--network $(DOCKER_NETWORK) \
		-v "$(PWD)/lighthouse-reports:/home/chrome/reports" \
		femtopixel/google-lighthouse \
		http://frontend:5173 --preset=desktop --chrome-flags="--no-sandbox --headless --disable-gpu"

lighthouse-prod: ## Run Lighthouse audit against a production build (Mobile)
	docker exec test_frontend npm run build
	docker exec -d test_frontend npm run preview -- --host --port 4173
	@echo "Waiting for preview server..." && sleep 5
	docker run --rm \
		--network $(DOCKER_NETWORK) \
		-v "$(PWD)/lighthouse-reports:/home/chrome/reports" \
		femtopixel/google-lighthouse \
		http://frontend:4173 --chrome-flags="--no-sandbox --headless --disable-gpu"
	@docker exec test_frontend pkill -f "vite preview" || true


# ---------- Quick API & DB checks ----------

api-test: ## Hit the products API with sample queries
	@echo "=== default ==="
	@curl -s "http://localhost:3001/api/products?limit=2" | head -c 400 && echo
	@echo "\n=== filtered: shoes asc by price ==="
	@curl -s "http://localhost:3001/api/products?category=shoes&sort=price&order=asc&limit=2" | head -c 400 && echo
	@echo "\n=== invalid params (normalized) ==="
	@curl -s "http://localhost:3001/api/products?page=-1&sort=bad&order=wat" | head -c 200 && echo

seed-check: ## Show the total number of seeded products in MongoDB
	docker exec test_mongo mongosh shop --quiet --eval "db.products.countDocuments()"
