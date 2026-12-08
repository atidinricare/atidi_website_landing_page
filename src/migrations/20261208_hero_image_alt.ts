import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Adds optional Collage / Background Image Alt Text field to the Hero block on Pages.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      ALTER TABLE "pages_blocks_hero" ADD COLUMN IF NOT EXISTS "background_image_alt" varchar DEFAULT 'Atidi NRI Care — patients, doctors, and clinics';
      ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN IF NOT EXISTS "background_image_alt" varchar DEFAULT 'Atidi NRI Care — patients, doctors, and clinics';
    `),
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN IF EXISTS "background_image_alt";
      ALTER TABLE "pages_blocks_hero" DROP COLUMN IF EXISTS "background_image_alt";
    `),
  )
}
