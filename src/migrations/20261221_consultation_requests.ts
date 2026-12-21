import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Creates the consultation_requests collection table and registers its relation on payload_locked_documents_rels.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      DO $$ BEGIN
        CREATE TYPE "enum_consultation_requests_status" AS ENUM ('new', 'contacted', 'scheduled', 'closed');
      EXCEPTION WHEN duplicate_object THEN null;
      END $$;

      CREATE TABLE IF NOT EXISTS "consultation_requests" (
        "id" serial PRIMARY KEY NOT NULL,
        "name" varchar NOT NULL,
        "email" varchar DEFAULT '' NOT NULL,
        "location" varchar NOT NULL,
        "phone" varchar NOT NULL,
        "issue" varchar NOT NULL,
        "status" "enum_consultation_requests_status" DEFAULT 'new',
        "notes" varchar,
        "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
        "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
      );
      ALTER TABLE "consultation_requests" ADD COLUMN IF NOT EXISTS "email" varchar DEFAULT '' NOT NULL;
      ALTER TABLE "consultation_requests" DROP COLUMN IF EXISTS "request_type";
      DROP TYPE IF EXISTS "enum_consultation_requests_request_type";
      CREATE INDEX IF NOT EXISTS "consultation_requests_updated_at_idx" ON "consultation_requests" ("updated_at");
      CREATE INDEX IF NOT EXISTS "consultation_requests_created_at_idx" ON "consultation_requests" ("created_at");

      ALTER TABLE "payload_locked_documents_rels"
        ADD COLUMN IF NOT EXISTS "consultation_requests_id" integer REFERENCES "consultation_requests"("id") ON DELETE CASCADE;
      CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_consultation_requests_id_idx"
        ON "payload_locked_documents_rels" ("consultation_requests_id");
    `),
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(
    sql.raw(`
      ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "consultation_requests_id";
      DROP TABLE IF EXISTS "consultation_requests";
      DROP TYPE IF EXISTS "enum_consultation_requests_status";
    `),
  )
}
