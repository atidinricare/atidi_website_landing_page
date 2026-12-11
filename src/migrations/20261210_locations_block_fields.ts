import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Adds editable Tab Labels, State Groups Order, and City Card Link Label
 * to the Locations Section block on Pages.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      ALTER TABLE "pages_blocks_locations_block" ADD COLUMN IF NOT EXISTS "india_tab_label" varchar DEFAULT 'Treatment Hospitals';
      ALTER TABLE "pages_blocks_locations_block" ADD COLUMN IF NOT EXISTS "usa_tab_label" varchar DEFAULT 'Follow-up Hospitals';
      ALTER TABLE "pages_blocks_locations_block" ADD COLUMN IF NOT EXISTS "state_order" varchar DEFAULT 'Andhra Pradesh, Telangana, Karnataka, Tamil Nadu';
      ALTER TABLE "pages_blocks_locations_block" ADD COLUMN IF NOT EXISTS "card_link_label" varchar DEFAULT 'View dental clinics in [City]';

      ALTER TABLE "_pages_v_blocks_locations_block" ADD COLUMN IF NOT EXISTS "india_tab_label" varchar DEFAULT 'Treatment Hospitals';
      ALTER TABLE "_pages_v_blocks_locations_block" ADD COLUMN IF NOT EXISTS "usa_tab_label" varchar DEFAULT 'Follow-up Hospitals';
      ALTER TABLE "_pages_v_blocks_locations_block" ADD COLUMN IF NOT EXISTS "state_order" varchar DEFAULT 'Andhra Pradesh, Telangana, Karnataka, Tamil Nadu';
      ALTER TABLE "_pages_v_blocks_locations_block" ADD COLUMN IF NOT EXISTS "card_link_label" varchar DEFAULT 'View dental clinics in [City]';
    `),
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      ALTER TABLE "_pages_v_blocks_locations_block" DROP COLUMN IF EXISTS "card_link_label";
      ALTER TABLE "_pages_v_blocks_locations_block" DROP COLUMN IF EXISTS "state_order";
      ALTER TABLE "_pages_v_blocks_locations_block" DROP COLUMN IF EXISTS "usa_tab_label";
      ALTER TABLE "_pages_v_blocks_locations_block" DROP COLUMN IF EXISTS "india_tab_label";

      ALTER TABLE "pages_blocks_locations_block" DROP COLUMN IF EXISTS "card_link_label";
      ALTER TABLE "pages_blocks_locations_block" DROP COLUMN IF EXISTS "state_order";
      ALTER TABLE "pages_blocks_locations_block" DROP COLUMN IF EXISTS "usa_tab_label";
      ALTER TABLE "pages_blocks_locations_block" DROP COLUMN IF EXISTS "india_tab_label";
    `),
  )
}
