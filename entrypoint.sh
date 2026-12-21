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

ensure_custom_tables() {
  if ! command -v psql >/dev/null 2>&1; then
    return 0
  fi

  log "Ensuring custom CMS block tables exist..."
  psql "$DATABASE_URI" -v ON_ERROR_STOP=1 <<'SQL'
CREATE TABLE IF NOT EXISTS "pages_blocks_hero_mosaic_tiles" (
  "_order" integer NOT NULL,
  "_parent_id" varchar NOT NULL,
  "id" varchar PRIMARY KEY NOT NULL,
  "image_id" integer REFERENCES "media"("id") ON DELETE SET NULL,
  "image_url" varchar,
  "video_id" integer REFERENCES "media"("id") ON DELETE SET NULL,
  "video_url" varchar,
  "alt" varchar DEFAULT 'Atidi NRI Care'
);
CREATE INDEX IF NOT EXISTS "pages_blocks_hero_mosaic_tiles_order_idx" ON "pages_blocks_hero_mosaic_tiles" ("_order");
CREATE INDEX IF NOT EXISTS "pages_blocks_hero_mosaic_tiles_parent_id_idx" ON "pages_blocks_hero_mosaic_tiles" ("_parent_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_hero_mosaic_tiles_image_idx" ON "pages_blocks_hero_mosaic_tiles" ("image_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_hero_mosaic_tiles_video_idx" ON "pages_blocks_hero_mosaic_tiles" ("video_id");
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_hero_mosaic_tiles_parent_id_fk') THEN
    ALTER TABLE "pages_blocks_hero_mosaic_tiles"
      ADD CONSTRAINT "pages_blocks_hero_mosaic_tiles_parent_id_fk"
      FOREIGN KEY ("_parent_id") REFERENCES "pages_blocks_hero"("id") ON DELETE CASCADE;
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS "_pages_v_blocks_hero_mosaic_tiles" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY NOT NULL,
  "image_id" integer REFERENCES "media"("id") ON DELETE SET NULL,
  "image_url" varchar,
  "video_id" integer REFERENCES "media"("id") ON DELETE SET NULL,
  "video_url" varchar,
  "alt" varchar DEFAULT 'Atidi NRI Care',
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_hero_mosaic_tiles_order_idx" ON "_pages_v_blocks_hero_mosaic_tiles" ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_hero_mosaic_tiles_parent_id_idx" ON "_pages_v_blocks_hero_mosaic_tiles" ("_parent_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_hero_mosaic_tiles_image_idx" ON "_pages_v_blocks_hero_mosaic_tiles" ("image_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_hero_mosaic_tiles_video_idx" ON "_pages_v_blocks_hero_mosaic_tiles" ("video_id");
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_hero_mosaic_tiles_parent_id_fk') THEN
    ALTER TABLE "_pages_v_blocks_hero_mosaic_tiles"
      ADD CONSTRAINT "_pages_v_blocks_hero_mosaic_tiles_parent_id_fk"
      FOREIGN KEY ("_parent_id") REFERENCES "_pages_v_blocks_hero"("id") ON DELETE CASCADE;
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS "pages_blocks_about_atidi_block_images" (
  "_order" integer NOT NULL,
  "_parent_id" varchar NOT NULL,
  "id" varchar PRIMARY KEY NOT NULL,
  "image_id" integer REFERENCES "media"("id") ON DELETE SET NULL,
  "alt" varchar DEFAULT 'Atidi NRI Care',
  "caption" varchar
);
CREATE INDEX IF NOT EXISTS "pages_blocks_about_atidi_block_images_order_idx" ON "pages_blocks_about_atidi_block_images" ("_order");
CREATE INDEX IF NOT EXISTS "pages_blocks_about_atidi_block_images_parent_id_idx" ON "pages_blocks_about_atidi_block_images" ("_parent_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_about_atidi_block_images_image_idx" ON "pages_blocks_about_atidi_block_images" ("image_id");
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_about_atidi_block_images_parent_id_fk') THEN
    ALTER TABLE "pages_blocks_about_atidi_block_images"
      ADD CONSTRAINT "pages_blocks_about_atidi_block_images_parent_id_fk"
      FOREIGN KEY ("_parent_id") REFERENCES "pages_blocks_about_atidi_block"("id") ON DELETE CASCADE;
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS "_pages_v_blocks_about_atidi_block_images" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY NOT NULL,
  "image_id" integer REFERENCES "media"("id") ON DELETE SET NULL,
  "alt" varchar DEFAULT 'Atidi NRI Care',
  "caption" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_about_atidi_block_images_order_idx" ON "_pages_v_blocks_about_atidi_block_images" ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_about_atidi_block_images_parent_id_idx" ON "_pages_v_blocks_about_atidi_block_images" ("_parent_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_about_atidi_block_images_image_idx" ON "_pages_v_blocks_about_atidi_block_images" ("image_id");
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_about_atidi_block_images_parent_id_fk') THEN
    ALTER TABLE "_pages_v_blocks_about_atidi_block_images"
      ADD CONSTRAINT "_pages_v_blocks_about_atidi_block_images_parent_id_fk"
      FOREIGN KEY ("_parent_id") REFERENCES "_pages_v_blocks_about_atidi_block"("id") ON DELETE CASCADE;
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS "pages_blocks_why_clinics_block_images" (
  "_order" integer NOT NULL,
  "_parent_id" varchar NOT NULL,
  "id" varchar PRIMARY KEY NOT NULL,
  "image_id" integer REFERENCES "media"("id") ON DELETE SET NULL,
  "alt" varchar DEFAULT 'Atidi Dental Tourism in India',
  "tag" varchar,
  "caption" varchar
);
CREATE INDEX IF NOT EXISTS "pages_blocks_why_clinics_block_images_order_idx" ON "pages_blocks_why_clinics_block_images" ("_order");
CREATE INDEX IF NOT EXISTS "pages_blocks_why_clinics_block_images_parent_id_idx" ON "pages_blocks_why_clinics_block_images" ("_parent_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_why_clinics_block_images_image_idx" ON "pages_blocks_why_clinics_block_images" ("image_id");
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_why_clinics_block_images_parent_id_fk') THEN
    ALTER TABLE "pages_blocks_why_clinics_block_images"
      ADD CONSTRAINT "pages_blocks_why_clinics_block_images_parent_id_fk"
      FOREIGN KEY ("_parent_id") REFERENCES "pages_blocks_why_clinics_block"("id") ON DELETE CASCADE;
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS "_pages_v_blocks_why_clinics_block_images" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY NOT NULL,
  "image_id" integer REFERENCES "media"("id") ON DELETE SET NULL,
  "alt" varchar DEFAULT 'Atidi Dental Tourism in India',
  "tag" varchar,
  "caption" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_why_clinics_block_images_order_idx" ON "_pages_v_blocks_why_clinics_block_images" ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_why_clinics_block_images_parent_id_idx" ON "_pages_v_blocks_why_clinics_block_images" ("_parent_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_why_clinics_block_images_image_idx" ON "_pages_v_blocks_why_clinics_block_images" ("image_id");
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_why_clinics_block_images_parent_id_fk') THEN
    ALTER TABLE "_pages_v_blocks_why_clinics_block_images"
      ADD CONSTRAINT "_pages_v_blocks_why_clinics_block_images_parent_id_fk"
      FOREIGN KEY ("_parent_id") REFERENCES "_pages_v_blocks_why_clinics_block"("id") ON DELETE CASCADE;
  END IF;
END $$;
SQL
  log "Custom CMS block tables verified"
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
ensure_custom_tables
start_server
