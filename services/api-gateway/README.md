# API Gateway Service

Simple Express.js gateway that routes requests to backend services.

## Routes

- `/api/node/*` → Node.js API
- `/api/go/*` → Go API
- `/api/php/*` → PHP API
- `/api/rust/*` → Rust API

## Environment Variables

- `PORT` - Port to listen on (default: 8080)
- `API_NODE_URL` - Node.js API URL
- `API_GO_URL` - Go API URL
- `API_PHP_URL` - PHP API URL
- `API_RUST_URL` - Rust API URL
- `ALLOWED_ORIGINS` - Comma-separated list of allowed CORS origins

## Deployment

Deploy to Railway as a regular Node.js service.
