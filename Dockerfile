# syntax=docker/dockerfile:1.7
# ─── Multi-stage build: deps → build → runtime ────────────────────────────────
# Runtime image contains only production deps + compiled JS, runs as non-root,
# and writes logs as JSON to stdout (collected by Fluent Bit, never to files).

ARG NODE_VERSION=24-bookworm-slim

# ─── 1. deps: install all dependencies (cached on lockfile changes only) ─────
FROM node:${NODE_VERSION} AS deps
WORKDIR /app
RUN apt-get update \
  && apt-get install -y --no-install-recommends python3 make g++ openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --ignore-scripts \
  && npm rebuild bcrypt

# ─── 2. build: generate Prisma client, compile, prune dev deps ───────────────
FROM deps AS build
WORKDIR /app
COPY . .
# prisma generate does not connect to the DB; a placeholder URL is enough.
RUN DATABASE_URL="postgresql://build:build@localhost:5432/build" npx prisma generate \
  && npm run build

# Used by the `migrate` compose service / CI job (needs the Prisma CLI).
FROM build AS migrate
CMD ["npx", "prisma", "migrate", "deploy"]

FROM build AS prune
RUN npm prune --omit=dev

# ─── 3. runtime: minimal, non-root ───────────────────────────────────────────
FROM node:${NODE_VERSION} AS runtime
WORKDIR /app
RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates tini \
  && rm -rf /var/lib/apt/lists/*

ENV NODE_ENV=production \
    PORT=3000

COPY --from=prune --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
COPY --from=build --chown=node:node /app/package.json ./package.json

# Log dir owned by `node` — a new named volume mounted here inherits this
# ownership, so the app can write LOG_FILE=/app/logs/app.log.
RUN mkdir -p /app/logs && chown node:node /app/logs

USER node
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+'/v1/health/live').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

# tini = PID 1: forwards SIGTERM for graceful shutdown and reaps zombies.
ENTRYPOINT ["/usr/bin/tini", "--"]
CMD ["node", "dist/src/main.js"]
