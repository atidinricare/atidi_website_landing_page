import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Adds optional Search Placeholder field to the Hero block on Pages.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      ALTER TABLE "pages_blocks_hero" ADD COLUMN IF NOT EXISTS "search_placeholder" varchar DEFAULT 'Search treatments, locations...';
      ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN IF NOT EXISTS "search_placeholder" varchar DEFAULT 'Search treatments, locations...';
    `),
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN IF EXISTS "search_placeholder";
      ALTER TABLE "pages_blocks_hero" DROP COLUMN IF EXISTS "search_placeholder";
    `),
  )
}
