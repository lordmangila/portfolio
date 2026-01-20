# Frontend Application

Next.js application configured for static export, deployed to [Vercel](https://vercel.com).

## Local Development

### Quick Start

```bash
npm install
npm run dev  # http://localhost:3000
```

**Note:** Ensure backend services are running via `docker compose up -d` in the `infra/` directory.

### Docker Compose (Full Stack)

The frontend is included in the unified docker-compose setup:

```bash
cd ../infra
docker compose up -d
```

See [infra/README.md](../infra/README.md) for details.

## Analytics

[Vercel Analytics](https://vercel.com/analytics) is integrated for page view tracking and performance monitoring.

- Automatically enabled when deployed to Vercel
- No additional configuration needed
- View analytics in your Vercel dashboard

## Production Deployment

**Vercel Setup:**
1. Import GitHub repository
2. Configure:
   - Root Directory: `apps/web`
   - Framework: **Other** (not Next.js - this is a static export)
   - Build Command: `npm run build`
   - Output Directory: `out`
3. Environment variable: `NEXT_PUBLIC_API_BASE_URL` (Railway gateway URL)
4. Deploy

For detailed instructions, see [Vercel documentation](https://vercel.com/docs).
