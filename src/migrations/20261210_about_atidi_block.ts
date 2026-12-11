import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Adds the About Atidi (Section 10) block tables and version mirrors for Pages.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      CREATE TABLE IF NOT EXISTS "pages_blocks_about_atidi_block" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL REFERENCES "pages"("id") ON DELETE CASCADE,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "eyebrow" varchar DEFAULT 'About Atidi',
        "heading" varchar DEFAULT 'Built for NRIs. Open to everyone.',
        "paragraph1" varchar,
        "paragraph2" varchar,
        "block_name" varchar
      );
      CREATE INDEX IF NOT EXISTS "pages_blocks_about_atidi_block_order_idx" ON "pages_blocks_about_atidi_block" ("_order");
      CREATE INDEX IF NOT EXISTS "pages_blocks_about_atidi_block_parent_id_idx" ON "pages_blocks_about_atidi_block" ("_parent_id");
      CREATE INDEX IF NOT EXISTS "pages_blocks_about_atidi_block_path_idx" ON "pages_blocks_about_atidi_block" ("_path");

      CREATE TABLE IF NOT EXISTS "pages_blocks_about_atidi_block_pillars" (
        "_order" integer NOT NULL,
        "_parent_id" varchar NOT NULL REFERENCES "pages_blocks_about_atidi_block"("id") ON DELETE CASCADE,
        "id" varchar PRIMARY KEY NOT NULL,
        "text" varchar
      );
      CREATE INDEX IF NOT EXISTS "pages_blocks_about_atidi_block_pillars_order_idx" ON "pages_blocks_about_atidi_block_pillars" ("_order");
      CREATE INDEX IF NOT EXISTS "pages_blocks_about_atidi_block_pillars_parent_id_idx" ON "pages_blocks_about_atidi_block_pillars" ("_parent_id");

      CREATE TABLE IF NOT EXISTS "_pages_v_blocks_about_atidi_block" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL REFERENCES "_pages_v"("id") ON DELETE CASCADE,
        "_path" text NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "eyebrow" varchar DEFAULT 'About Atidi',
        "heading" varchar DEFAULT 'Built for NRIs. Open to everyone.',
        "paragraph1" varchar,
        "paragraph2" varchar,
        "_uuid" varchar,
        "block_name" varchar
      );
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_about_atidi_block_order_idx" ON "_pages_v_blocks_about_atidi_block" ("_order");
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_about_atidi_block_parent_id_idx" ON "_pages_v_blocks_about_atidi_block" ("_parent_id");
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_about_atidi_block_path_idx" ON "_pages_v_blocks_about_atidi_block" ("_path");

      CREATE TABLE IF NOT EXISTS "_pages_v_blocks_about_atidi_block_pillars" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL REFERENCES "_pages_v_blocks_about_atidi_block"("id") ON DELETE CASCADE,
        "id" serial PRIMARY KEY NOT NULL,
        "text" varchar,
        "_uuid" varchar
      );
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_about_atidi_block_pillars_order_idx" ON "_pages_v_blocks_about_atidi_block_pillars" ("_order");
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_about_atidi_block_pillars_parent_id_idx" ON "_pages_v_blocks_about_atidi_block_pillars" ("_parent_id");
    `),
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      DROP TABLE IF EXISTS "_pages_v_blocks_about_atidi_block_pillars" CASCADE;
      DROP TABLE IF EXISTS "_pages_v_blocks_about_atidi_block" CASCADE;
      DROP TABLE IF EXISTS "pages_blocks_about_atidi_block_pillars" CASCADE;
      DROP TABLE IF EXISTS "pages_blocks_about_atidi_block" CASCADE;
    `),
  )
}
