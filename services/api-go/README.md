# API Go Service

Go-based backend service using the Chi router, featuring structured logging, graceful shutdown, and production-ready middleware.

## Overview

This service demonstrates a Go backend using Chi router, implementing the same API contract as other backend services. It follows a layered architecture pattern with comprehensive error handling, configuration management, and middleware.

**Best suited for:** Performance-critical APIs & microservices  
**Why:** Compiled language with excellent performance and concurrency primitives.

## Tech Stack

- **Language:** Go 1.22+
- **Router:** [Chi](https://github.com/go-chi/chi) v5
- **Logging:** `log/slog` (structured logging)
- **Testing:** Go's built-in `testing` package
- **Linting:** golangci-lint

## Installation

```bash
# Install dependencies
go mod download
```

## Configuration

The service uses environment variables for configuration with validation:

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port number (1-65535) | `4000` |
| `HOST` | Server host address | `0.0.0.0` |
| `ENVIRONMENT` | Environment name (`development`, `production`) | `development` |
| `LOG_LEVEL` | Logging level (`debug`, `info`, `warn`, `error`) | `info` |

## Development

### Run the Service

```bash
# Start the development server
go run main.go
```

The service will start on `http://localhost:4000` with structured logging enabled.

### Build for Production

```bash
# Build binary
go build -o api

# Run binary
./api
```

The service supports graceful shutdown via SIGINT (Ctrl+C) or SIGTERM signals with a 30-second timeout.

## API Endpoints

All endpoints conform to the shared API contract:

- `GET /health` - Health check endpoint
- `GET /about` - Service information
- `POST /contact` - Contact form submission (validates email and message)

**Error Responses:** All errors return consistent JSON format:
```json
{
  "error": "Error message",
  "status_code": 400
}
```

## Testing

The project uses Go's built-in testing package:

```bash
# Run all tests
go test ./...

# Run tests with verbose output
go test ./... -v

# Run tests with coverage
go test ./... -cover

# Run tests for specific package
go test ./handlers
go test ./services
go test ./routes
```

Tests are organized alongside source files:
- **Service tests:** Unit tests for business logic
- **Handler tests:** Integration tests for HTTP handlers using `httptest`
- **Route tests:** Integration tests that verify route registration

## Project Structure

This service follows a **layered architecture** pattern:

| Package | Responsibility |
|---------|----------------|
| `config/` | Configuration management with environment variable parsing and validation |
| `errors/` | Structured error responses with consistent JSON format |
| `middleware/` | HTTP middleware (logging, recovery, CORS) |
| `models/` | Data structures (structs) for API requests and responses |
| `handlers/` | HTTP request handlers that parse requests, validate input, and delegate to services |
| `routes/` | Route definitions that map endpoints to handlers using Chi router |
| `services/` | Business logic layer containing pure domain functions |

## Features

- **Error Handling**: Structured error responses with consistent JSON format
- **Logging**: Structured logging using `log/slog` with request/response logging middleware
- **Middleware**: Request logging, panic recovery, CORS, and Chi middleware (RequestID, RealIP)
- **Graceful Shutdown**: Signal handling with context-based shutdown (30s timeout)
- **Server Timeouts**: Configurable read (15s), write (15s), and idle (60s) timeouts
- **Configuration**: Environment-based configuration with validation

## Code Quality

The project uses `golangci-lint` for code quality checks:

```bash
golangci-lint run
```

Configuration: `.golangci.yml`

## Docker

```bash
# Build image
docker build -t api-go .

# Run container
docker run -p 4000:4000 api-go
```

## License

See [LICENSE](../../LICENSE) file for license information.
