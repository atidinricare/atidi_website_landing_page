import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Adds Showcase Images array tables to the Dental Tourism (whyClinicsBlock) block on Pages.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      CREATE TABLE IF NOT EXISTS "pages_blocks_why_clinics_block_images" (
        "_order" integer NOT NULL,
        "_parent_id" varchar NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "image_id" integer REFERENCES "media"("id") ON DELETE SET NULL,
        "alt" varchar DEFAULT 'Atidi Dental Tourism in India',
        "tag" varchar,
        "caption" varchar
      );
      CREATE INDEX IF NOT EXISTS "pages_blocks_why_clinics_block_images_order_idx" ON "pages_blocks_why_clinics_block_images" ("_order");
      CREATE INDEX IF NOT EXISTS "pages_blocks_why_clinics_block_images_parent_id_idx" ON "pages_blocks_why_clinics_block_images" ("_parent_id");
      CREATE INDEX IF NOT EXISTS "pages_blocks_why_clinics_block_images_image_idx" ON "pages_blocks_why_clinics_block_images" ("image_id");
      DO $$ BEGIN
        IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_why_clinics_block_images_parent_id_fk') THEN
          ALTER TABLE "pages_blocks_why_clinics_block_images"
            ADD CONSTRAINT "pages_blocks_why_clinics_block_images_parent_id_fk"
            FOREIGN KEY ("_parent_id") REFERENCES "pages_blocks_why_clinics_block"("id") ON DELETE CASCADE;
        END IF;
      END $$;

      CREATE TABLE IF NOT EXISTS "_pages_v_blocks_why_clinics_block_images" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "image_id" integer REFERENCES "media"("id") ON DELETE SET NULL,
        "alt" varchar DEFAULT 'Atidi Dental Tourism in India',
        "tag" varchar,
        "caption" varchar,
        "_uuid" varchar
      );
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_why_clinics_block_images_order_idx" ON "_pages_v_blocks_why_clinics_block_images" ("_order");
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_why_clinics_block_images_parent_id_idx" ON "_pages_v_blocks_why_clinics_block_images" ("_parent_id");
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_why_clinics_block_images_image_idx" ON "_pages_v_blocks_why_clinics_block_images" ("image_id");
      DO $$ BEGIN
        IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_why_clinics_block_images_parent_id_fk') THEN
          ALTER TABLE "_pages_v_blocks_why_clinics_block_images"
            ADD CONSTRAINT "_pages_v_blocks_why_clinics_block_images_parent_id_fk"
            FOREIGN KEY ("_parent_id") REFERENCES "_pages_v_blocks_why_clinics_block"("id") ON DELETE CASCADE;
        END IF;
      END $$;
    `),
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      DROP TABLE IF EXISTS "_pages_v_blocks_why_clinics_block_images";
      DROP TABLE IF EXISTS "pages_blocks_why_clinics_block_images";
    `),
  )
}
