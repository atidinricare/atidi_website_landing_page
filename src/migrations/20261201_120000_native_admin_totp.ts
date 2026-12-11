import { decryptSecret, encryptSecret, generateRecoveryCodes, hashRecoveryCode } from '../plugins/adminTotp/crypto'
import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

// Add only MFA state to the evolved native-auth schema. Never rewrite roles,
// passwords, imported records, or historical migration entries.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  const totpDisabled = process.env.DISABLE_ADMIN_TOTP === 'true'
  // Validate the deployment key before changing existing authentication state.
  if (!totpDisabled) {
    decryptSecret(encryptSecret('migration-key-check'))
  }
  await db.execute(sql`
 ALTER TABLE public.users ADD COLUMN IF NOT EXISTS two_factor_enabled boolean DEFAULT false;
 ALTER TABLE public.users ADD COLUMN IF NOT EXISTS two_factor_secret varchar;
 ALTER TABLE public.users ADD COLUMN IF NOT EXISTS two_factor_pending_secret varchar;
 ALTER TABLE public.users ADD COLUMN IF NOT EXISTS two_factor_last_counter numeric;
 ALTER TABLE public.users ADD COLUMN IF NOT EXISTS two_factor_recovery_hashes jsonb;
 CREATE TABLE IF NOT EXISTS public.users_sessions (
   _order integer NOT NULL,_parent_id integer NOT NULL,id varchar PRIMARY KEY NOT NULL,
   created_at timestamp(3) with time zone,expires_at timestamp(3) with time zone NOT NULL
 );
 DO $$ BEGIN IF NOT EXISTS(SELECT 1 FROM pg_constraint WHERE conrelid='public.users_sessions'::regclass AND contype='f')
 THEN ALTER TABLE public.users_sessions ADD CONSTRAINT users_sessions_parent_id_fk FOREIGN KEY(_parent_id) REFERENCES public.users(id) ON DELETE CASCADE; END IF; END $$;
 CREATE INDEX IF NOT EXISTS users_sessions_order_idx ON public.users_sessions(_order);
 CREATE INDEX IF NOT EXISTS users_sessions_parent_id_idx ON public.users_sessions(_parent_id);
 CREATE SCHEMA IF NOT EXISTS admin_totp;
 CREATE TABLE IF NOT EXISTS admin_totp.policy(id integer PRIMARY KEY CHECK(id=1),enforced boolean NOT NULL DEFAULT false,epoch integer NOT NULL DEFAULT 1,bootstrapped boolean NOT NULL DEFAULT false);
 INSERT INTO admin_totp.policy(id,bootstrapped) VALUES(1,EXISTS(SELECT 1 FROM public.users)) ON CONFLICT DO NOTHING;
 CREATE TABLE IF NOT EXISTS admin_totp.factors(
   user_id integer PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,enabled boolean NOT NULL DEFAULT false,
   secret text,pending text,pending_expires_at timestamptz,last_counter bigint NOT NULL DEFAULT -1,
   recovery_hashes jsonb NOT NULL DEFAULT '[]',version integer NOT NULL DEFAULT 0,recovery_delivery text
 );
 CREATE TABLE IF NOT EXISTS admin_totp.verified_sessions(session_id text PRIMARY KEY,user_id integer NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
   policy_epoch integer NOT NULL,factor_version integer NOT NULL,created_at timestamptz NOT NULL DEFAULT now());
 CREATE INDEX IF NOT EXISTS verified_sessions_user ON admin_totp.verified_sessions(user_id);
 CREATE TABLE IF NOT EXISTS admin_totp.attempts(key text PRIMARY KEY,count integer NOT NULL,expires_at timestamptz NOT NULL);
 CREATE TABLE IF NOT EXISTS admin_totp.audit(id bigserial PRIMARY KEY,occurred_at timestamptz NOT NULL,event text NOT NULL,user_id integer,outcome text NOT NULL,previous_hash text NOT NULL,event_hash text NOT NULL);
 `)
  // Keep enrolled authenticators while removing the legacy plaintext credentials.
  // Replacement recovery codes are delivered once after the next verified login.
  if (!totpDisabled) {
    const legacy = await db.execute(sql`SELECT id,two_factor_enabled,two_factor_secret FROM public.users WHERE two_factor_secret IS NOT NULL`)
    for (const row of legacy.rows) {
      if (row.two_factor_enabled) {
        const secret = String(row.two_factor_secret).toUpperCase().replace(/\s|=/g, '')
        if (!/^[A-Z2-7]{16,}$/.test(secret))
          throw new Error(`Invalid legacy authenticator for user ${row.id}; reconcile before migration.`)
        const codes = generateRecoveryCodes()
        await db.execute(sql`INSERT INTO admin_totp.factors(user_id,enabled,secret,recovery_hashes,recovery_delivery)
          VALUES (${Number(row.id)},true,${encryptSecret(secret)},${JSON.stringify(codes.map(hashRecoveryCode))}::jsonb,${encryptSecret(JSON.stringify(codes))})
          ON CONFLICT (user_id) DO NOTHING`)
      }
    }
  }
  await db.execute(sql`UPDATE public.users SET two_factor_secret=NULL,two_factor_backup_codes=NULL;`)
  if (!totpDisabled) {
    await db.execute(sql`UPDATE public.site_settings SET security_require2fa=true;`)
  }

}
export async function down(_args: MigrateDownArgs): Promise<void> {
  throw new Error(
    'Forward-only security migration: retain factors, audit history and native credentials; use the reviewed application rollback procedure.',
  )
}
