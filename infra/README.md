# Infrastructure & Deployment

Infrastructure configuration for the portfolio application.

## Local Development

### Quick Start

```bash
docker compose up -d
```

**Services:**
- Frontend: http://localhost:3000
- API Gateway: http://localhost:8088
- Traefik Dashboard: http://localhost:8089

### Common Commands

```bash
# Stop services
docker compose down

# View logs
docker compose logs -f [service-name]

# Rebuild services
docker compose up -d --build
```

## Production Deployment

### Architecture

- **Frontend**: Vercel (Next.js static export)
- **Backends**: Railway (4 API services + gateway)

### Quick Setup

**Railway (Backends):**
1. Create project and add 5 services (Node, Go, PHP, Rust, Gateway)
2. For each service:
   - Root Directory: `services/api-{name}` (or `services/api-gateway`)
   - Branch: `master`
   - Builder: Railpack
   - Enable Public Networking
   - Enable Serverless (auto-sleep)
3. Gateway environment variables:
   - `API_NODE_URL`, `API_GO_URL`, `API_PHP_URL`, `API_RUST_URL` (HTTPS URLs)
   - `ALLOWED_ORIGINS` (your Vercel URL)

**Vercel (Frontend):**
1. Import repo, set Root Directory: `apps/web`
2. Framework: **Other** (not Next.js - this is a static export)
3. Environment variable: `NEXT_PUBLIC_API_BASE_URL` (Railway gateway URL)

**Custom Domain (Optional):**
- Add `portfolio-api.lordmangila.com` in Railway → API Gateway → Custom Domain
- Add CNAME record in DNS: `portfolio-api` → Railway CNAME target
- Update Vercel `NEXT_PUBLIC_API_BASE_URL` to use custom domain

For detailed instructions, see Railway and Vercel documentation.

## Configuration Files

- `docker-compose.yml` - Local development services
- `gateway/traefik/dynamic.yml` - Local API routing
- `services/*/railway.json` - Railway deployment configs
- `apps/web/vercel.json` - Vercel deployment config
