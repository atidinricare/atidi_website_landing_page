import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Adds optional OG Title and OG Description overrides to SEO-enabled collections
 * so social link previews can differ from Google SEO title/meta description.
 */
const COLUMNS: Array<[table: string, column: string, type: string]> = [
  ['pages', 'meta_og_title', 'varchar'],
  ['pages', 'meta_og_description', 'varchar'],
  ['posts', 'meta_og_title', 'varchar'],
  ['posts', 'meta_og_description', 'varchar'],
  ['treatments', 'meta_og_title', 'varchar'],
  ['treatments', 'meta_og_description', 'varchar'],
  ['locations', 'meta_og_title', 'varchar'],
  ['locations', 'meta_og_description', 'varchar'],
  ['_pages_v', 'version_meta_og_title', 'varchar'],
  ['_pages_v', 'version_meta_og_description', 'varchar'],
  ['_posts_v', 'version_meta_og_title', 'varchar'],
  ['_posts_v', 'version_meta_og_description', 'varchar'],
]

export async function up({ db }: MigrateUpArgs): Promise<void> {
  for (const [table, column, type] of COLUMNS) {
    await db.execute(
      sql.raw(`ALTER TABLE "${table}" ADD COLUMN IF NOT EXISTS "${column}" ${type};`),
    )
  }
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  for (const [table, column] of COLUMNS) {
    await db.execute(sql.raw(`ALTER TABLE "${table}" DROP COLUMN IF EXISTS "${column}";`))
  }
}
