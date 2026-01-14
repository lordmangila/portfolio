# Laravel PHP API Service

A RESTful API service built with Laravel 12, following the MVC (Model-View-Controller) pattern with a service layer for business logic separation.

## Requirements

- **PHP**: ^8.2
- **Composer**: Latest version
- **Node.js** & **NPM**: (for frontend assets, optional)

## Installation

```bash
# Install dependencies
composer install

# Set up environment
cp .env.example .env
php artisan key:generate

# Run migrations (if using database)
php artisan migrate
```

**Quick setup:**
```bash
composer setup
```

## Development

### Run the service

```bash
# Start development server
php artisan serve
```

The service will start on `http://localhost:8000`

### Available Scripts

```bash
# Development
composer dev              # Start development environment (server, queue, logs, vite)

# Testing
composer test             # Run all tests
php artisan test          # Run tests directly
php artisan test --testsuite=Unit      # Unit tests only
php artisan test --testsuite=Feature   # Feature tests only
php artisan test --coverage            # With coverage

# Code Quality
./vendor/bin/pint         # Format code with Laravel Pint

# Utilities
php artisan route:list    # List all routes
php artisan config:clear  # Clear configuration cache
php artisan cache:clear   # Clear application cache
```

## Testing

The project uses PHPUnit for testing with comprehensive coverage:

```bash
# Run all tests
composer test

# Run specific test suites
php artisan test --testsuite=Unit
php artisan test --testsuite=Feature
```

Tests are organized as:
- **Unit tests**: Test services in isolation (`tests/Unit/`)
- **Feature tests**: Test API endpoints end-to-end (`tests/Feature/`)

## Project Structure

This service follows the **MVC (Model-View-Controller)** architectural pattern with a service layer for business logic separation. Use this structure as a guide when adding new features.

### Folder Purposes

| Folder | Purpose |
|--------|---------|
| `app/Http/Controllers/` | HTTP request controllers - handle requests, delegate to services, return responses |
| `app/Http/Requests/` | Form Request validation classes - validate and authorize incoming requests |
| `app/Services/` | Business logic layer - pure classes containing domain logic, independent of HTTP |
| `app/Models/` | Eloquent ORM models - database entities and relationships |
| `app/Providers/` | Service providers - dependency injection and application bootstrapping |
| `routes/api.php` | API route definitions - map HTTP methods and URLs to controller methods |
| `routes/web.php` | Web route definitions - for web pages (if needed) |
| `tests/Feature/` | Feature/Integration tests - test HTTP endpoints end-to-end |
| `tests/Unit/` | Unit tests - test individual classes and methods in isolation |
| `database/migrations/` | Database migrations - version control for database schema |
| `database/seeders/` | Database seeders - populate database with test data |
| `config/` | Configuration files - application settings and service configurations |

### Module Purposes

#### `app/Http/Controllers/`
HTTP request controllers that handle requests, validate via Form Requests, delegate to services, and return JSON responses.

#### `app/Http/Requests/`
Form Request validation classes that centralize input validation and authorization using `rules()` and `authorize()` methods.

#### `app/Services/`
Business logic layer containing reusable service classes that encapsulate domain logic, independent of HTTP concerns.

#### `app/Models/`
Eloquent ORM models that represent database entities and define relationships using active record pattern.

#### `app/Providers/`
Service providers for dependency injection and application bootstrapping, registering services in the container.

#### `routes/api.php`
API route definitions that map HTTP methods and URLs to controller methods using class references.

#### `routes/web.php`
Web route definitions for web pages and views when serving HTML responses.

#### `tests/Feature/`
Feature/Integration tests that test the application by making HTTP requests and asserting responses using Laravel's `TestCase`.

#### `tests/Unit/`
Unit tests that test individual classes and methods in isolation using PHPUnit's `TestCase`, without the Laravel framework.

#### `database/migrations/`
Database migrations that provide version control for database schema changes, can be run or rolled back.

#### `database/seeders/`
Database seeders that populate the database with test data or initial data for development and testing.

#### `config/`
Configuration files that store application settings, accessible via `config()` helper and overridden by environment variables.

## API Endpoints

All endpoints are prefixed with `/` (no `/api` prefix configured).

- `GET /health` - Health check endpoint
- `GET /about` - About information
- `POST /contact` - Submit contact form

### Example Requests

```bash
# Health check
curl http://localhost:8000/health

# About
curl http://localhost:8000/about

# Contact
curl -X POST http://localhost:8000/contact \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","message":"Hello, World!"}'
```

## Docker

A `Dockerfile` is provided for containerized deployments. The service runs on PHP 8.4 FPM with PostgreSQL extensions.

## Code Standards

This service follows the project's coding standards. See [CODING_STANDARDS.md](../../CODING_STANDARDS.md) for details.

The project uses **Laravel Pint** for code formatting.

## License

See [LICENSE](../../LICENSE) file for license information.
