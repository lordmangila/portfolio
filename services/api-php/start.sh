#!/bin/bash
set -e

# Set environment variables with defaults
export APP_ENV=${APP_ENV:-production}
export APP_DEBUG=${APP_DEBUG:-false}
export APP_URL=${APP_URL:-https://${RAILWAY_PUBLIC_DOMAIN:-localhost}}

# Use Railway's PORT or default to 8000
PORT=${PORT:-8000}

# Start PHP built-in server
exec php -S 0.0.0.0:$PORT -t public public/index.php
