import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

// Client page blocks and clinic/testimonial fields, including draft/version tables.
// Some restored databases already contain these fields: retain their existing data.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql.raw(`
CREATE TABLE IF NOT EXISTS "pages_blocks_hero_stats" (
	"_order" integer NOT NULL,
	"_parent_id" varchar NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"value" varchar,
	"label" varchar,
	"prefix" varchar,
	"suffix" varchar
);

CREATE TABLE IF NOT EXISTS "pages_blocks_trust_banner_items" (
	"_order" integer NOT NULL,
	"_parent_id" varchar NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"icon" varchar DEFAULT 'hospital',
	"number" varchar,
	"title" varchar,
	"subtitle" varchar
);

CREATE TABLE IF NOT EXISTS "pages_blocks_trust_banner_media_logos" (
	"_order" integer NOT NULL,
	"_parent_id" varchar NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"name" varchar,
	"image_id" integer
);

CREATE TABLE IF NOT EXISTS "pages_blocks_trust_banner" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"_path" text NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"media_heading" varchar DEFAULT 'As Featured In',
	"block_name" varchar
);

CREATE TABLE IF NOT EXISTS "pages_blocks_how_it_works_block_steps" (
	"_order" integer NOT NULL,
	"_parent_id" varchar NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"number" varchar DEFAULT '01',
	"title" varchar,
	"description" varchar,
	"icon" varchar DEFAULT 'Calendar'
);

CREATE TABLE IF NOT EXISTS "pages_blocks_how_it_works_block" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"_path" text NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"eyebrow" varchar DEFAULT 'Process',
	"title" varchar DEFAULT 'Three
simple
steps.',
	"icon_image_id" integer,
	"icon_image_url" varchar DEFAULT '/Suitcase_flight.png',
	"bg_number" varchar DEFAULT '03',
	"block_name" varchar
);

CREATE TABLE IF NOT EXISTS "pages_blocks_clinics_block" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"_path" text NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"heading" varchar DEFAULT 'Partner Dental Hospitals & Clinics',
	"subheading" varchar,
	"block_name" varchar
);

CREATE TABLE IF NOT EXISTS "pages_blocks_testimonials_block" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"_path" text NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"eyebrow" varchar DEFAULT 'Testimonials',
	"heading" varchar DEFAULT 'Their words,
their journey.',
	"subheading" varchar DEFAULT 'Patients who travelled for treatment, in their own words',
	"show_featured_only" boolean DEFAULT false,
	"block_name" varchar
);

CREATE TABLE IF NOT EXISTS "pages_blocks_cta_block_screens" (
	"_order" integer NOT NULL,
	"_parent_id" varchar NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"image_id" integer,
	"image_url" varchar,
	"label" varchar DEFAULT '01',
	"caption" varchar
);

CREATE TABLE IF NOT EXISTS "_pages_v_blocks_hero_stats" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"value" varchar,
	"label" varchar,
	"prefix" varchar,
	"suffix" varchar,
	"_uuid" varchar
);

CREATE TABLE IF NOT EXISTS "_pages_v_blocks_trust_banner_items" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"icon" varchar DEFAULT 'hospital',
	"number" varchar,
	"title" varchar,
	"subtitle" varchar,
	"_uuid" varchar
);

CREATE TABLE IF NOT EXISTS "_pages_v_blocks_trust_banner_media_logos" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar,
	"image_id" integer,
	"_uuid" varchar
);

CREATE TABLE IF NOT EXISTS "_pages_v_blocks_trust_banner" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"_path" text NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"media_heading" varchar DEFAULT 'As Featured In',
	"_uuid" varchar,
	"block_name" varchar
);

CREATE TABLE IF NOT EXISTS "_pages_v_blocks_how_it_works_block_steps" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"number" varchar DEFAULT '01',
	"title" varchar,
	"description" varchar,
	"icon" varchar DEFAULT 'Calendar',
	"_uuid" varchar
);

CREATE TABLE IF NOT EXISTS "_pages_v_blocks_how_it_works_block" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"_path" text NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"eyebrow" varchar DEFAULT 'Process',
	"title" varchar DEFAULT 'Three
simple
steps.',
	"icon_image_id" integer,
	"icon_image_url" varchar DEFAULT '/Suitcase_flight.png',
	"bg_number" varchar DEFAULT '03',
	"_uuid" varchar,
	"block_name" varchar
);

CREATE TABLE IF NOT EXISTS "_pages_v_blocks_clinics_block" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"_path" text NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"heading" varchar DEFAULT 'Partner Dental Hospitals & Clinics',
	"subheading" varchar,
	"_uuid" varchar,
	"block_name" varchar
);

CREATE TABLE IF NOT EXISTS "_pages_v_blocks_testimonials_block" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"_path" text NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"eyebrow" varchar DEFAULT 'Testimonials',
	"heading" varchar DEFAULT 'Their words,
their journey.',
	"subheading" varchar DEFAULT 'Patients who travelled for treatment, in their own words',
	"show_featured_only" boolean DEFAULT false,
	"_uuid" varchar,
	"block_name" varchar
);

CREATE TABLE IF NOT EXISTS "_pages_v_blocks_cta_block_screens" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"image_id" integer,
	"image_url" varchar,
	"label" varchar DEFAULT '01',
	"caption" varchar,
	"_uuid" varchar
);

ALTER TABLE "clinics" ALTER COLUMN "status" SET DEFAULT 'published';
ALTER TABLE "clinics" ALTER COLUMN "location_id" DROP NOT NULL;
ALTER TABLE "pages_blocks_treatments_block" ALTER COLUMN "heading" SET DEFAULT 'World-class
procedures,
*fraction* of the
cost.';
ALTER TABLE "pages_blocks_treatments_block" ALTER COLUMN "subheading" SET DEFAULT 'Click on treatment to see full details and procedure information';
ALTER TABLE "pages_blocks_locations_block" ALTER COLUMN "heading" SET DEFAULT 'Treatment in India, follow-up in America.';
ALTER TABLE "pages_blocks_locations_block" ALTER COLUMN "subheading" SET DEFAULT 'Our network spans 23 South Indian cities and 10 USA states for seamless care continuity';
ALTER TABLE "pages_blocks_faq_block" ALTER COLUMN "heading" SET DEFAULT 'Questions,
answered.';
ALTER TABLE "pages_blocks_cta_block" ALTER COLUMN "heading" SET DEFAULT 'Ready to start your dental journey?';
ALTER TABLE "pages_blocks_cta_block" ALTER COLUMN "style" SET DEFAULT 'premium';
ALTER TABLE "_pages_v_blocks_treatments_block" ALTER COLUMN "heading" SET DEFAULT 'World-class
procedures,
*fraction* of the
cost.';
ALTER TABLE "_pages_v_blocks_treatments_block" ALTER COLUMN "subheading" SET DEFAULT 'Click on treatment to see full details and procedure information';
ALTER TABLE "_pages_v_blocks_locations_block" ALTER COLUMN "heading" SET DEFAULT 'Treatment in India, follow-up in America.';
ALTER TABLE "_pages_v_blocks_locations_block" ALTER COLUMN "subheading" SET DEFAULT 'Our network spans 23 South Indian cities and 10 USA states for seamless care continuity';
ALTER TABLE "_pages_v_blocks_faq_block" ALTER COLUMN "heading" SET DEFAULT 'Questions,
answered.';
ALTER TABLE "_pages_v_blocks_cta_block" ALTER COLUMN "heading" SET DEFAULT 'Ready to start your dental journey?';
ALTER TABLE "_pages_v_blocks_cta_block" ALTER COLUMN "style" SET DEFAULT 'premium';
ALTER TABLE "clinics" ADD COLUMN IF NOT EXISTS "city" varchar;
ALTER TABLE "testimonials" ADD COLUMN IF NOT EXISTS "image_id" integer;
ALTER TABLE "pages_blocks_treatments_block" ADD COLUMN IF NOT EXISTS "eyebrow" varchar DEFAULT 'Treatments';
ALTER TABLE "pages_blocks_locations_block" ADD COLUMN IF NOT EXISTS "eyebrow" varchar DEFAULT 'Our Network';
ALTER TABLE "pages_blocks_locations_block" ADD COLUMN IF NOT EXISTS "india_count" varchar DEFAULT '23';
ALTER TABLE "pages_blocks_locations_block" ADD COLUMN IF NOT EXISTS "india_label" varchar DEFAULT 'South Indian Cities';
ALTER TABLE "pages_blocks_locations_block" ADD COLUMN IF NOT EXISTS "us_count" varchar DEFAULT '10';
ALTER TABLE "pages_blocks_locations_block" ADD COLUMN IF NOT EXISTS "us_label" varchar DEFAULT 'USA States';
ALTER TABLE "pages_blocks_faq_block" ADD COLUMN IF NOT EXISTS "eyebrow" varchar DEFAULT 'FAQ';
ALTER TABLE "pages_blocks_faq_block" ADD COLUMN IF NOT EXISTS "subheading" varchar DEFAULT 'Everything you need to know about your dental journey with us';
ALTER TABLE "pages_blocks_faq_block" ADD COLUMN IF NOT EXISTS "banner_line1" varchar DEFAULT 'Every step,';
ALTER TABLE "pages_blocks_faq_block" ADD COLUMN IF NOT EXISTS "banner_line2" varchar DEFAULT 'cared for.';
ALTER TABLE "pages_blocks_faq_block" ADD COLUMN IF NOT EXISTS "banner_subtitle" varchar DEFAULT 'From consultation to return, our Care Manager will coordinate your entire dental journey so you can focus on what matters.';
ALTER TABLE "pages_blocks_cta_block" ADD COLUMN IF NOT EXISTS "eyebrow" varchar DEFAULT 'Start Your Journey';
ALTER TABLE "_pages_v_blocks_treatments_block" ADD COLUMN IF NOT EXISTS "eyebrow" varchar DEFAULT 'Treatments';
ALTER TABLE "_pages_v_blocks_locations_block" ADD COLUMN IF NOT EXISTS "eyebrow" varchar DEFAULT 'Our Network';
ALTER TABLE "_pages_v_blocks_locations_block" ADD COLUMN IF NOT EXISTS "india_count" varchar DEFAULT '23';
ALTER TABLE "_pages_v_blocks_locations_block" ADD COLUMN IF NOT EXISTS "india_label" varchar DEFAULT 'South Indian Cities';
ALTER TABLE "_pages_v_blocks_locations_block" ADD COLUMN IF NOT EXISTS "us_count" varchar DEFAULT '10';
ALTER TABLE "_pages_v_blocks_locations_block" ADD COLUMN IF NOT EXISTS "us_label" varchar DEFAULT 'USA States';
ALTER TABLE "_pages_v_blocks_faq_block" ADD COLUMN IF NOT EXISTS "eyebrow" varchar DEFAULT 'FAQ';
ALTER TABLE "_pages_v_blocks_faq_block" ADD COLUMN IF NOT EXISTS "subheading" varchar DEFAULT 'Everything you need to know about your dental journey with us';
ALTER TABLE "_pages_v_blocks_faq_block" ADD COLUMN IF NOT EXISTS "banner_line1" varchar DEFAULT 'Every step,';
ALTER TABLE "_pages_v_blocks_faq_block" ADD COLUMN IF NOT EXISTS "banner_line2" varchar DEFAULT 'cared for.';
ALTER TABLE "_pages_v_blocks_faq_block" ADD COLUMN IF NOT EXISTS "banner_subtitle" varchar DEFAULT 'From consultation to return, our Care Manager will coordinate your entire dental journey so you can focus on what matters.';
ALTER TABLE "_pages_v_blocks_cta_block" ADD COLUMN IF NOT EXISTS "eyebrow" varchar DEFAULT 'Start Your Journey';
-- Align imported version IDs with Payload's integer version schema before adding foreign keys.
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name IN ('_pages_v_blocks_trust_banner_items', '_pages_v_blocks_trust_banner')
      AND column_name = 'id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_trust_banner_items" DROP CONSTRAINT IF EXISTS "_pages_v_blocks_trust_banner_items_parent_id_fk";
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name IN ('_pages_v_blocks_trust_banner_media_logos', '_pages_v_blocks_trust_banner')
      AND column_name = 'id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_trust_banner_media_logos" DROP CONSTRAINT IF EXISTS "_pages_v_blocks_trust_banner_media_logos_parent_id_fk";
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name IN ('_pages_v_blocks_how_it_works_block_steps', '_pages_v_blocks_how_it_works_block')
      AND column_name = 'id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_how_it_works_block_steps" DROP CONSTRAINT IF EXISTS "_pages_v_blocks_how_it_works_block_steps_parent_id_fk";
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_hero_stats'
      AND column_name = 'id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_hero_stats" ALTER COLUMN "id" TYPE integer USING "id"::integer;
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_hero_stats'
      AND column_name = '_parent_id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_hero_stats" ALTER COLUMN "_parent_id" TYPE integer USING "_parent_id"::integer;
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_trust_banner_items'
      AND column_name = 'id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_trust_banner_items" ALTER COLUMN "id" TYPE integer USING "id"::integer;
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_trust_banner_items'
      AND column_name = '_parent_id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_trust_banner_items" ALTER COLUMN "_parent_id" TYPE integer USING "_parent_id"::integer;
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_trust_banner_media_logos'
      AND column_name = 'id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_trust_banner_media_logos" ALTER COLUMN "id" TYPE integer USING "id"::integer;
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_trust_banner_media_logos'
      AND column_name = '_parent_id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_trust_banner_media_logos" ALTER COLUMN "_parent_id" TYPE integer USING "_parent_id"::integer;
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_trust_banner'
      AND column_name = 'id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_trust_banner" ALTER COLUMN "id" TYPE integer USING "id"::integer;
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_trust_banner'
      AND column_name = '_parent_id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_trust_banner" ALTER COLUMN "_parent_id" TYPE integer USING "_parent_id"::integer;
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_how_it_works_block_steps'
      AND column_name = 'id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_how_it_works_block_steps" ALTER COLUMN "id" TYPE integer USING "id"::integer;
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_how_it_works_block_steps'
      AND column_name = '_parent_id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_how_it_works_block_steps" ALTER COLUMN "_parent_id" TYPE integer USING "_parent_id"::integer;
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_how_it_works_block'
      AND column_name = 'id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_how_it_works_block" ALTER COLUMN "id" TYPE integer USING "id"::integer;
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_how_it_works_block'
      AND column_name = '_parent_id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_how_it_works_block" ALTER COLUMN "_parent_id" TYPE integer USING "_parent_id"::integer;
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_clinics_block'
      AND column_name = 'id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_clinics_block" ALTER COLUMN "id" TYPE integer USING "id"::integer;
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_clinics_block'
      AND column_name = '_parent_id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_clinics_block" ALTER COLUMN "_parent_id" TYPE integer USING "_parent_id"::integer;
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_testimonials_block'
      AND column_name = 'id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_testimonials_block" ALTER COLUMN "id" TYPE integer USING "id"::integer;
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_testimonials_block'
      AND column_name = '_parent_id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_testimonials_block" ALTER COLUMN "_parent_id" TYPE integer USING "_parent_id"::integer;
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_cta_block_screens'
      AND column_name = 'id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_cta_block_screens" ALTER COLUMN "id" TYPE integer USING "id"::integer;
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_cta_block_screens'
      AND column_name = '_parent_id' AND data_type <> 'integer') THEN
    ALTER TABLE "_pages_v_blocks_cta_block_screens" ALTER COLUMN "_parent_id" TYPE integer USING "_parent_id"::integer;
  END IF;
END $$;
-- A restored table can keep an older column type. CREATE TABLE IF NOT EXISTS
-- does not change it, and Postgres rejects a foreign key between text and integer.
DO $$
DECLARE
  rel record;
  src_type text;
  ref_type text;
BEGIN
  FOR rel IN
    SELECT * FROM (VALUES
      ('pages_blocks_hero_stats', '_parent_id', 'pages_blocks_hero', 'id'),
      ('pages_blocks_trust_banner_items', '_parent_id', 'pages_blocks_trust_banner', 'id'),
      ('pages_blocks_trust_banner_media_logos', 'image_id', 'media', 'id'),
      ('pages_blocks_trust_banner_media_logos', '_parent_id', 'pages_blocks_trust_banner', 'id'),
      ('pages_blocks_trust_banner', '_parent_id', 'pages', 'id'),
      ('pages_blocks_how_it_works_block_steps', '_parent_id', 'pages_blocks_how_it_works_block', 'id'),
      ('pages_blocks_how_it_works_block', 'icon_image_id', 'media', 'id'),
      ('pages_blocks_how_it_works_block', '_parent_id', 'pages', 'id'),
      ('pages_blocks_clinics_block', '_parent_id', 'pages', 'id'),
      ('pages_blocks_testimonials_block', '_parent_id', 'pages', 'id'),
      ('pages_blocks_cta_block_screens', 'image_id', 'media', 'id'),
      ('pages_blocks_cta_block_screens', '_parent_id', 'pages_blocks_cta_block', 'id'),
      ('_pages_v_blocks_hero_stats', '_parent_id', '_pages_v_blocks_hero', 'id'),
      ('_pages_v_blocks_trust_banner_items', '_parent_id', '_pages_v_blocks_trust_banner', 'id'),
      ('_pages_v_blocks_trust_banner_media_logos', 'image_id', 'media', 'id'),
      ('_pages_v_blocks_trust_banner_media_logos', '_parent_id', '_pages_v_blocks_trust_banner', 'id'),
      ('_pages_v_blocks_trust_banner', '_parent_id', '_pages_v', 'id'),
      ('_pages_v_blocks_how_it_works_block_steps', '_parent_id', '_pages_v_blocks_how_it_works_block', 'id'),
      ('_pages_v_blocks_how_it_works_block', 'icon_image_id', 'media', 'id'),
      ('_pages_v_blocks_how_it_works_block', '_parent_id', '_pages_v', 'id'),
      ('_pages_v_blocks_clinics_block', '_parent_id', '_pages_v', 'id'),
      ('_pages_v_blocks_testimonials_block', '_parent_id', '_pages_v', 'id'),
      ('_pages_v_blocks_cta_block_screens', 'image_id', 'media', 'id'),
      ('_pages_v_blocks_cta_block_screens', '_parent_id', '_pages_v_blocks_cta_block', 'id'),
      ('testimonials', 'image_id', 'media', 'id')
    ) AS foreign_keys(src_table, src_column, ref_table, ref_column)
  LOOP
    SELECT udt_name INTO src_type FROM information_schema.columns
      WHERE table_schema = 'public' AND table_name = rel.src_table AND column_name = rel.src_column;
    SELECT udt_name INTO ref_type FROM information_schema.columns
      WHERE table_schema = 'public' AND table_name = rel.ref_table AND column_name = rel.ref_column;
    IF src_type IS NULL OR ref_type IS NULL OR src_type = ref_type THEN
      CONTINUE;
    END IF;
    IF ref_type = 'int4' THEN
      EXECUTE format(
        'ALTER TABLE %I ALTER COLUMN %I TYPE integer USING (CASE WHEN %I::text ~ %L THEN %I::text::integer ELSE NULL END)',
        rel.src_table, rel.src_column, rel.src_column, '^[0-9]+$', rel.src_column
      );
    ELSIF ref_type IN ('varchar', 'text') AND src_type = 'int4' THEN
      EXECUTE format(
        'ALTER TABLE %I ALTER COLUMN %I TYPE varchar USING %I::text',
        rel.src_table, rel.src_column, rel.src_column
      );
    END IF;
  END LOOP;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_hero_stats_parent_id_fk' AND conrelid = '"pages_blocks_hero_stats"'::regclass) THEN
    ALTER TABLE "pages_blocks_hero_stats" ADD CONSTRAINT "pages_blocks_hero_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_trust_banner_items_parent_id_fk' AND conrelid = '"pages_blocks_trust_banner_items"'::regclass) THEN
    ALTER TABLE "pages_blocks_trust_banner_items" ADD CONSTRAINT "pages_blocks_trust_banner_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_trust_banner"("id") ON DELETE cascade ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_trust_banner_media_logos_image_id_media_id_fk' AND conrelid = '"pages_blocks_trust_banner_media_logos"'::regclass) THEN
    ALTER TABLE "pages_blocks_trust_banner_media_logos" ADD CONSTRAINT "pages_blocks_trust_banner_media_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_trust_banner_media_logos_parent_id_fk' AND conrelid = '"pages_blocks_trust_banner_media_logos"'::regclass) THEN
    ALTER TABLE "pages_blocks_trust_banner_media_logos" ADD CONSTRAINT "pages_blocks_trust_banner_media_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_trust_banner"("id") ON DELETE cascade ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_trust_banner_parent_id_fk' AND conrelid = '"pages_blocks_trust_banner"'::regclass) THEN
    ALTER TABLE "pages_blocks_trust_banner" ADD CONSTRAINT "pages_blocks_trust_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_how_it_works_block_steps_parent_id_fk' AND conrelid = '"pages_blocks_how_it_works_block_steps"'::regclass) THEN
    ALTER TABLE "pages_blocks_how_it_works_block_steps" ADD CONSTRAINT "pages_blocks_how_it_works_block_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_how_it_works_block"("id") ON DELETE cascade ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_how_it_works_block_icon_image_id_media_id_fk' AND conrelid = '"pages_blocks_how_it_works_block"'::regclass) THEN
    ALTER TABLE "pages_blocks_how_it_works_block" ADD CONSTRAINT "pages_blocks_how_it_works_block_icon_image_id_media_id_fk" FOREIGN KEY ("icon_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_how_it_works_block_parent_id_fk' AND conrelid = '"pages_blocks_how_it_works_block"'::regclass) THEN
    ALTER TABLE "pages_blocks_how_it_works_block" ADD CONSTRAINT "pages_blocks_how_it_works_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_clinics_block_parent_id_fk' AND conrelid = '"pages_blocks_clinics_block"'::regclass) THEN
    ALTER TABLE "pages_blocks_clinics_block" ADD CONSTRAINT "pages_blocks_clinics_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_testimonials_block_parent_id_fk' AND conrelid = '"pages_blocks_testimonials_block"'::regclass) THEN
    ALTER TABLE "pages_blocks_testimonials_block" ADD CONSTRAINT "pages_blocks_testimonials_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_cta_block_screens_image_id_media_id_fk' AND conrelid = '"pages_blocks_cta_block_screens"'::regclass) THEN
    ALTER TABLE "pages_blocks_cta_block_screens" ADD CONSTRAINT "pages_blocks_cta_block_screens_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_cta_block_screens_parent_id_fk' AND conrelid = '"pages_blocks_cta_block_screens"'::regclass) THEN
    ALTER TABLE "pages_blocks_cta_block_screens" ADD CONSTRAINT "pages_blocks_cta_block_screens_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta_block"("id") ON DELETE cascade ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_hero_stats_parent_id_fk' AND conrelid = '"_pages_v_blocks_hero_stats"'::regclass) THEN
    ALTER TABLE "_pages_v_blocks_hero_stats" ADD CONSTRAINT "_pages_v_blocks_hero_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_trust_banner_items_parent_id_fk' AND conrelid = '"_pages_v_blocks_trust_banner_items"'::regclass) THEN
    ALTER TABLE "_pages_v_blocks_trust_banner_items" ADD CONSTRAINT "_pages_v_blocks_trust_banner_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_trust_banner"("id") ON DELETE cascade ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_trust_banner_media_logos_image_id_media_id_fk' AND conrelid = '"_pages_v_blocks_trust_banner_media_logos"'::regclass) THEN
    ALTER TABLE "_pages_v_blocks_trust_banner_media_logos" ADD CONSTRAINT "_pages_v_blocks_trust_banner_media_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_trust_banner_media_logos_parent_id_fk' AND conrelid = '"_pages_v_blocks_trust_banner_media_logos"'::regclass) THEN
    ALTER TABLE "_pages_v_blocks_trust_banner_media_logos" ADD CONSTRAINT "_pages_v_blocks_trust_banner_media_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_trust_banner"("id") ON DELETE cascade ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_trust_banner_parent_id_fk' AND conrelid = '"_pages_v_blocks_trust_banner"'::regclass) THEN
    ALTER TABLE "_pages_v_blocks_trust_banner" ADD CONSTRAINT "_pages_v_blocks_trust_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_how_it_works_block_steps_parent_id_fk' AND conrelid = '"_pages_v_blocks_how_it_works_block_steps"'::regclass) THEN
    ALTER TABLE "_pages_v_blocks_how_it_works_block_steps" ADD CONSTRAINT "_pages_v_blocks_how_it_works_block_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_how_it_works_block"("id") ON DELETE cascade ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_how_it_works_block_icon_image_id_media_id_fk' AND conrelid = '"_pages_v_blocks_how_it_works_block"'::regclass) THEN
    ALTER TABLE "_pages_v_blocks_how_it_works_block" ADD CONSTRAINT "_pages_v_blocks_how_it_works_block_icon_image_id_media_id_fk" FOREIGN KEY ("icon_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_how_it_works_block_parent_id_fk' AND conrelid = '"_pages_v_blocks_how_it_works_block"'::regclass) THEN
    ALTER TABLE "_pages_v_blocks_how_it_works_block" ADD CONSTRAINT "_pages_v_blocks_how_it_works_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_clinics_block_parent_id_fk' AND conrelid = '"_pages_v_blocks_clinics_block"'::regclass) THEN
    ALTER TABLE "_pages_v_blocks_clinics_block" ADD CONSTRAINT "_pages_v_blocks_clinics_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_testimonials_block_parent_id_fk' AND conrelid = '"_pages_v_blocks_testimonials_block"'::regclass) THEN
    ALTER TABLE "_pages_v_blocks_testimonials_block" ADD CONSTRAINT "_pages_v_blocks_testimonials_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_cta_block_screens_image_id_media_id_fk' AND conrelid = '"_pages_v_blocks_cta_block_screens"'::regclass) THEN
    ALTER TABLE "_pages_v_blocks_cta_block_screens" ADD CONSTRAINT "_pages_v_blocks_cta_block_screens_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  END IF;
END $$;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_cta_block_screens_parent_id_fk' AND conrelid = '"_pages_v_blocks_cta_block_screens"'::regclass) THEN
    ALTER TABLE "_pages_v_blocks_cta_block_screens" ADD CONSTRAINT "_pages_v_blocks_cta_block_screens_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta_block"("id") ON DELETE cascade ON UPDATE no action;
  END IF;
END $$;
CREATE INDEX IF NOT EXISTS "pages_blocks_hero_stats_order_idx" ON "pages_blocks_hero_stats" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_blocks_hero_stats_parent_id_idx" ON "pages_blocks_hero_stats" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_trust_banner_items_order_idx" ON "pages_blocks_trust_banner_items" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_blocks_trust_banner_items_parent_id_idx" ON "pages_blocks_trust_banner_items" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_trust_banner_media_logos_order_idx" ON "pages_blocks_trust_banner_media_logos" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_blocks_trust_banner_media_logos_parent_id_idx" ON "pages_blocks_trust_banner_media_logos" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_trust_banner_media_logos_image_idx" ON "pages_blocks_trust_banner_media_logos" USING btree ("image_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_trust_banner_order_idx" ON "pages_blocks_trust_banner" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_blocks_trust_banner_parent_id_idx" ON "pages_blocks_trust_banner" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_trust_banner_path_idx" ON "pages_blocks_trust_banner" USING btree ("_path");
CREATE INDEX IF NOT EXISTS "pages_blocks_how_it_works_block_steps_order_idx" ON "pages_blocks_how_it_works_block_steps" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_blocks_how_it_works_block_steps_parent_id_idx" ON "pages_blocks_how_it_works_block_steps" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_how_it_works_block_order_idx" ON "pages_blocks_how_it_works_block" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_blocks_how_it_works_block_parent_id_idx" ON "pages_blocks_how_it_works_block" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_how_it_works_block_path_idx" ON "pages_blocks_how_it_works_block" USING btree ("_path");
CREATE INDEX IF NOT EXISTS "pages_blocks_how_it_works_block_icon_image_idx" ON "pages_blocks_how_it_works_block" USING btree ("icon_image_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_clinics_block_order_idx" ON "pages_blocks_clinics_block" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_blocks_clinics_block_parent_id_idx" ON "pages_blocks_clinics_block" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_clinics_block_path_idx" ON "pages_blocks_clinics_block" USING btree ("_path");
CREATE INDEX IF NOT EXISTS "pages_blocks_testimonials_block_order_idx" ON "pages_blocks_testimonials_block" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_blocks_testimonials_block_parent_id_idx" ON "pages_blocks_testimonials_block" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_testimonials_block_path_idx" ON "pages_blocks_testimonials_block" USING btree ("_path");
CREATE INDEX IF NOT EXISTS "pages_blocks_cta_block_screens_order_idx" ON "pages_blocks_cta_block_screens" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_blocks_cta_block_screens_parent_id_idx" ON "pages_blocks_cta_block_screens" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_cta_block_screens_image_idx" ON "pages_blocks_cta_block_screens" USING btree ("image_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_hero_stats_order_idx" ON "_pages_v_blocks_hero_stats" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_hero_stats_parent_id_idx" ON "_pages_v_blocks_hero_stats" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_trust_banner_items_order_idx" ON "_pages_v_blocks_trust_banner_items" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_trust_banner_items_parent_id_idx" ON "_pages_v_blocks_trust_banner_items" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_trust_banner_media_logos_order_idx" ON "_pages_v_blocks_trust_banner_media_logos" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_trust_banner_media_logos_parent_id_idx" ON "_pages_v_blocks_trust_banner_media_logos" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_trust_banner_media_logos_image_idx" ON "_pages_v_blocks_trust_banner_media_logos" USING btree ("image_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_trust_banner_order_idx" ON "_pages_v_blocks_trust_banner" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_trust_banner_parent_id_idx" ON "_pages_v_blocks_trust_banner" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_trust_banner_path_idx" ON "_pages_v_blocks_trust_banner" USING btree ("_path");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_how_it_works_block_steps_order_idx" ON "_pages_v_blocks_how_it_works_block_steps" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_how_it_works_block_steps_parent_id_idx" ON "_pages_v_blocks_how_it_works_block_steps" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_how_it_works_block_order_idx" ON "_pages_v_blocks_how_it_works_block" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_how_it_works_block_parent_id_idx" ON "_pages_v_blocks_how_it_works_block" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_how_it_works_block_path_idx" ON "_pages_v_blocks_how_it_works_block" USING btree ("_path");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_how_it_works_block_icon_image_idx" ON "_pages_v_blocks_how_it_works_block" USING btree ("icon_image_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_clinics_block_order_idx" ON "_pages_v_blocks_clinics_block" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_clinics_block_parent_id_idx" ON "_pages_v_blocks_clinics_block" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_clinics_block_path_idx" ON "_pages_v_blocks_clinics_block" USING btree ("_path");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_testimonials_block_order_idx" ON "_pages_v_blocks_testimonials_block" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_testimonials_block_parent_id_idx" ON "_pages_v_blocks_testimonials_block" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_testimonials_block_path_idx" ON "_pages_v_blocks_testimonials_block" USING btree ("_path");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_cta_block_screens_order_idx" ON "_pages_v_blocks_cta_block_screens" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_cta_block_screens_parent_id_idx" ON "_pages_v_blocks_cta_block_screens" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_cta_block_screens_image_idx" ON "_pages_v_blocks_cta_block_screens" USING btree ("image_id");
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'testimonials_image_id_media_id_fk' AND conrelid = '"testimonials"'::regclass) THEN
    ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  END IF;
END $$;
CREATE INDEX IF NOT EXISTS "testimonials_image_idx" ON "testimonials" USING btree ("image_id");

-- Restored client version tables may have integer IDs without serial defaults.
DO $$ BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_hero_stats'
      AND column_name = 'id' AND column_default IS NULL AND is_identity = 'NO'
  ) THEN
    CREATE SEQUENCE IF NOT EXISTS "public"."_pages_v_blocks_hero_stats_id_seq";
    ALTER SEQUENCE "public"."_pages_v_blocks_hero_stats_id_seq" OWNED BY "public"."_pages_v_blocks_hero_stats"."id";
    ALTER TABLE "public"."_pages_v_blocks_hero_stats" ALTER COLUMN "id"
      SET DEFAULT nextval('"public"."_pages_v_blocks_hero_stats_id_seq"'::regclass);
    PERFORM setval('"public"."_pages_v_blocks_hero_stats_id_seq"'::regclass,
      GREATEST(COALESCE((SELECT max("id") FROM "public"."_pages_v_blocks_hero_stats"), 1),
        (SELECT last_value FROM "public"."_pages_v_blocks_hero_stats_id_seq")),
      (SELECT is_called FROM "public"."_pages_v_blocks_hero_stats_id_seq")
        OR EXISTS (SELECT 1 FROM "public"."_pages_v_blocks_hero_stats"));
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_trust_banner_items'
      AND column_name = 'id' AND column_default IS NULL AND is_identity = 'NO'
  ) THEN
    CREATE SEQUENCE IF NOT EXISTS "public"."_pages_v_blocks_trust_banner_items_id_seq";
    ALTER SEQUENCE "public"."_pages_v_blocks_trust_banner_items_id_seq" OWNED BY "public"."_pages_v_blocks_trust_banner_items"."id";
    ALTER TABLE "public"."_pages_v_blocks_trust_banner_items" ALTER COLUMN "id"
      SET DEFAULT nextval('"public"."_pages_v_blocks_trust_banner_items_id_seq"'::regclass);
    PERFORM setval('"public"."_pages_v_blocks_trust_banner_items_id_seq"'::regclass,
      GREATEST(COALESCE((SELECT max("id") FROM "public"."_pages_v_blocks_trust_banner_items"), 1),
        (SELECT last_value FROM "public"."_pages_v_blocks_trust_banner_items_id_seq")),
      (SELECT is_called FROM "public"."_pages_v_blocks_trust_banner_items_id_seq")
        OR EXISTS (SELECT 1 FROM "public"."_pages_v_blocks_trust_banner_items"));
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_trust_banner_media_logos'
      AND column_name = 'id' AND column_default IS NULL AND is_identity = 'NO'
  ) THEN
    CREATE SEQUENCE IF NOT EXISTS "public"."_pages_v_blocks_trust_banner_media_logos_id_seq";
    ALTER SEQUENCE "public"."_pages_v_blocks_trust_banner_media_logos_id_seq" OWNED BY "public"."_pages_v_blocks_trust_banner_media_logos"."id";
    ALTER TABLE "public"."_pages_v_blocks_trust_banner_media_logos" ALTER COLUMN "id"
      SET DEFAULT nextval('"public"."_pages_v_blocks_trust_banner_media_logos_id_seq"'::regclass);
    PERFORM setval('"public"."_pages_v_blocks_trust_banner_media_logos_id_seq"'::regclass,
      GREATEST(COALESCE((SELECT max("id") FROM "public"."_pages_v_blocks_trust_banner_media_logos"), 1),
        (SELECT last_value FROM "public"."_pages_v_blocks_trust_banner_media_logos_id_seq")),
      (SELECT is_called FROM "public"."_pages_v_blocks_trust_banner_media_logos_id_seq")
        OR EXISTS (SELECT 1 FROM "public"."_pages_v_blocks_trust_banner_media_logos"));
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_trust_banner'
      AND column_name = 'id' AND column_default IS NULL AND is_identity = 'NO'
  ) THEN
    CREATE SEQUENCE IF NOT EXISTS "public"."_pages_v_blocks_trust_banner_id_seq";
    ALTER SEQUENCE "public"."_pages_v_blocks_trust_banner_id_seq" OWNED BY "public"."_pages_v_blocks_trust_banner"."id";
    ALTER TABLE "public"."_pages_v_blocks_trust_banner" ALTER COLUMN "id"
      SET DEFAULT nextval('"public"."_pages_v_blocks_trust_banner_id_seq"'::regclass);
    PERFORM setval('"public"."_pages_v_blocks_trust_banner_id_seq"'::regclass,
      GREATEST(COALESCE((SELECT max("id") FROM "public"."_pages_v_blocks_trust_banner"), 1),
        (SELECT last_value FROM "public"."_pages_v_blocks_trust_banner_id_seq")),
      (SELECT is_called FROM "public"."_pages_v_blocks_trust_banner_id_seq")
        OR EXISTS (SELECT 1 FROM "public"."_pages_v_blocks_trust_banner"));
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_how_it_works_block_steps'
      AND column_name = 'id' AND column_default IS NULL AND is_identity = 'NO'
  ) THEN
    CREATE SEQUENCE IF NOT EXISTS "public"."_pages_v_blocks_how_it_works_block_steps_id_seq";
    ALTER SEQUENCE "public"."_pages_v_blocks_how_it_works_block_steps_id_seq" OWNED BY "public"."_pages_v_blocks_how_it_works_block_steps"."id";
    ALTER TABLE "public"."_pages_v_blocks_how_it_works_block_steps" ALTER COLUMN "id"
      SET DEFAULT nextval('"public"."_pages_v_blocks_how_it_works_block_steps_id_seq"'::regclass);
    PERFORM setval('"public"."_pages_v_blocks_how_it_works_block_steps_id_seq"'::regclass,
      GREATEST(COALESCE((SELECT max("id") FROM "public"."_pages_v_blocks_how_it_works_block_steps"), 1),
        (SELECT last_value FROM "public"."_pages_v_blocks_how_it_works_block_steps_id_seq")),
      (SELECT is_called FROM "public"."_pages_v_blocks_how_it_works_block_steps_id_seq")
        OR EXISTS (SELECT 1 FROM "public"."_pages_v_blocks_how_it_works_block_steps"));
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_how_it_works_block'
      AND column_name = 'id' AND column_default IS NULL AND is_identity = 'NO'
  ) THEN
    CREATE SEQUENCE IF NOT EXISTS "public"."_pages_v_blocks_how_it_works_block_id_seq";
    ALTER SEQUENCE "public"."_pages_v_blocks_how_it_works_block_id_seq" OWNED BY "public"."_pages_v_blocks_how_it_works_block"."id";
    ALTER TABLE "public"."_pages_v_blocks_how_it_works_block" ALTER COLUMN "id"
      SET DEFAULT nextval('"public"."_pages_v_blocks_how_it_works_block_id_seq"'::regclass);
    PERFORM setval('"public"."_pages_v_blocks_how_it_works_block_id_seq"'::regclass,
      GREATEST(COALESCE((SELECT max("id") FROM "public"."_pages_v_blocks_how_it_works_block"), 1),
        (SELECT last_value FROM "public"."_pages_v_blocks_how_it_works_block_id_seq")),
      (SELECT is_called FROM "public"."_pages_v_blocks_how_it_works_block_id_seq")
        OR EXISTS (SELECT 1 FROM "public"."_pages_v_blocks_how_it_works_block"));
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_clinics_block'
      AND column_name = 'id' AND column_default IS NULL AND is_identity = 'NO'
  ) THEN
    CREATE SEQUENCE IF NOT EXISTS "public"."_pages_v_blocks_clinics_block_id_seq";
    ALTER SEQUENCE "public"."_pages_v_blocks_clinics_block_id_seq" OWNED BY "public"."_pages_v_blocks_clinics_block"."id";
    ALTER TABLE "public"."_pages_v_blocks_clinics_block" ALTER COLUMN "id"
      SET DEFAULT nextval('"public"."_pages_v_blocks_clinics_block_id_seq"'::regclass);
    PERFORM setval('"public"."_pages_v_blocks_clinics_block_id_seq"'::regclass,
      GREATEST(COALESCE((SELECT max("id") FROM "public"."_pages_v_blocks_clinics_block"), 1),
        (SELECT last_value FROM "public"."_pages_v_blocks_clinics_block_id_seq")),
      (SELECT is_called FROM "public"."_pages_v_blocks_clinics_block_id_seq")
        OR EXISTS (SELECT 1 FROM "public"."_pages_v_blocks_clinics_block"));
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_testimonials_block'
      AND column_name = 'id' AND column_default IS NULL AND is_identity = 'NO'
  ) THEN
    CREATE SEQUENCE IF NOT EXISTS "public"."_pages_v_blocks_testimonials_block_id_seq";
    ALTER SEQUENCE "public"."_pages_v_blocks_testimonials_block_id_seq" OWNED BY "public"."_pages_v_blocks_testimonials_block"."id";
    ALTER TABLE "public"."_pages_v_blocks_testimonials_block" ALTER COLUMN "id"
      SET DEFAULT nextval('"public"."_pages_v_blocks_testimonials_block_id_seq"'::regclass);
    PERFORM setval('"public"."_pages_v_blocks_testimonials_block_id_seq"'::regclass,
      GREATEST(COALESCE((SELECT max("id") FROM "public"."_pages_v_blocks_testimonials_block"), 1),
        (SELECT last_value FROM "public"."_pages_v_blocks_testimonials_block_id_seq")),
      (SELECT is_called FROM "public"."_pages_v_blocks_testimonials_block_id_seq")
        OR EXISTS (SELECT 1 FROM "public"."_pages_v_blocks_testimonials_block"));
  END IF;
END $$;
DO $$ BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = '_pages_v_blocks_cta_block_screens'
      AND column_name = 'id' AND column_default IS NULL AND is_identity = 'NO'
  ) THEN
    CREATE SEQUENCE IF NOT EXISTS "public"."_pages_v_blocks_cta_block_screens_id_seq";
    ALTER SEQUENCE "public"."_pages_v_blocks_cta_block_screens_id_seq" OWNED BY "public"."_pages_v_blocks_cta_block_screens"."id";
    ALTER TABLE "public"."_pages_v_blocks_cta_block_screens" ALTER COLUMN "id"
      SET DEFAULT nextval('"public"."_pages_v_blocks_cta_block_screens_id_seq"'::regclass);
    PERFORM setval('"public"."_pages_v_blocks_cta_block_screens_id_seq"'::regclass,
      GREATEST(COALESCE((SELECT max("id") FROM "public"."_pages_v_blocks_cta_block_screens"), 1),
        (SELECT last_value FROM "public"."_pages_v_blocks_cta_block_screens_id_seq")),
      (SELECT is_called FROM "public"."_pages_v_blocks_cta_block_screens_id_seq")
        OR EXISTS (SELECT 1 FROM "public"."_pages_v_blocks_cta_block_screens"));
  END IF;
END $$;
  `))
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  throw new Error('Client content schema rollback requires a reviewed database restore; these fields may contain existing editorial content.')
}
