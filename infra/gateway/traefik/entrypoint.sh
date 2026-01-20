#!/bin/sh

# Generate dynamic.yml from template with environment variable substitution
envsubst < /etc/traefik/dynamic.yml.template > /etc/traefik/dynamic.yml

# Start Traefik with file provider
exec traefik \
  --providers.file.filename=/etc/traefik/dynamic.yml \
  --providers.file.watch=true \
  --entrypoints.web.address=:8080 \
  --api.dashboard=true \
  --api.insecure=true \
  --log.level=INFO
