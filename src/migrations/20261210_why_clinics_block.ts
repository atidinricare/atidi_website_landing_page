import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Adds the Why Atidi Clinics (Section 8) block tables and version mirrors for Pages.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      CREATE TABLE IF NOT EXISTS "pages_blocks_why_clinics_block" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL REFERENCES "pages"("id") ON DELETE CASCADE,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "eyebrow" varchar DEFAULT 'Dental Tourism in India',
        "heading" varchar DEFAULT 'Why NRIs choose India for dental treatment',
        "intro" varchar,
        "vetting_heading" varchar DEFAULT 'How we choose the best dental clinic and the best dentist for you',
        "vetting_intro" varchar,
        "emergency_title" varchar DEFAULT 'Need an emergency dentist?',
        "emergency_text" varchar,
        "near_me_title" varchar DEFAULT 'Searching for a “dentist near me”?',
        "near_me_text" varchar,
        "cta_label" varchar DEFAULT 'Find a Dental Clinic Near Me',
        "cta_link" varchar DEFAULT '#locations',
        "block_name" varchar
      );
      CREATE INDEX IF NOT EXISTS "pages_blocks_why_clinics_block_order_idx" ON "pages_blocks_why_clinics_block" ("_order");
      CREATE INDEX IF NOT EXISTS "pages_blocks_why_clinics_block_parent_id_idx" ON "pages_blocks_why_clinics_block" ("_parent_id");
      CREATE INDEX IF NOT EXISTS "pages_blocks_why_clinics_block_path_idx" ON "pages_blocks_why_clinics_block" ("_path");

      CREATE TABLE IF NOT EXISTS "pages_blocks_why_clinics_block_highlights" (
        "_order" integer NOT NULL,
        "_parent_id" varchar NOT NULL REFERENCES "pages_blocks_why_clinics_block"("id") ON DELETE CASCADE,
        "id" varchar PRIMARY KEY NOT NULL,
        "title" varchar,
        "description" varchar
      );
      CREATE INDEX IF NOT EXISTS "pages_blocks_why_clinics_block_highlights_order_idx" ON "pages_blocks_why_clinics_block_highlights" ("_order");
      CREATE INDEX IF NOT EXISTS "pages_blocks_why_clinics_block_highlights_parent_id_idx" ON "pages_blocks_why_clinics_block_highlights" ("_parent_id");

      CREATE TABLE IF NOT EXISTS "pages_blocks_why_clinics_block_vetting_checklist" (
        "_order" integer NOT NULL,
        "_parent_id" varchar NOT NULL REFERENCES "pages_blocks_why_clinics_block"("id") ON DELETE CASCADE,
        "id" varchar PRIMARY KEY NOT NULL,
        "item" varchar
      );
      CREATE INDEX IF NOT EXISTS "pages_blocks_why_clinics_block_vetting_checklist_order_idx" ON "pages_blocks_why_clinics_block_vetting_checklist" ("_order");
      CREATE INDEX IF NOT EXISTS "pages_blocks_why_clinics_block_vetting_checklist_parent_id_idx" ON "pages_blocks_why_clinics_block_vetting_checklist" ("_parent_id");

      CREATE TABLE IF NOT EXISTS "_pages_v_blocks_why_clinics_block" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL REFERENCES "_pages_v"("id") ON DELETE CASCADE,
        "_path" text NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "eyebrow" varchar DEFAULT 'Dental Tourism in India',
        "heading" varchar DEFAULT 'Why NRIs choose India for dental treatment',
        "intro" varchar,
        "vetting_heading" varchar DEFAULT 'How we choose the best dental clinic and the best dentist for you',
        "vetting_intro" varchar,
        "emergency_title" varchar DEFAULT 'Need an emergency dentist?',
        "emergency_text" varchar,
        "near_me_title" varchar DEFAULT 'Searching for a “dentist near me”?',
        "near_me_text" varchar,
        "cta_label" varchar DEFAULT 'Find a Dental Clinic Near Me',
        "cta_link" varchar DEFAULT '#locations',
        "_uuid" varchar,
        "block_name" varchar
      );
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_why_clinics_block_order_idx" ON "_pages_v_blocks_why_clinics_block" ("_order");
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_why_clinics_block_parent_id_idx" ON "_pages_v_blocks_why_clinics_block" ("_parent_id");
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_why_clinics_block_path_idx" ON "_pages_v_blocks_why_clinics_block" ("_path");

      CREATE TABLE IF NOT EXISTS "_pages_v_blocks_why_clinics_block_highlights" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL REFERENCES "_pages_v_blocks_why_clinics_block"("id") ON DELETE CASCADE,
        "id" serial PRIMARY KEY NOT NULL,
        "title" varchar,
        "description" varchar,
        "_uuid" varchar
      );
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_why_clinics_block_highlights_order_idx" ON "_pages_v_blocks_why_clinics_block_highlights" ("_order");
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_why_clinics_block_highlights_parent_id_idx" ON "_pages_v_blocks_why_clinics_block_highlights" ("_parent_id");

      CREATE TABLE IF NOT EXISTS "_pages_v_blocks_why_clinics_block_vetting_checklist" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL REFERENCES "_pages_v_blocks_why_clinics_block"("id") ON DELETE CASCADE,
        "id" serial PRIMARY KEY NOT NULL,
        "item" varchar,
        "_uuid" varchar
      );
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_why_clinics_block_vetting_checklist_order_idx" ON "_pages_v_blocks_why_clinics_block_vetting_checklist" ("_order");
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_why_clinics_block_vetting_checklist_parent_id_idx" ON "_pages_v_blocks_why_clinics_block_vetting_checklist" ("_parent_id");
    `),
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      DROP TABLE IF EXISTS "_pages_v_blocks_why_clinics_block_vetting_checklist" CASCADE;
      DROP TABLE IF EXISTS "_pages_v_blocks_why_clinics_block_highlights" CASCADE;
      DROP TABLE IF EXISTS "_pages_v_blocks_why_clinics_block" CASCADE;
      DROP TABLE IF EXISTS "pages_blocks_why_clinics_block_vetting_checklist" CASCADE;
      DROP TABLE IF EXISTS "pages_blocks_why_clinics_block_highlights" CASCADE;
      DROP TABLE IF EXISTS "pages_blocks_why_clinics_block" CASCADE;
    `),
  )
}
