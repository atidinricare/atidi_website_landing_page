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

CREATE TABLE IF NOT EXISTS "pages_blocks_consultation_form_block" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL REFERENCES "pages"("id") ON DELETE CASCADE,
  "_path" text NOT NULL,
  "id" varchar PRIMARY KEY NOT NULL,
  "logo_id" integer REFERENCES "media"("id") ON DELETE SET NULL,
  "eyebrow" varchar DEFAULT 'Free Teleconsultation',
  "heading" varchar DEFAULT 'Book your free dental consultation.',
  "subtitle" varchar DEFAULT 'Share a few details about your dental concern. Our care coordinator will reach out with a clear plan, specialist options, and written cost estimate.',
  "phone_label" varchar DEFAULT 'Need immediate help? Call or WhatsApp',
  "phone_number" varchar DEFAULT '+91 90309 91859',
  "whatsapp_number" varchar DEFAULT '919030991859',
  "name_label" varchar DEFAULT 'Name',
  "name_placeholder" varchar DEFAULT 'Enter your full name',
  "location_label" varchar DEFAULT 'Location',
  "location_placeholder" varchar DEFAULT 'e.g. New Jersey, USA or Hyderabad, India',
  "phone_field_label" varchar DEFAULT 'Phone Number',
  "phone_placeholder" varchar DEFAULT 'e.g. +1 (555) 123-4567 or +91 98765 43210',
  "issue_label" varchar DEFAULT 'What is the issue?',
  "issue_placeholder" varchar DEFAULT 'Describe your dental issue or treatment needed (e.g. dental implants, root canal, veneers, aligners...)',
  "submit_label" varchar DEFAULT 'Book Free Consultation',
  "privacy_note" varchar DEFAULT 'Your information is kept confidential and used only to coordinate your dental care.',
  "block_name" varchar
);
ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "name_label" varchar DEFAULT 'Name';
ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "name_placeholder" varchar DEFAULT 'Enter your full name';
ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "email_label" varchar DEFAULT 'Email';
ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "email_placeholder" varchar DEFAULT 'e.g. name@example.com';
ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "location_label" varchar DEFAULT 'Location';
ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "location_placeholder" varchar DEFAULT 'e.g. New Jersey, USA or Hyderabad, India';
ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "phone_field_label" varchar DEFAULT 'Phone Number';
ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "phone_placeholder" varchar DEFAULT 'e.g. +1 (555) 123-4567 or +91 98765 43210';
ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "issue_label" varchar DEFAULT 'What is the issue?';
ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "issue_placeholder" varchar DEFAULT 'Describe your dental issue or treatment needed (e.g. dental implants, root canal, veneers, aligners...)';
CREATE INDEX IF NOT EXISTS "pages_blocks_consultation_form_block_order_idx" ON "pages_blocks_consultation_form_block" ("_order");
CREATE INDEX IF NOT EXISTS "pages_blocks_consultation_form_block_parent_id_idx" ON "pages_blocks_consultation_form_block" ("_parent_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_consultation_form_block_path_idx" ON "pages_blocks_consultation_form_block" ("_path");
CREATE INDEX IF NOT EXISTS "pages_blocks_consultation_form_block_logo_idx" ON "pages_blocks_consultation_form_block" ("logo_id");

CREATE TABLE IF NOT EXISTS "pages_blocks_consultation_form_block_perks" (
  "_order" integer NOT NULL,
  "_parent_id" varchar NOT NULL REFERENCES "pages_blocks_consultation_form_block"("id") ON DELETE CASCADE,
  "id" varchar PRIMARY KEY NOT NULL,
  "text" varchar
);
CREATE INDEX IF NOT EXISTS "pages_blocks_consultation_form_block_perks_order_idx" ON "pages_blocks_consultation_form_block_perks" ("_order");
CREATE INDEX IF NOT EXISTS "pages_blocks_consultation_form_block_perks_parent_id_idx" ON "pages_blocks_consultation_form_block_perks" ("_parent_id");

CREATE TABLE IF NOT EXISTS "_pages_v_blocks_consultation_form_block" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL REFERENCES "_pages_v"("id") ON DELETE CASCADE,
  "_path" text NOT NULL,
  "id" serial PRIMARY KEY NOT NULL,
  "logo_id" integer REFERENCES "media"("id") ON DELETE SET NULL,
  "eyebrow" varchar DEFAULT 'Free Teleconsultation',
  "heading" varchar DEFAULT 'Book your free dental consultation.',
  "subtitle" varchar DEFAULT 'Share a few details about your dental concern. Our care coordinator will reach out with a clear plan, specialist options, and written cost estimate.',
  "phone_label" varchar DEFAULT 'Need immediate help? Call or WhatsApp',
  "phone_number" varchar DEFAULT '+91 90309 91859',
  "whatsapp_number" varchar DEFAULT '919030991859',
  "name_label" varchar DEFAULT 'Name',
  "name_placeholder" varchar DEFAULT 'Enter your full name',
  "location_label" varchar DEFAULT 'Location',
  "location_placeholder" varchar DEFAULT 'e.g. New Jersey, USA or Hyderabad, India',
  "phone_field_label" varchar DEFAULT 'Phone Number',
  "phone_placeholder" varchar DEFAULT 'e.g. +1 (555) 123-4567 or +91 98765 43210',
  "issue_label" varchar DEFAULT 'What is the issue?',
  "issue_placeholder" varchar DEFAULT 'Describe your dental issue or treatment needed (e.g. dental implants, root canal, veneers, aligners...)',
  "submit_label" varchar DEFAULT 'Book Free Consultation',
  "privacy_note" varchar DEFAULT 'Your information is kept confidential and used only to coordinate your dental care.',
  "_uuid" varchar,
  "block_name" varchar
);
ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "name_label" varchar DEFAULT 'Name';
ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "name_placeholder" varchar DEFAULT 'Enter your full name';
ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "email_label" varchar DEFAULT 'Email';
ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "email_placeholder" varchar DEFAULT 'e.g. name@example.com';
ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "location_label" varchar DEFAULT 'Location';
ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "location_placeholder" varchar DEFAULT 'e.g. New Jersey, USA or Hyderabad, India';
ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "phone_field_label" varchar DEFAULT 'Phone Number';
ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "phone_placeholder" varchar DEFAULT 'e.g. +1 (555) 123-4567 or +91 98765 43210';
ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "issue_label" varchar DEFAULT 'What is the issue?';
ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "issue_placeholder" varchar DEFAULT 'Describe your dental issue or treatment needed (e.g. dental implants, root canal, veneers, aligners...)';
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_consultation_form_block_order_idx" ON "_pages_v_blocks_consultation_form_block" ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_consultation_form_block_parent_id_idx" ON "_pages_v_blocks_consultation_form_block" ("_parent_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_consultation_form_block_path_idx" ON "_pages_v_blocks_consultation_form_block" ("_path");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_consultation_form_block_logo_idx" ON "_pages_v_blocks_consultation_form_block" ("logo_id");

CREATE TABLE IF NOT EXISTS "_pages_v_blocks_consultation_form_block_perks" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL REFERENCES "_pages_v_blocks_consultation_form_block"("id") ON DELETE CASCADE,
  "id" serial PRIMARY KEY NOT NULL,
  "text" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_consultation_form_block_perks_order_idx" ON "_pages_v_blocks_consultation_form_block_perks" ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_consultation_form_block_perks_parent_id_idx" ON "_pages_v_blocks_consultation_form_block_perks" ("_parent_id");

DO $$ BEGIN
  CREATE TYPE "enum_consultation_requests_status" AS ENUM ('new', 'contacted', 'scheduled', 'closed');
EXCEPTION WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS "consultation_requests" (
  "id" serial PRIMARY KEY NOT NULL,
  "name" varchar NOT NULL,
  "email" varchar DEFAULT '' NOT NULL,
  "location" varchar NOT NULL,
  "phone" varchar NOT NULL,
  "issue" varchar NOT NULL,
  "status" "enum_consultation_requests_status" DEFAULT 'new',
  "notes" varchar,
  "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
);
ALTER TABLE "consultation_requests" ADD COLUMN IF NOT EXISTS "email" varchar DEFAULT '' NOT NULL;
ALTER TABLE "consultation_requests" DROP COLUMN IF EXISTS "request_type";
DROP TYPE IF EXISTS "enum_consultation_requests_request_type";
CREATE INDEX IF NOT EXISTS "consultation_requests_updated_at_idx" ON "consultation_requests" ("updated_at");
CREATE INDEX IF NOT EXISTS "consultation_requests_created_at_idx" ON "consultation_requests" ("created_at");

ALTER TABLE "payload_locked_documents_rels"
  ADD COLUMN IF NOT EXISTS "consultation_requests_id" integer REFERENCES "consultation_requests"("id") ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_consultation_requests_id_idx"
  ON "payload_locked_documents_rels" ("consultation_requests_id");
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
