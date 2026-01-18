# Polyglot Backend Architecture Portfolio

## Overview

A polyglot backend architecture demonstrating intentional language selection based on workload characteristics. A single Next.js frontend communicates with an API gateway (Traefik) that routes requests to multiple backend implementations, all conforming to the same API contract.

This portfolio demonstrates architectural decision-making, service isolation, and gateway-driven design rather than language comparison.

---

## Architecture

```
Next.js (Frontend)
        |
        v
     Traefik (API Gateway)
        |
  ┌─────┴─────┬───────┬────────┐
  │           │       │        │
Node.js      Go      PHP     Rust
(Fastify) (net/http) (Laravel) (Axum)
```

**Key characteristics:**
- Single frontend and API gateway
- Multiple backend implementations
- Shared API contract
- Language choice based on workload requirements

---

## Backend Services

All services expose identical API endpoints, enabling frontend implementation switching without code changes.

| Service | Framework | Best Suited For | Rationale |
|---------|-----------|-----------------|-----------|
| **Node.js** | Fastify | API & integrations | Rapid iteration and rich ecosystem |
| **Go** | net/http | Concurrency & realtime | Efficient handling of concurrent connections |
| **PHP** | Laravel | Business workflows | High developer productivity and strong conventions |
| **Rust** | Axum | Performance-critical paths | Memory safety and predictable latency |

---

## API Contract

All backends implement:

- `GET /health`
- `POST /contact`

The gateway routes requests using path prefixes (`/api/node/*`, `/api/go/*`, `/api/php/*`, `/api/ruby/*`), stripping the prefix before forwarding.

---

## Local Development

### Prerequisites
- Docker & Docker Compose
- Node.js (optional, for frontend hot-reload development)

### Quick Start

Start the complete stack (frontend + backend services + gateway):

```bash
cd infra
docker compose up -d
```

**Services available:**
- Frontend: http://localhost:3000
- API Gateway: http://localhost:8088
- Traefik Dashboard: http://localhost:8089

### Development Commands

```bash
# View logs
docker compose logs -f [service-name]

# Rebuild and restart services
docker compose up -d --build

# Stop services
docker compose down
```

### Frontend Development (Optional)

For hot-reload development, run the frontend separately:

```bash
cd apps/web
npm install
npm run dev  # http://localhost:3000
```

**Note:** When running frontend separately, ensure backend services are running via `docker compose up -d` in the `infra/` directory.

For detailed infrastructure and deployment instructions, see [infra/README.md](./infra/README.md).

---

## Utils

Development utilities for cross-service operations:

| Script | Description |
|--------|-------------|
| `./utils/format-all.sh` | Formats all code across services (modifies files) |
| `./utils/check-all.sh` | Checks formatting and linting (read-only) |
| `./utils/test-all.sh` | Runs test suites for all backend services |
| `./utils/install-hooks.sh` | Installs git hooks from `hooks/` to `.git/hooks/` |

All scripts provide colored output and exit with non-zero status on failure.

### Git Hooks

Git hooks are version-controlled in `hooks/`. Install them after cloning:

```bash
./utils/install-hooks.sh
```

**Note:** If you previously used `git config core.hooksPath`, unset it first:
```bash
git config --local --unset core.hooksPath
```

Hooks automatically format code, run linting, and execute tests before commits.

---

## Coding Standards

Language-specific standards enforced via pre-commit hooks. See [CODING_STANDARDS.md](./CODING_STANDARDS.md) for details:

- PHP: PSR-12 (Laravel Pint)
- Node.js/TypeScript: ESLint + Prettier
- Go: gofmt + golangci-lint
- Rust: rustfmt + clippy

---

## Design Intent

This architecture demonstrates how modern systems evolve beyond single-language monoliths while maintaining a stable frontend contract. It showcases:

- Gateway-first architecture
- Backend interchangeability
- Intentional language selection
- Service boundaries
- Operational awareness

---

## Future Enhancements

- Shared packages (`packages/contracts` for OpenAPI specs, `packages/db` for Prisma schema, `packages/shared` for utilities)
- JWT authentication
- Database integration (Prisma + Supabase)
- Production deployment for backend services (Fly.io or AWS ECS)
- Observability integration (Sentry / PostHog)

---

## Summary

This project demonstrates how diverse backend technologies can coexist behind a unified API gateway, enabling teams to select optimal tools for specific workloads without coupling frontend applications to backend implementation details. The architecture emphasizes service isolation, consistent contracts, and operational flexibility.
