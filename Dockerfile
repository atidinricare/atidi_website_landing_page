# syntax=docker/dockerfile:1.7
# Atidi Payload 4 + Next.js standalone (no PM2)
# Requires next.config: output: 'standalone'
#
# Node must satisfy package.json engines:
#   ^24.22.3 || >=26.13.1
# Default 24.22.3 needs no engines change.
# Use 26.13.1 for 26.x without engines change.
# Use 26.12.1 only after widening engines to >=26.12.1.

ARG NODE_VERSION=26.12.1

FROM node:${NODE_VERSION}-alpine AS base

RUN apk add --no-cache libc6-compat \
  && apk upgrade --no-cache

WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# -----------------------------------------------------------------------------
# Dependencies
# -----------------------------------------------------------------------------
FROM base AS deps

COPY package.json package-lock.json ./
RUN npm ci

# -----------------------------------------------------------------------------
# Build
# -----------------------------------------------------------------------------
FROM base AS builder

COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NODE_ENV=production \
    PAYLOAD_SECRET=build-time-placeholder-not-used-at-runtime \
    DATABASE_URI=postgres://build:build@127.0.0.1:5432/build

RUN npm run build

# -----------------------------------------------------------------------------
# Production
# -----------------------------------------------------------------------------
FROM base AS production

RUN apk add --no-cache \
      tini \
      wget \
      postgresql-client \
  && apk upgrade --no-cache \
  && addgroup -S -g 1001 nodejs \
  && adduser -S -u 1001 -G nodejs nextjs \
  && mkdir -p /app/media /app/.next \
  && chown -R nextjs:nodejs /app

ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    NEXT_TELEMETRY_DISABLED=1

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

COPY --from=builder --chown=nextjs:nodejs /app/scripts/publish-static-cdn.mjs ./scripts/publish-static-cdn.mjs
COPY --from=builder --chown=nextjs:nodejs /app/src/lib/storage-config.ts /app/src/lib/static-asset-metadata.ts ./src/lib/

COPY --chown=nextjs:nodejs entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod 755 /usr/local/bin/entrypoint.sh

USER nextjs

EXPOSE 3000

ENTRYPOINT ["/sbin/tini", "--", "/usr/local/bin/entrypoint.sh"]
