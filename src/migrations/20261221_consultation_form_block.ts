import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Adds Consultation Form Block tables (including editable field labels & placeholders) to Pages.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      CREATE TABLE IF NOT EXISTS "pages_blocks_consultation_form_block" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL REFERENCES "pages"("id") ON DELETE CASCADE,
        "_path" text NOT NULL,
        "id" varchar PRIMARY KEY NOT NULL,
        "logo_id" integer REFERENCES "media"("id") ON DELETE SET NULL,
        "eyebrow" varchar DEFAULT 'Free Teleconsultation',
        "heading" varchar DEFAULT 'Book your free dental consultation.',
        "subtitle" varchar DEFAULT 'Share a few details about your dental concern. Our care coordinator will reach out with a clear plan, specialist options, and written cost estimate.',
        "phone_label" varchar DEFAULT 'Need immediate help? Call or WhatsApp',
        "phone_number" varchar DEFAULT '+91 90309 91859',
        "whatsapp_number" varchar DEFAULT '919030991859',
        "name_label" varchar DEFAULT 'Name',
        "name_placeholder" varchar DEFAULT 'Enter your full name',
        "location_label" varchar DEFAULT 'Location',
        "location_placeholder" varchar DEFAULT 'e.g. New Jersey, USA or Hyderabad, India',
        "phone_field_label" varchar DEFAULT 'Phone Number',
        "phone_placeholder" varchar DEFAULT 'e.g. +1 (555) 123-4567 or +91 98765 43210',
        "issue_label" varchar DEFAULT 'What is the issue?',
        "issue_placeholder" varchar DEFAULT 'Describe your dental issue or treatment needed (e.g. dental implants, root canal, veneers, aligners...)',
        "submit_label" varchar DEFAULT 'Book Free Consultation',
        "privacy_note" varchar DEFAULT 'Your information is kept confidential and used only to coordinate your dental care.',
        "block_name" varchar
      );
      ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "name_label" varchar DEFAULT 'Name';
      ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "name_placeholder" varchar DEFAULT 'Enter your full name';
      ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "email_label" varchar DEFAULT 'Email';
      ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "email_placeholder" varchar DEFAULT 'e.g. name@example.com';
      ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "location_label" varchar DEFAULT 'Location';
      ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "location_placeholder" varchar DEFAULT 'e.g. New Jersey, USA or Hyderabad, India';
      ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "phone_field_label" varchar DEFAULT 'Phone Number';
      ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "phone_placeholder" varchar DEFAULT 'e.g. +1 (555) 123-4567 or +91 98765 43210';
      ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "issue_label" varchar DEFAULT 'What is the issue?';
      ALTER TABLE "pages_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "issue_placeholder" varchar DEFAULT 'Describe your dental issue or treatment needed (e.g. dental implants, root canal, veneers, aligners...)';
      CREATE INDEX IF NOT EXISTS "pages_blocks_consultation_form_block_order_idx" ON "pages_blocks_consultation_form_block" ("_order");
      CREATE INDEX IF NOT EXISTS "pages_blocks_consultation_form_block_parent_id_idx" ON "pages_blocks_consultation_form_block" ("_parent_id");
      CREATE INDEX IF NOT EXISTS "pages_blocks_consultation_form_block_path_idx" ON "pages_blocks_consultation_form_block" ("_path");
      CREATE INDEX IF NOT EXISTS "pages_blocks_consultation_form_block_logo_idx" ON "pages_blocks_consultation_form_block" ("logo_id");

      CREATE TABLE IF NOT EXISTS "pages_blocks_consultation_form_block_perks" (
        "_order" integer NOT NULL,
        "_parent_id" varchar NOT NULL REFERENCES "pages_blocks_consultation_form_block"("id") ON DELETE CASCADE,
        "id" varchar PRIMARY KEY NOT NULL,
        "text" varchar
      );
      CREATE INDEX IF NOT EXISTS "pages_blocks_consultation_form_block_perks_order_idx" ON "pages_blocks_consultation_form_block_perks" ("_order");
      CREATE INDEX IF NOT EXISTS "pages_blocks_consultation_form_block_perks_parent_id_idx" ON "pages_blocks_consultation_form_block_perks" ("_parent_id");

      CREATE TABLE IF NOT EXISTS "_pages_v_blocks_consultation_form_block" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL REFERENCES "_pages_v"("id") ON DELETE CASCADE,
        "_path" text NOT NULL,
        "id" serial PRIMARY KEY NOT NULL,
        "logo_id" integer REFERENCES "media"("id") ON DELETE SET NULL,
        "eyebrow" varchar DEFAULT 'Free Teleconsultation',
        "heading" varchar DEFAULT 'Book your free dental consultation.',
        "subtitle" varchar DEFAULT 'Share a few details about your dental concern. Our care coordinator will reach out with a clear plan, specialist options, and written cost estimate.',
        "phone_label" varchar DEFAULT 'Need immediate help? Call or WhatsApp',
        "phone_number" varchar DEFAULT '+91 90309 91859',
        "whatsapp_number" varchar DEFAULT '919030991859',
        "name_label" varchar DEFAULT 'Name',
        "name_placeholder" varchar DEFAULT 'Enter your full name',
        "location_label" varchar DEFAULT 'Location',
        "location_placeholder" varchar DEFAULT 'e.g. New Jersey, USA or Hyderabad, India',
        "phone_field_label" varchar DEFAULT 'Phone Number',
        "phone_placeholder" varchar DEFAULT 'e.g. +1 (555) 123-4567 or +91 98765 43210',
        "issue_label" varchar DEFAULT 'What is the issue?',
        "issue_placeholder" varchar DEFAULT 'Describe your dental issue or treatment needed (e.g. dental implants, root canal, veneers, aligners...)',
        "submit_label" varchar DEFAULT 'Book Free Consultation',
        "privacy_note" varchar DEFAULT 'Your information is kept confidential and used only to coordinate your dental care.',
        "_uuid" varchar,
        "block_name" varchar
      );
      ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "name_label" varchar DEFAULT 'Name';
      ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "name_placeholder" varchar DEFAULT 'Enter your full name';
      ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "email_label" varchar DEFAULT 'Email';
      ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "email_placeholder" varchar DEFAULT 'e.g. name@example.com';
      ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "location_label" varchar DEFAULT 'Location';
      ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "location_placeholder" varchar DEFAULT 'e.g. New Jersey, USA or Hyderabad, India';
      ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "phone_field_label" varchar DEFAULT 'Phone Number';
      ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "phone_placeholder" varchar DEFAULT 'e.g. +1 (555) 123-4567 or +91 98765 43210';
      ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "issue_label" varchar DEFAULT 'What is the issue?';
      ALTER TABLE "_pages_v_blocks_consultation_form_block" ADD COLUMN IF NOT EXISTS "issue_placeholder" varchar DEFAULT 'Describe your dental issue or treatment needed (e.g. dental implants, root canal, veneers, aligners...)';
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_consultation_form_block_order_idx" ON "_pages_v_blocks_consultation_form_block" ("_order");
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_consultation_form_block_parent_id_idx" ON "_pages_v_blocks_consultation_form_block" ("_parent_id");
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_consultation_form_block_path_idx" ON "_pages_v_blocks_consultation_form_block" ("_path");
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_consultation_form_block_logo_idx" ON "_pages_v_blocks_consultation_form_block" ("logo_id");

      CREATE TABLE IF NOT EXISTS "_pages_v_blocks_consultation_form_block_perks" (
        "_order" integer NOT NULL,
        "_parent_id" integer NOT NULL REFERENCES "_pages_v_blocks_consultation_form_block"("id") ON DELETE CASCADE,
        "id" serial PRIMARY KEY NOT NULL,
        "text" varchar,
        "_uuid" varchar
      );
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_consultation_form_block_perks_order_idx" ON "_pages_v_blocks_consultation_form_block_perks" ("_order");
      CREATE INDEX IF NOT EXISTS "_pages_v_blocks_consultation_form_block_perks_parent_id_idx" ON "_pages_v_blocks_consultation_form_block_perks" ("_parent_id");
    `),
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      DROP TABLE IF EXISTS "_pages_v_blocks_consultation_form_block_perks";
      DROP TABLE IF EXISTS "_pages_v_blocks_consultation_form_block";
      DROP TABLE IF EXISTS "pages_blocks_consultation_form_block_perks";
      DROP TABLE IF EXISTS "pages_blocks_consultation_form_block";
    `),
  )
}
