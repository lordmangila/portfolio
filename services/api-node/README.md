# API Node Service

Fastify-based backend service written in TypeScript, featuring structured logging, error handling, and graceful shutdown.

## Overview

This service demonstrates a Node.js/TypeScript backend using Fastify, implementing the same API contract as other backend services. It follows a clean architecture pattern with comprehensive error handling, configuration management, and request validation.

**Best suited for:** API & integrations  
**Why:** Rapid iteration and a rich ecosystem for user-facing APIs.

## Tech Stack

- **Runtime:** Node.js 20
- **Framework:** Fastify 4.x
- **Language:** TypeScript 5.x (strict mode)
- **Testing:** Vitest
- **Linting:** ESLint with TypeScript support
- **Formatting:** Prettier

## Installation

```bash
npm install
```

## Configuration

The service uses environment variables for configuration:

| Variable      | Description                                                        | Default       |
| ------------- | ------------------------------------------------------------------ | ------------- |
| `PORT`        | Server port number (1-65535)                                       | `4000`        |
| `HOST`        | Server host address                                                | `0.0.0.0`     |
| `ENVIRONMENT` | Environment name (`development`, `production`)                     | `development` |
| `LOG_LEVEL`   | Logging level (`trace`, `debug`, `info`, `warn`, `error`, `fatal`) | `info`        |

In development, the logger uses `pino-pretty` for human-readable output. Production uses structured JSON logging.

## Development

### Run the Service

```bash
npm run dev
```

The service starts on `http://0.0.0.0:4000` with pretty-printed logging in development mode.

### Available Scripts

```bash
npm run dev              # Start development server
npm run lint             # Run ESLint
npm run lint:fix         # Fix ESLint issues
npm run format           # Format code with Prettier
npm run format:check     # Check code formatting
npm test                 # Run tests
npm run test:watch       # Run tests in watch mode
npm run test:ui          # Run tests with UI
npm run test:coverage    # Generate coverage report
```

The service supports graceful shutdown via SIGINT (Ctrl+C) or SIGTERM signals.

## Testing

The project uses Vitest for testing:

```bash
npm test                 # Run all tests
npm run test:watch       # Watch mode
npm run test:coverage    # With coverage
```

Tests are organized alongside source files:

- **Service tests:** Unit tests for business logic
- **Handler tests:** Unit tests for HTTP handlers (with mocks)
- **Route tests:** Integration tests using Fastify's `inject` method

## Project Structure

This service follows the **Routes + Handlers + Services** architecture pattern:

| Folder      | Purpose                                                                             |
| ----------- | ----------------------------------------------------------------------------------- |
| `config/`   | Configuration management with environment variable parsing and validation           |
| `errors/`   | Error handling utilities and custom error handler for validation and general errors |
| `types/`    | TypeScript type definitions, interfaces, and shared types                           |
| `services/` | Business logic layer - pure functions containing domain logic                       |
| `handlers/` | HTTP request handlers - process requests, validate input, and delegate to services  |
| `routes/`   | Route definitions - register endpoints and map to handlers                          |
| `plugins/`  | Fastify plugins - reusable functionality (CORS, auth, etc.)                         |

## API Endpoints

All endpoints conform to the shared API contract:

- `GET /health` - Health check endpoint
- `GET /about` - Service information
- `POST /contact` - Contact form submission

**Validation:** The contact endpoint validates email format and message length (max 5000 characters). Invalid requests return `400 Bad Request` with structured error responses:

```json
{
  "error": "Validation error message",
  "status_code": 400
}
```

## Features

- **Error Handling**: Custom error handler with validation error support and structured error responses
- **Logging**: Environment-based logging with pretty-printed output in development and structured JSON in production
- **Validation**: Request validation in handlers with email format and message length checks
- **Graceful Shutdown**: Signal handling for clean server shutdown
- **Configuration**: Environment-based configuration with validation

## Docker

The service is containerized and can be run with Docker Compose:

```bash
cd ../../infra
docker compose up api-node
```

See the main [README.md](../../README.md) for Docker management commands.

## Code Standards

This service follows the project's coding standards. See [CODING_STANDARDS.md](../../CODING_STANDARDS.md) for details.

**Key rules:**

- TypeScript strict mode enabled
- ESLint with TypeScript parser
- Prettier for code formatting
- 2 spaces indentation, double quotes, semicolons required

## License

See [LICENSE](../../LICENSE) file for license information.
