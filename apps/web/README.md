# Frontend Application

This is a [Next.js](https://nextjs.org) application configured for static export and deployed to [Fly.io](https://fly.io).

## Development

### Development Mode (Hot Reload)

For active development with hot-reload:

```bash
npm install
npm run dev  # http://localhost:3000
```

**Note:** Ensure backend services are running via `docker compose up -d` in the `infra/` directory.

### Docker Compose (Full Stack)

The frontend is included in the unified docker-compose setup. See [infra/README.md](../infra/README.md) for details.

```bash
cd ../infra
docker compose up -d
```

## Deployment

The frontend is deployed to [Fly.io](https://fly.io) as a static Next.js application.

### Prerequisites

- [Fly.io CLI](https://fly.io/docs/getting-started/installing-flyctl/) installed
- Authenticated with Fly.io: `flyctl auth login`

### Deploy

```bash
flyctl deploy
```

### Useful Commands

```bash
# View deployment logs
flyctl logs --tail

# Check app status
flyctl status

# Open deployed app
flyctl open

# View deployment history
flyctl releases
```

**Live deployment:** https://portfolio.lordmangila.com

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
