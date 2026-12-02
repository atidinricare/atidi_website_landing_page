import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Payload 4.0 schema delta against the restored ATIDI dev database.
// Generated from the v4 schema snapshot; the sizes -> variants rename is
// handled by the preceding predefined migration.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql.raw(`
DO $$ BEGIN CREATE TYPE "public"."enum_payload_llm_instructions_entity_type" AS ENUM('collection', 'global'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
CREATE TABLE IF NOT EXISTS "public"."payload_llm_instructions" (
  "id" varchar NOT NULL,
  "entity_slug" varchar NOT NULL,
  "entity_type" "public"."enum_payload_llm_instructions_entity_type" NOT NULL,
  "additional_instructions" jsonb,
  "updated_at" timestamp(3) with time zone NOT NULL DEFAULT now(),
  "created_at" timestamp(3) with time zone NOT NULL DEFAULT now(),
  PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "payload_llm_instructions_entity_slug_idx" ON "public"."payload_llm_instructions" USING btree ("entity_slug");
CREATE INDEX IF NOT EXISTS "payload_llm_instructions_updated_at_idx" ON "public"."payload_llm_instructions" USING btree ("updated_at");
CREATE INDEX IF NOT EXISTS "payload_llm_instructions_created_at_idx" ON "public"."payload_llm_instructions" USING btree ("created_at");
CREATE TABLE IF NOT EXISTS "public"."payload_llm_instructions_rels" (
  "id" serial NOT NULL,
  "order" integer,
  "parent_id" varchar NOT NULL,
  "path" varchar NOT NULL,
  "users_id" integer,
  PRIMARY KEY ("id"),
  FOREIGN KEY ("parent_id") REFERENCES "public"."payload_llm_instructions" ("id") ON DELETE CASCADE,
  FOREIGN KEY ("users_id") REFERENCES "public"."users" ("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "payload_llm_instructions_rels_order_idx" ON "public"."payload_llm_instructions_rels" USING btree ("order");
CREATE INDEX IF NOT EXISTS "payload_llm_instructions_rels_parent_idx" ON "public"."payload_llm_instructions_rels" USING btree ("parent_id");
CREATE INDEX IF NOT EXISTS "payload_llm_instructions_rels_path_idx" ON "public"."payload_llm_instructions_rels" USING btree ("path");
CREATE INDEX IF NOT EXISTS "payload_llm_instructions_rels_users_id_idx" ON "public"."payload_llm_instructions_rels" USING btree ("users_id");
ALTER TABLE "public"."users_sessions" ADD COLUMN IF NOT EXISTS "refresh_count" numeric;
ALTER TABLE "public"."users_sessions" ADD COLUMN IF NOT EXISTS "refreshed_at" timestamp(3) with time zone;
ALTER TABLE "public"."users_sessions" ADD COLUMN IF NOT EXISTS "label" varchar;
ALTER TABLE "public"."users_sessions" ADD COLUMN IF NOT EXISTS "type" varchar;
ALTER TABLE "public"."users_sessions" ADD COLUMN IF NOT EXISTS "metadata" jsonb;
ALTER TABLE "public"."users" ADD COLUMN IF NOT EXISTS "reset_password_requested_at" timestamp(3) with time zone;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "_objectkey" varchar;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "_stored" boolean;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "_transforms" jsonb;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "original_filename" varchar;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "original_url" varchar;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "original_mime_type" varchar;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "original_filesize" numeric;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "original_width" numeric;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "original_height" numeric;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "original_prefix" varchar;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "original__objectkey" varchar;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "original__stored" boolean;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "variants_thumbnail_prefix" varchar;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "variants_thumbnail__objectkey" varchar;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "variants_thumbnail__stored" boolean;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "variants_card_prefix" varchar;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "variants_card__objectkey" varchar;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "variants_card__stored" boolean;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "variants_hero_prefix" varchar;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "variants_hero__objectkey" varchar;
ALTER TABLE "public"."media" ADD COLUMN IF NOT EXISTS "variants_hero__stored" boolean;
CREATE INDEX IF NOT EXISTS "media_original_original_filename_idx" ON "public"."media" USING btree ("original_filename");
  `))
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql.raw(`
DROP INDEX IF EXISTS "public"."media_original_original_filename_idx";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "variants_hero__stored";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "variants_hero__objectkey";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "variants_hero_prefix";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "variants_card__stored";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "variants_card__objectkey";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "variants_card_prefix";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "variants_thumbnail__stored";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "variants_thumbnail__objectkey";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "variants_thumbnail_prefix";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "original__stored";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "original__objectkey";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "original_prefix";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "original_height";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "original_width";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "original_filesize";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "original_mime_type";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "original_url";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "original_filename";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "_transforms";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "_stored";
ALTER TABLE "public"."media" DROP COLUMN IF EXISTS "_objectkey";
ALTER TABLE "public"."users" DROP COLUMN IF EXISTS "reset_password_requested_at";
ALTER TABLE "public"."users_sessions" DROP COLUMN IF EXISTS "metadata";
ALTER TABLE "public"."users_sessions" DROP COLUMN IF EXISTS "type";
ALTER TABLE "public"."users_sessions" DROP COLUMN IF EXISTS "label";
ALTER TABLE "public"."users_sessions" DROP COLUMN IF EXISTS "refreshed_at";
ALTER TABLE "public"."users_sessions" DROP COLUMN IF EXISTS "refresh_count";
DROP TABLE IF EXISTS "public"."payload_llm_instructions_rels" CASCADE;
DROP TABLE IF EXISTS "public"."payload_llm_instructions" CASCADE;
DROP TYPE IF EXISTS "public"."enum_payload_llm_instructions_entity_type";
  `))
}
