FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
# Use npm ci if lock file exists, otherwise fall back to npm install
RUN if [ -f package-lock.json ]; then \
      npm ci --omit=dev || npm install --omit=dev; \
    else \
      npm install --omit=dev; \
    fi
COPY src ./src
EXPOSE 4000
ENV NODE_ENV=production
ENV ENVIRONMENT=production
CMD ["npm","run","dev"]