import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Adds the Cost Guide (Dental Treatment Cost) block tables and version mirrors for Pages.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      CREATE TABLE IF NOT EXISTS "pages_blocks_cost_guide_block" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL REFERENCES "pages"("id") ON DELETE CASCADE,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "eyebrow" varchar DEFAULT 'Transparent Pricing',
        "heading" varchar DEFAULT 'Dental treatment cost in India, a clear guide for NRIs',
        "intro" varchar,
        "disclaimer" varchar,
        "cta_label" varchar DEFAULT 'Get My Free Treatment Estimate',
        "cta_link" varchar DEFAULT 'https://app.atidinricare.com/',
        "block_name" varchar
      );
      CREATE INDEX IF NOT EXISTS "pages_blocks_cost_guide_block_order_idx" ON "pages_blocks_cost_guide_block" ("_order");
      CREATE INDEX IF NOT EXISTS "pages_blocks_cost_guide_block_parent_id_idx" ON "pages_blocks_cost_guide_block" ("_parent_id");
      CREATE INDEX IF NOT EXISTS "pages_blocks_cost_guide_block_path_idx" ON "pages_blocks_cost_guide_block" ("_path");

      CREATE TABLE IF NOT EXISTS "pages_blocks_cost_guide_block_rows" (
        "_order" integer NOT NULL,
        "_parent_id" varchar NOT NULL REFERENCES "pages_blocks_cost_guide_block"("id") ON DELETE CASCADE,
        "id" varchar PRIMARY KEY NOT NULL,
        "treatment" varchar,
        "india_cost" varchar,
        "usa_cost" varchar,
        "link" varchar
      );
      CREATE INDEX IF NOT EXISTS "pages_blocks_cost_guide_block_rows_order_idx" ON "pages_blocks_cost_guide_block_rows" ("_order");
      CREATE INDEX IF NOT EXISTS "pages_blocks_cost_guide_block_rows_parent_id_idx" ON "pages_blocks_cost_guide_block_rows" ("_parent_id");

      CREATE TABLE IF NOT EXISTS "pages_blocks_cost_guide_block_notes" (
        "_order" integer NOT NULL,
        "_parent_id" varchar NOT NULL REFERENCES "pages_blocks_cost_guide_block"("id") ON DELETE CASCADE,
        "id" varchar PRIMARY KEY NOT NULL,
        "title" varchar,
        "description" varchar
      );
      CREATE INDEX IF NOT EXISTS "pages_blocks_cost_guide_block_notes_order_idx" ON "pages_blocks_cost_guide_block_notes" ("_order");
      CREATE INDEX IF NOT EXISTS "pages_blocks_cost_guide_block_notes_parent_id_idx" ON "pages_blocks_cost_guide_block_notes" ("_parent_id");

      CREATE TABLE IF NOT EXISTS "_pages_v_blocks_cost_guide_block" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL REFERENCES "_pages_v"("id") ON DELETE CASCADE,
        "_path" text NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "eyebrow" varchar DEFAULT 'Transparent Pricing',
        "heading" varchar DEFAULT 'Dental treatment cost in India, a clear guide for NRIs',
        "intro" varchar,
        "disclaimer" varchar,
        "cta_label" varchar DEFAULT 'Get My Free Treatment Estimate',
        "cta_link" varchar DEFAULT 'https://app.atidinricare.com/',
        "_uuid" varchar,
        "block_name" varchar
      );
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_cost_guide_block_order_idx" ON "_pages_v_blocks_cost_guide_block" ("_order");
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_cost_guide_block_parent_id_idx" ON "_pages_v_blocks_cost_guide_block" ("_parent_id");
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_cost_guide_block_path_idx" ON "_pages_v_blocks_cost_guide_block" ("_path");

      CREATE TABLE IF NOT EXISTS "_pages_v_blocks_cost_guide_block_rows" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL REFERENCES "_pages_v_blocks_cost_guide_block"("id") ON DELETE CASCADE,
        "id" serial PRIMARY KEY NOT NULL,
        "treatment" varchar,
        "india_cost" varchar,
        "usa_cost" varchar,
        "link" varchar,
        "_uuid" varchar
      );
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_cost_guide_block_rows_order_idx" ON "_pages_v_blocks_cost_guide_block_rows" ("_order");
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_cost_guide_block_rows_parent_id_idx" ON "_pages_v_blocks_cost_guide_block_rows" ("_parent_id");

      CREATE TABLE IF NOT EXISTS "_pages_v_blocks_cost_guide_block_notes" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL REFERENCES "_pages_v_blocks_cost_guide_block"("id") ON DELETE CASCADE,
        "id" serial PRIMARY KEY NOT NULL,
        "title" varchar,
        "description" varchar,
        "_uuid" varchar
      );
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_cost_guide_block_notes_order_idx" ON "_pages_v_blocks_cost_guide_block_notes" ("_order");
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_cost_guide_block_notes_parent_id_idx" ON "_pages_v_blocks_cost_guide_block_notes" ("_parent_id");
    `),
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      DROP TABLE IF EXISTS "_pages_v_blocks_cost_guide_block_notes" CASCADE;
      DROP TABLE IF EXISTS "_pages_v_blocks_cost_guide_block_rows" CASCADE;
      DROP TABLE IF EXISTS "_pages_v_blocks_cost_guide_block" CASCADE;
      DROP TABLE IF EXISTS "pages_blocks_cost_guide_block_notes" CASCADE;
      DROP TABLE IF EXISTS "pages_blocks_cost_guide_block_rows" CASCADE;
      DROP TABLE IF EXISTS "pages_blocks_cost_guide_block" CASCADE;
    `),
  )
}
