# syntax = docker/dockerfile:1
#
# Static Next.js on Fly.io
# Fixed: Next.js 16.1.1 with proper TypeScript installation
#

# Use Node.js 20 (Next.js requires >=20.9.0)
ARG NODE_VERSION=20

FROM node:${NODE_VERSION}-alpine AS base

LABEL fly_launch_runtime="Node.js"

# Next.js app lives here
WORKDIR /app

# Install build dependencies
FROM base AS deps

# Install Alpine build dependencies
RUN apk add --no-cache libc6-compat python3 make g++

# Set working directory
WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install ALL dependencies (including devDependencies for TypeScript, ESLint, Prettier)
# Don't set NODE_ENV=production here so devDependencies are installed
RUN npm ci

# Copy application code
COPY . .

# Build arguments for Next.js public environment variables
ARG NEXT_PUBLIC_API_BASE_URL
ENV NEXT_PUBLIC_API_BASE_URL=${NEXT_PUBLIC_API_BASE_URL}

# Build application
RUN npm run build

# Production stage - minimal size
FROM base AS runner

# Set working directory
WORKDIR /app

# Set environment
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Create non-root user
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy built application from deps stage
COPY --from=deps --chown=nextjs:nodejs /app/out ./app

# Install serve globally (before switching to non-root user)
RUN npm install -g serve

# Switch to non-root user
USER nextjs

# Expose port 3000
EXPOSE 3000

# Start application
CMD ["serve", "-l", "3000", "-s", "app", "-n"]
