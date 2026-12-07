#!/bin/sh
set -eu

log() {
  printf '%s %s\n' "$(date -u +'%Y-%m-%dT%H:%M:%SZ')" "$*"
}

die() {
  log "ERROR: $*"
  exit 1
}

require_env() {
  eval "val=\${$1-}"
  [ -n "$val" ] || die "Required environment variable $1 is not set"
}

require_env DATABASE_URI
require_env PAYLOAD_SECRET

PORT="${PORT:-3000}"
HOSTNAME="${HOSTNAME:-0.0.0.0}"
DB_WAIT_ATTEMPTS="${DB_WAIT_ATTEMPTS:-60}"
DB_WAIT_INTERVAL="${DB_WAIT_INTERVAL:-2}"

wait_for_database() {
  log "Waiting for PostgreSQL (up to ${DB_WAIT_ATTEMPTS} attempts)..."

  attempt=1
  while [ "$attempt" -le "$DB_WAIT_ATTEMPTS" ]; do
    if pg_isready -d "$DATABASE_URI" -q; then
      log "PostgreSQL is ready"
      return 0
    fi

    log "Database not ready (attempt ${attempt}/${DB_WAIT_ATTEMPTS}); retrying in ${DB_WAIT_INTERVAL}s..."
    attempt=$((attempt + 1))
    sleep "$DB_WAIT_INTERVAL"
  done

  die "PostgreSQL did not become ready in time"
}

run_migrations() {
  if [ "${SKIP_MIGRATIONS:-false}" = "true" ]; then
    log "SKIP_MIGRATIONS=true — skipping explicit migrate step"
    return 0
  fi

  if [ -x ./node_modules/.bin/payload ]; then
    log "Running pending migrations via Payload CLI..."
    ./node_modules/.bin/payload migrate || die "payload migrate failed"
    log "Migrations completed successfully"
    return 0
  fi

  if command -v payload >/dev/null 2>&1; then
    log "Running pending migrations via Payload CLI..."
    payload migrate || die "payload migrate failed"
    log "Migrations completed successfully"
    return 0
  fi

  log "Payload CLI not available in this image"
  log "Pending migrations will run via prodMigrations on application startup"
}

publish_static_assets() {
  log "Checking and publishing this image's static assets..."
  node ./scripts/publish-static-cdn.mjs --if-enabled || die "Static CDN publication failed; application was not started"
}

start_server() {
  if [ -f ./server.js ]; then
    log "Starting Atidi (Next.js standalone) on ${HOSTNAME}:${PORT}"
    export PORT HOSTNAME
    exec node server.js
  fi

  die "Unable to locate server.js"
}

wait_for_database
run_migrations
publish_static_assets
start_server
