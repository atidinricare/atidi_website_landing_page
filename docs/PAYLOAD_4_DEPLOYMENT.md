# Payload 4 deployment

Release branch: `dev-nithin`. Payload version: `4.0.0-beta.12`.

This handover includes the native 2FA implementation. Before release, IT Support must record the reviewed commit SHA, merge request and immutable image reference. No deployment is established by the local checks below.

## Migration approach

The PostgreSQL adapter registers `src/migrations/index.ts` through Payload’s documented `prodMigrations` option. Pending migrations run automatically during production Payload initialization; `push: false` remains enabled. The existing PM2 standalone-server workflow is unchanged and requires no custom startup script, manual seed script or TypeScript tooling inside the running container.

## Before deployment — IT Support / database administrator

From the database administration environment, with the target `DATABASE_URI` supplied securely, inspect its migration history:

```bash
psql "$DATABASE_URI" -v ON_ERROR_STOP=1 -c 'SELECT name, batch FROM public.payload_migrations ORDER BY name;'
```

Compare it with `src/migrations/index.ts`. Reconcile missing historical records against the actual schema and content before starting the new image: older migrations include content changes and must not replay accidentally. Record an older migration as applied only after verifying its complete outcome. Stop deployment if this cannot be established.

If a development marker (`batch = -1`) exists, have the database administrator reconcile schema drift and migration history on a restored copy before correcting the target history. Do not blindly delete the marker or bypass the warning; unattended startup can encounter an interactive prompt. Preserve populated extra columns.

The upgrade migrations run in this order:

1. `20261127_071430_sizes_to_variants` — preserves existing image metadata while renaming size columns to variants.
2. `20261127_payload_4_schema_delta` — adds the required upload, authentication and LLM schema.
3. `20261201_120000_native_admin_totp` — creates the `admin_totp` security tables and imports existing enabled authenticators with encrypted secrets. It clears legacy plaintext secrets and backup codes, generates replacement recovery codes for one-time delivery after verified login, and marks 2FA as required in Site Settings. Existing factor records are preserved on replay. Invalid legacy secrets stop migration and require reconciliation before retrying.

When enforcement initializes, existing native sessions and session-assurance records are revoked. All CMS roles must sign in again with 2FA. Enrolled users retain their authenticator; users without one must complete `/secure-admin-setup` before receiving a session. Old backup codes no longer work. No new page records, content seeds or media assets are required for 2FA.

The Docker base is Node `24.22.3`, satisfying package.json (`^24.22.3 || >=26.13.1`). All stages inherit this version; the existing PM2 startup workflow is retained. IT Support must rebuild the image to apply the runtime change.

## Required 2FA configuration — IT Support

Supply these through secure build/runtime configuration wherever Payload initializes against a database:

| Key | Requirement |
| --- | --- |
| `PAYLOAD_SECRET` | Preserve the environment's existing Payload secret. |
| `PAYLOAD_TOTP_KEY` | Base64 encoding of 32 random bytes. Generate a dedicated key for each environment, retain it across releases and replicas, and back it up securely alongside the database recovery arrangements. Changing or losing it prevents decryption of existing factors and recovery delivery. |
| `PAYLOAD_TOTP_ORIGIN` | Absolute CMS origin, including protocol and any nonstandard port, matching the URL used by administrators. Use HTTPS for the deployed CMS. `SITE_URL` is the fallback only when it is also the CMS origin. Requests from other origins are rejected. |
| `PAYLOAD_COOKIE_PREFIX` | Optional; defaults to `atidi-native`. Keep consistent across replicas. The prefix change from the old implementation requires a fresh login. |
| `PAYLOAD_TOTP_TRUST_PROXY` | Optional; enable only behind a proxy that strips incoming `X-Real-IP` and supplies its own trusted value. Otherwise leave unset; source-based limits share an untrusted-edge bucket. |

To generate the TOTP key, IT Support can run the following in its secure Node.js administration environment and save the output directly into the deployment secret store. Do not put the value in Git, tickets, build logs or this document:

```bash
node -e 'process.stdout.write(require("node:crypto").randomBytes(32).toString("base64"))'
```

Mandatory enforcement cannot be disabled through Site Settings. There is no `PAYLOAD_TOTP_ENFORCE=false` bypass in this implementation. After the isolated verification, local development was configured separately: `.env` contains a persistent local TOTP key and `PAYLOAD_TOTP_ORIGIN=http://10.0.1.143:3000`. Only the new 2FA migration was then applied to the local development database (batch 9), preserving historical migration rows and the development marker. Local enforcement is active; this does not establish target deployment status.

## S3 & CloudFront CDN configuration — IT Support

Storage and CDN settings are supported through **both** CMS Admin (**Site Settings → Storage (S3)** and **CDN Settings**) and environment variables (`src/lib/storage-config.ts`). Any environment variable explicitly set overrides the corresponding database/`storage-config.json` value; when unset, CMS Admin settings apply. Restart the application after changing either source.

| Key | Requirement |
| --- | --- |
| `S3_ENABLED` | Optional (`true`/`false`); automatically enabled when `S3_BUCKET`, `S3_ACCESS_KEY_ID`, and `S3_SECRET_ACCESS_KEY` are all set. |
| `S3_BUCKET` | Target S3 bucket name for the environment. |
| `S3_REGION` | AWS region of the S3 bucket (e.g., `ap-south-2`). |
| `S3_ACCESS_KEY_ID` / `S3_SECRET_ACCESS_KEY` | IAM credentials with `s3:PutObject`, `s3:GetObject`, `s3:DeleteObject`, and `s3:ListBucket` on the bucket. |
| `S3_ENDPOINT` / `S3_FORCE_PATH_STYLE` | Leave `S3_ENDPOINT` empty and `S3_FORCE_PATH_STYLE=false` for standard AWS S3. |
| `CDN_PROVIDER` | `cloudfront`, `cloudflare`, or `none` (inferred as `cloudfront` when `CLOUDFRONT_DISTRIBUTION_ID` is set). |
| `CDN_URL` | Public CDN base URL (e.g., `https://<dist>.cloudfront.net`; aliases: `CLOUDFRONT_URL`, `S3_ASSET_BASE_URL`). |
| `CLOUDFRONT_DISTRIBUTION_ID` | CloudFront Distribution ID (alias: `AWS_CLOUDFRONT_DISTRIBUTION_ID`). |
| `CLOUDFRONT_ORIGIN_PATH` | CloudFront S3 Origin Path (defaults to `/media`; set to empty string `""` for root origin). |
| `CLOUDFRONT_REGION` | CloudFront control-plane region (defaults to `us-east-1`; alias: `AWS_CLOUDFRONT_REGION`). |
| `CLOUDFRONT_ACCESS_KEY_ID` / `CLOUDFRONT_SECRET_ACCESS_KEY` | Optional; omit to reuse S3 credentials. Requires `cloudfront:CreateInvalidation` on the distribution. |

AWS CloudFront origin checklist per environment:
- Use the **regional** S3 origin domain (`<bucket>.s3.<region>.amazonaws.com`), not the global `<bucket>.s3.amazonaws.com` endpoint, to avoid `AuthorizationHeaderMalformed` / `IllegalLocationConstraintException` errors.
- Keep Origin Path `/media` (matching `CLOUDFRONT_ORIGIN_PATH`) and Origin Access Control (OAC) enabled.
- Once CDN cutover is verified, block direct public `s3:GetObject` access on the bucket so media reads are restricted to CloudFront OAC.

## Build and deploy

1. Build the release from the target release branch using the existing deployment job. Include all three migration files, `src/plugins/adminTotp`, `src/plugins/cloudfront-purge.ts`, `src/lib/media-url.ts`, the login/setup components and routes, and the updated lockfile. `.dockerignore` now excludes `.env*` and `storage-config.json` so local credentials are not copied into the Docker build context; still verify no secrets appear in the built artifact. Flag Dockerfile/runtime changes to IT Support before merge or deployment.
2. Keep builds isolated from the production database and storage. The installed beta migrator has no cross-worker lock: a database-connected parallel Next.js build can run the same pending migration in several workers and create duplicate history rows. Before such a build, IT Support must apply pending migrations serially to the reconciled isolated build database. In the checked-out release workspace, after installing the locked dependencies and securely supplying that isolated `DATABASE_URI` and the required secrets, run:

   ```bash
   npm run payload -- migrate
   ```

   This command requires the workspace's Node.js/npm dependencies; do not run it inside the final standalone container. Confirm migration success and the history counts below before starting the parallel build. Reconcile any duplicate history rows against actual outcomes with the database administrator rather than deleting them blindly.
3. IT Support must rehearse the exact final image, using its normal PM2 entrypoint, against a separate isolated restore of the previous release database that has not received these migrations. With the baseline reconciled, confirm all pending migrations run, existing content/publication states and media remain intact, and restarting skips completed migrations without duplicate history rows. Use separate database/storage/CDN configuration from production. Record the image ref and results; this final-image rehearsal remains outstanding.
4. Back up the target database and retain the matching secrets. Stop old application replicas and other writers before the image-size column rename and authentication transition.
5. Deploy exactly one new replica with the existing `DATABASE_URI`, `PAYLOAD_SECRET`, site settings and storage configuration, plus the required TOTP configuration; use `NODE_ENV=production`. Keep other replicas and competing deployment jobs stopped until migration verification completes.
6. Trigger an application request and check logs for successful Payload initialization and every pending migration completion before restoring traffic or starting additional replicas. Next.js reporting “Ready” alone does not confirm migrations completed.

Do not run content seeds for this upgrade. Existing pages, publication states and stored images must be retained.

## Verify

From the database administration tool, check that each migration is recorded exactly once:

```sql
SELECT name, count(*)
FROM public.payload_migrations
WHERE name IN (
  '20261127_071430_sizes_to_variants',
  '20261127_payload_4_schema_delta',
  '20261201_120000_native_admin_totp'
)
GROUP BY name;
```

Check admin login, existing pages/drafts, homepage, treatment/location/blog pages, existing image originals and variants, and configured 2FA/forms/MCP operations. Verify upload/crop/save in the development environment. Confirm no database or storage errors in the logs.

Verify the authentication transition without selecting or printing secrets:

```sql
SELECT enforced, epoch, bootstrapped FROM admin_totp.policy WHERE id = 1;
SELECT count(*) AS legacy_plaintext_rows
FROM public.users
WHERE two_factor_secret IS NOT NULL OR two_factor_backup_codes IS NOT NULL;
SELECT enabled, count(*) FROM admin_totp.factors GROUP BY enabled;
```

Expect `enforced = true`, zero legacy plaintext rows, and factor counts consistent with the pre-release enrolled users. User IDs are unique in the factors table. Recheck after restart; migration history and factor state must remain unchanged.

Using an approved review account on the target environment:

- Confirm password-only and incorrect-code login fail; valid authenticator login succeeds. Existing sessions from before the transition must no longer grant access.
- Confirm an unenrolled account completes `/secure-admin-setup`, receives ten recovery codes once, and cannot reuse an accepted authenticator or recovery code. Store recovery codes privately.
- Confirm a migrated account keeps its authenticator and is prompted to save replacement recovery codes after verified login.
- Confirm password reset requires an authenticator or unused recovery code, logout revokes the session, and admin/editor/viewer permissions remain appropriate.
- Reconnect an MCP client through OAuth after verified login. Check consent, content access, token refresh, and rejection after session revocation. Old password-only MCP sessions must not continue working.

If both the authenticator and all recovery codes are lost, contact the installation owner. Server-side operator recovery helpers exist in `src/plugins/adminTotp/operator.ts`; there is no packaged recovery CLI in the final image. Do not attempt to disable enforcement or edit factor rows manually. A supported operator execution procedure must be prepared and rehearsed before relying on that recovery path.

## Verification completed locally

On 2026-12-01, the production Webpack build and TypeScript checks passed. An isolated database copy was restored to its pre-2FA state and initialized using the built standalone server. Checks covered automatic migration, preservation/encryption of a legacy authenticator, removal of plaintext credentials, migration replay without duplicate factors, restart without migration replay, enrollment, login/replay rejection, recovery codes, password reset, session refresh/logout, role/factor-field protection, concurrent first-user setup, failed-code limits, audit integrity, operator recovery, and MCP OAuth/PKCE/token rotation/expiry.

These were standalone/API checks, not a browser interaction pass or a final Docker/PM2-image rehearsal. The temporary server, database and verification credentials were removed. The project database and deployment were not changed. Earlier standalone media verification failed because `file-type` could not import packaged `strtok3/lib/index.js`; final-image media delivery still needs resolution and verification.

If deployment fails, keep traffic paused. Resolve the failure before retrying; successfully recorded migrations are skipped. The 2FA migration is forward-only and its `down` function deliberately fails. For rollback, restore the database backup together with the previous application image and matching secrets. An image-only rollback is insufficient: the image-size columns were renamed and the 2FA migration cleared the legacy authenticator fields. Preserve the failed-release database securely for investigation before restoring a backup.

Reference: [Payload migration documentation — CI and startup migrations](https://payloadcms.com/docs/database/migrations).
