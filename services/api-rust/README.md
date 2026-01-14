# API Rust Service

A high-performance REST API service built with Rust and [Axum](https://github.com/tokio-rs/axum), featuring comprehensive error handling, structured logging, and production-ready middleware.

## Overview

This service provides a REST API with endpoints for health checks, about information, and contact form submissions. It follows Rust best practices with a modular architecture, type-safe error handling, request validation, and graceful shutdown capabilities.

## Prerequisites

- **Rust**: Version 1.70 or later
  - Install from [rustup.rs](https://rustup.rs/)
  - Verify installation: `rustc --version`

## Installation

1. **Build the project**:
   ```bash
   cargo build
   ```

   For an optimized release build:
   ```bash
   cargo build --release
   ```

2. **Run the service**:
   ```bash
   cargo run
   ```

   Or run the release binary:
   ```bash
   ./target/release/api-rust
   ```

## Configuration

The service uses environment variables for configuration. All settings have sensible defaults and are validated on startup.

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port number (1-65535) | `4000` |
| `HOST` | Server host address | `0.0.0.0` |
| `ENVIRONMENT` | Environment name (`development`, `production`, `test`) | `development` |
| `DATABASE_URL` | Database connection string (optional) | `None` |
| `LOG_LEVEL` | Logging level (`trace`, `debug`, `info`, `warn`, `error`) | `info` |

### Example

```bash
PORT=3000 ENVIRONMENT=production LOG_LEVEL=warn cargo run
```

## Running the Service

### Development Mode

```bash
cargo run
```

The server will start on `http://0.0.0.0:4000` by default with structured logging enabled.

### Production Mode

```bash
cargo build --release
./target/release/api-rust
```

The service supports graceful shutdown via SIGINT (Ctrl+C) or SIGTERM signals.

## API Endpoints

### Health Check

```http
GET /health
```

**Response:**
```json
{
  "status": "ok",
  "service": "rust"
}
```

### About

```http
GET /about
```

**Response:**
```json
{
  "name": "Your Name",
  "backend": "Rust (Axum)"
}
```

### Contact

```http
POST /contact
Content-Type: application/json

{
  "email": "user@example.com",
  "message": "Hello, World!"
}
```

**Response:**
```json
{
  "success": true,
  "email": "user@example.com",
  "message": "Hello, World!"
}
```

**Validation:** Email format and message length (1-5000 characters) are validated. Invalid requests return `400 Bad Request` with error details.

## Testing

### Run All Tests

```bash
cargo test
```

### Run Unit Tests Only

```bash
cargo test --lib
```

### Run Integration Tests Only

```bash
cargo test --test integration_test
```

### Run Tests with Output

```bash
cargo test -- --nocapture
```

The project includes:
- **Unit tests**: In service modules (e.g., `services/*_service.rs`)
- **Integration tests**: In `tests/integration_test.rs` testing full request/response cycles

## Project Structure

This service follows a modular architecture pattern with clear separation of concerns:

| Module | Responsibility |
|--------|----------------|
| `config/` | Configuration management with environment variable parsing and validation |
| `error/` | Custom error types with HTTP status code mapping and error responses |
| `handlers/` | HTTP request handlers that parse requests, validate input, and delegate to services |
| `middleware/` | HTTP middleware (CORS, request logging, timeout, request ID) |
| `models/` | Data structures with Serde serialization and validator annotations |
| `routes/` | Route definitions that map endpoints to handlers |
| `services/` | Business logic layer containing pure domain functions |
| `tests/` | Integration tests for end-to-end API testing |

## Features

- **Error Handling**: Type-safe error handling with custom `AppError` enum and proper HTTP status mapping
- **Logging**: Structured logging using `tracing` with request/response logging middleware
- **Validation**: Request validation using `validator` crate with email and length constraints
- **Middleware**: CORS, request timeout (30s), request ID tracking, and HTTP request tracing
- **Graceful Shutdown**: Signal handling for clean server shutdown
- **Configuration**: Environment-based configuration with validation

## Development

### Code Formatting

Format code using `rustfmt`:

```bash
cargo fmt
```

### Linting

Check code with `clippy`:

```bash
cargo clippy
```

Fix clippy warnings:

```bash
cargo clippy --fix
```

### Building for Production

```bash
cargo build --release
```

The optimized binary will be at `target/release/api-rust`.

## Docker

### Build Docker Image

```bash
docker build -t api-rust .
```

### Run Docker Container

```bash
docker run -p 4000:4000 api-rust
```

## Dependencies

### Core Dependencies

- **axum** (0.7): High-performance web framework
- **tokio** (1.0): Async runtime with signal handling
- **serde** (1.0): Serialization framework
- **serde_json** (1.0): JSON support
- **tower** (0.5): Middleware and service utilities
- **tower-http** (0.5): HTTP-specific middleware (CORS, tracing, timeout, request ID)
- **tracing** (0.1): Structured logging framework
- **tracing-subscriber** (0.3): Logging subscriber with environment filter and JSON support
- **validator** (0.18): Request validation with derive macros

### Development Dependencies

- **http-body-util** (0.1): HTTP body utilities for testing

## License

See the root LICENSE file for details.
