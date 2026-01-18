# Infrastructure & Deployment

Infrastructure configuration and deployment scripts for the portfolio application.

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

### Unified Deployment

Deploy all services to Fly.io:

```bash
./deploy.sh
```

Deploys frontend and backend services that have `fly.toml` configuration files.

### Individual Deployment

```bash
# Frontend
cd ../apps/web && flyctl deploy

# Backend services
cd ../services/api-node && flyctl deploy
```

## Architecture

**Local:** Frontend → Traefik Gateway → Backend Services (Docker Compose)  
**Production:** Frontend (Fly.io) → Backend Services (Fly.io)

## Configuration

- `docker-compose.yml` - Service definitions for local development
- `gateway/traefik/dynamic.yml` - API routing rules
- All services on `portfolio-network` bridge network

## Troubleshooting

**Port conflicts:** Stop conflicting services or modify port mappings in `docker-compose.yml`

**Service issues:** Check logs with `docker compose logs [service-name]`

**Network issues:** Recreate with `docker compose down && docker network prune && docker compose up -d`

## Future Enhancements

- [ ] Add Docker health checks to docker-compose.yml
- [ ] Implement service discovery for production
- [ ] Add monitoring and logging aggregation
- [ ] Set up CI/CD pipeline for automated deployments
- [ ] Configure Fly.io private networking for backend services
- [ ] Deploy backend services to production (Fly.io)
