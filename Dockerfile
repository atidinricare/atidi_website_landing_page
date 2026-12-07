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

# Only public CDN configuration is needed during compilation. AWS/database
# credentials are supplied to the running container, never as build arguments.
ARG S3_ENABLED=false
ARG CDN_PROVIDER=none
ARG CDN_URL=
RUN S3_ENABLED="$S3_ENABLED" CDN_PROVIDER="$CDN_PROVIDER" CDN_URL="$CDN_URL" npm run build

# Next may bundle SDK code without copying packages required by the standalone
# publisher. Trace those package entrypoints explicitly into the same image.
RUN node --input-type=module -e ' \
  import fs from "node:fs"; \
  import path from "node:path"; \
  import { createRequire } from "node:module"; \
  import nft from "next/dist/compiled/@vercel/nft/index.js"; \
  const require = createRequire(import.meta.url); \
  const entries = ["@aws-sdk/client-cloudfront", "@aws-sdk/client-s3", "pg"].map(p => require.resolve(p)); \
  const { fileList } = await nft.nodeFileTrace(entries, { base: process.cwd() }); \
  for (const file of fileList) { \
    if (!file.startsWith("node_modules/")) continue; \
    const target = path.join(".next/standalone", file); \
    fs.mkdirSync(path.dirname(target), { recursive: true }); \
    fs.copyFileSync(file, target); \
  }'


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
# Publish this image's exact static artifact using runtime credentials.
COPY --from=builder --chown=nextjs:nodejs /app/.next/required-server-files.json ./.next/required-server-files.json
COPY --from=builder --chown=nextjs:nodejs /app/scripts/publish-static-cdn.mjs ./scripts/publish-static-cdn.mjs
COPY --from=builder --chown=nextjs:nodejs /app/src/lib/storage-config.ts ./src/lib/storage-config.ts

COPY --chown=nextjs:nodejs entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod 755 /usr/local/bin/entrypoint.sh

USER nextjs

EXPOSE 3000

ENTRYPOINT ["/sbin/tini", "--", "/usr/local/bin/entrypoint.sh"]
