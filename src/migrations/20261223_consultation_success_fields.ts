import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Adds CMS-editable Thank You / Confirmation fields (success_title, success_message, success_button_label)
 * to consultationFormBlock on Pages and its version table.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      ALTER TABLE "pages_blocks_consultation_form_block"
        ADD COLUMN IF NOT EXISTS "success_title" varchar DEFAULT 'Thank you, {name}!';
      ALTER TABLE "pages_blocks_consultation_form_block"
        ADD COLUMN IF NOT EXISTS "success_message" varchar DEFAULT 'We''ve received your free consultation request. Our Atidi care coordinator will contact you shortly on {phone}.';
      ALTER TABLE "pages_blocks_consultation_form_block"
        ADD COLUMN IF NOT EXISTS "success_button_label" varchar DEFAULT 'Submit Another Request';

      ALTER TABLE "_pages_v_blocks_consultation_form_block"
        ADD COLUMN IF NOT EXISTS "success_title" varchar DEFAULT 'Thank you, {name}!';
      ALTER TABLE "_pages_v_blocks_consultation_form_block"
        ADD COLUMN IF NOT EXISTS "success_message" varchar DEFAULT 'We''ve received your free consultation request. Our Atidi care coordinator will contact you shortly on {phone}.';
      ALTER TABLE "_pages_v_blocks_consultation_form_block"
        ADD COLUMN IF NOT EXISTS "success_button_label" varchar DEFAULT 'Submit Another Request';
    `),
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      ALTER TABLE "_pages_v_blocks_consultation_form_block"
        DROP COLUMN IF EXISTS "success_button_label",
        DROP COLUMN IF EXISTS "success_message",
        DROP COLUMN IF EXISTS "success_title";

      ALTER TABLE "pages_blocks_consultation_form_block"
        DROP COLUMN IF EXISTS "success_button_label",
        DROP COLUMN IF EXISTS "success_message",
        DROP COLUMN IF EXISTS "success_title";
    `),
  )
}
