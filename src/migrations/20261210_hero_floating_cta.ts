import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Adds Floating CTA (label and link) fields to the Hero block on Pages.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      ALTER TABLE "pages_blocks_hero" ADD COLUMN IF NOT EXISTS "floating_cta_label" varchar DEFAULT 'Book an Appointment';
      ALTER TABLE "pages_blocks_hero" ADD COLUMN IF NOT EXISTS "floating_cta_link" varchar DEFAULT 'https://app.atidinricare.com/';
      ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN IF NOT EXISTS "floating_cta_label" varchar DEFAULT 'Book an Appointment';
      ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN IF NOT EXISTS "floating_cta_link" varchar DEFAULT 'https://app.atidinricare.com/';
    `),
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN IF EXISTS "floating_cta_link";
      ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN IF EXISTS "floating_cta_label";
      ALTER TABLE "pages_blocks_hero" DROP COLUMN IF EXISTS "floating_cta_link";
      ALTER TABLE "pages_blocks_hero" DROP COLUMN IF EXISTS "floating_cta_label";
    `),
  )
}
