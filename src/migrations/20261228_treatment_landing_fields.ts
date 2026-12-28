import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Adds CMS-editable Landing Page Content fields (landingPage group) to the Treatments collection
 * so every section of the Hyderabad treatment landing pages can be edited directly in Admin -> Treatments.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      ALTER TABLE "treatments"
        ADD COLUMN IF NOT EXISTS "landing_page_hero_eyebrow" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_hero_headline" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_hero_subheadline" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_hero_primary_cta_label" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_hero_primary_cta_link" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_hero_secondary_cta_label" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_hero_secondary_cta_link" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_intro_eyebrow" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_intro_heading" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_intro_content" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_overview_heading" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_overview_content" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_benefits_eyebrow" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_benefits_heading" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_mid_cta_heading" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_mid_cta_subheading" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_mid_cta_button_label" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_mid_cta_button_link" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_callout_eyebrow" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_callout_heading" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_callout_content" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_options_eyebrow" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_options_heading" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_pricing_eyebrow" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_pricing_heading" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_pricing_intro" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_pricing_disclaimer" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_steps_heading" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_nri_eyebrow" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_nri_heading" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_nri_content" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_candidate_eyebrow" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_candidate_heading" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_candidate_content" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_why_choose_heading" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_closing_heading" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_closing_subheading" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_closing_button_label" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_closing_button_link" varchar,
        ADD COLUMN IF NOT EXISTS "landing_page_closing_whatsapp_label" varchar;

      CREATE TABLE IF NOT EXISTS "treatments_landing_page_benefits_items" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL REFERENCES "treatments"("id") ON DELETE CASCADE,
        "id" varchar PRIMARY KEY NOT NULL,
        "title" varchar NOT NULL,
        "description" varchar
      );
      CREATE INDEX IF NOT EXISTS "treatments_landing_page_benefits_items_order_idx"
        ON "treatments_landing_page_benefits_items" ("_order");
      CREATE INDEX IF NOT EXISTS "treatments_landing_page_benefits_items_parent_id_idx"
        ON "treatments_landing_page_benefits_items" ("_parent_id");

      CREATE TABLE IF NOT EXISTS "treatments_landing_page_options_items" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL REFERENCES "treatments"("id") ON DELETE CASCADE,
        "id" varchar PRIMARY KEY NOT NULL,
        "title" varchar NOT NULL,
        "description" varchar
      );
      CREATE INDEX IF NOT EXISTS "treatments_landing_page_options_items_order_idx"
        ON "treatments_landing_page_options_items" ("_order");
      CREATE INDEX IF NOT EXISTS "treatments_landing_page_options_items_parent_id_idx"
        ON "treatments_landing_page_options_items" ("_parent_id");

      CREATE TABLE IF NOT EXISTS "treatments_landing_page_pricing_rows" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL REFERENCES "treatments"("id") ON DELETE CASCADE,
        "id" varchar PRIMARY KEY NOT NULL,
        "treatment" varchar NOT NULL,
        "india_cost" varchar NOT NULL
      );
      CREATE INDEX IF NOT EXISTS "treatments_landing_page_pricing_rows_order_idx"
        ON "treatments_landing_page_pricing_rows" ("_order");
      CREATE INDEX IF NOT EXISTS "treatments_landing_page_pricing_rows_parent_id_idx"
        ON "treatments_landing_page_pricing_rows" ("_parent_id");

      CREATE TABLE IF NOT EXISTS "treatments_landing_page_why_choose_items" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL REFERENCES "treatments"("id") ON DELETE CASCADE,
        "id" varchar PRIMARY KEY NOT NULL,
        "title" varchar NOT NULL,
        "description" varchar
      );
      CREATE INDEX IF NOT EXISTS "treatments_landing_page_why_choose_items_order_idx"
        ON "treatments_landing_page_why_choose_items" ("_order");
      CREATE INDEX IF NOT EXISTS "treatments_landing_page_why_choose_items_parent_id_idx"
        ON "treatments_landing_page_why_choose_items" ("_parent_id");
    `),
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      DROP TABLE IF EXISTS "treatments_landing_page_why_choose_items" CASCADE;
      DROP TABLE IF EXISTS "treatments_landing_page_pricing_rows" CASCADE;
      DROP TABLE IF EXISTS "treatments_landing_page_options_items" CASCADE;
      DROP TABLE IF EXISTS "treatments_landing_page_benefits_items" CASCADE;

      ALTER TABLE "treatments"
        DROP COLUMN IF EXISTS "landing_page_closing_whatsapp_label",
        DROP COLUMN IF EXISTS "landing_page_closing_button_link",
        DROP COLUMN IF EXISTS "landing_page_closing_button_label",
        DROP COLUMN IF EXISTS "landing_page_closing_subheading",
        DROP COLUMN IF EXISTS "landing_page_closing_heading",
        DROP COLUMN IF EXISTS "landing_page_why_choose_heading",
        DROP COLUMN IF EXISTS "landing_page_candidate_content",
        DROP COLUMN IF EXISTS "landing_page_candidate_heading",
        DROP COLUMN IF EXISTS "landing_page_candidate_eyebrow",
        DROP COLUMN IF EXISTS "landing_page_nri_content",
        DROP COLUMN IF EXISTS "landing_page_nri_heading",
        DROP COLUMN IF EXISTS "landing_page_nri_eyebrow",
        DROP COLUMN IF EXISTS "landing_page_steps_heading",
        DROP COLUMN IF EXISTS "landing_page_pricing_disclaimer",
        DROP COLUMN IF EXISTS "landing_page_pricing_intro",
        DROP COLUMN IF EXISTS "landing_page_pricing_heading",
        DROP COLUMN IF EXISTS "landing_page_pricing_eyebrow",
        DROP COLUMN IF EXISTS "landing_page_options_heading",
        DROP COLUMN IF EXISTS "landing_page_options_eyebrow",
        DROP COLUMN IF EXISTS "landing_page_callout_content",
        DROP COLUMN IF EXISTS "landing_page_callout_heading",
        DROP COLUMN IF EXISTS "landing_page_callout_eyebrow",
        DROP COLUMN IF EXISTS "landing_page_mid_cta_button_link",
        DROP COLUMN IF EXISTS "landing_page_mid_cta_button_label",
        DROP COLUMN IF EXISTS "landing_page_mid_cta_subheading",
        DROP COLUMN IF EXISTS "landing_page_mid_cta_heading",
        DROP COLUMN IF EXISTS "landing_page_benefits_heading",
        DROP COLUMN IF EXISTS "landing_page_benefits_eyebrow",
        DROP COLUMN IF EXISTS "landing_page_overview_content",
        DROP COLUMN IF EXISTS "landing_page_overview_heading",
        DROP COLUMN IF EXISTS "landing_page_intro_content",
        DROP COLUMN IF EXISTS "landing_page_intro_heading",
        DROP COLUMN IF EXISTS "landing_page_intro_eyebrow",
        DROP COLUMN IF EXISTS "landing_page_hero_secondary_cta_link",
        DROP COLUMN IF EXISTS "landing_page_hero_secondary_cta_label",
        DROP COLUMN IF EXISTS "landing_page_hero_primary_cta_link",
        DROP COLUMN IF EXISTS "landing_page_hero_primary_cta_label",
        DROP COLUMN IF EXISTS "landing_page_hero_subheadline",
        DROP COLUMN IF EXISTS "landing_page_hero_headline",
        DROP COLUMN IF EXISTS "landing_page_hero_eyebrow";
    `),
  )
}
