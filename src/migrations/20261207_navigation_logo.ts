import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Adds optional dynamic header logo and logo alt text fields to the Navigation global.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      ALTER TABLE "navigation" ADD COLUMN IF NOT EXISTS "logo_id" integer;
      ALTER TABLE "navigation" ADD COLUMN IF NOT EXISTS "logo_alt" varchar DEFAULT 'Atidi NRI Care';
      CREATE INDEX IF NOT EXISTS "navigation_logo_idx" ON "navigation" ("logo_id");
    `),
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      DROP INDEX IF EXISTS "navigation_logo_idx";
      ALTER TABLE "navigation" DROP COLUMN IF EXISTS "logo_alt";
      ALTER TABLE "navigation" DROP COLUMN IF EXISTS "logo_id";
    `),
  )
}
