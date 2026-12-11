# Deployment Guide - Atidi NRI Care

## Table of Contents
- [Environment Setup](#environment-setup)
- [Database Configuration](#database-configuration)
- [CDN Configuration](#cdn-configuration)
- [S3 Storage Configuration](#s3-storage-configuration)
- [Production Deployment](#production-deployment)
- [Troubleshooting](#troubleshooting)

---

## Environment Setup

### Required Environment Variables

Create a `.env` file in the project root with the following variables:

```env
# Database
DATABASE_URI=postgresql://user:password@localhost:5432/atidi

# Payload CMS
PAYLOAD_SECRET=your-secret-key-here

# Site URL
SITE_URL=https://your-domain.com
NODE_ENV=production
```

---

## Database Configuration

### PostgreSQL Setup

1. Create database:
```bash
createdb atidi
```

2. Run migrations:
```bash
npm run payload migrate
```

3. Check migration status:
```bash
npm run payload migrate:status
```

---

## CDN Configuration

The CMS supports **AWS CloudFront** and **Cloudflare** for media delivery and automatic cache purging. Settings can be managed either in **CMS Admin → Site Settings** (**Storage (S3)** and **CDN Settings** tabs) or via **environment variables** — any explicitly set env var overrides the corresponding database/`storage-config.json` field. Restart the application after changing S3 or CDN settings.

### Option 1: AWS CloudFront CDN (Media Distribution)

**Plugin:** Custom `cloudfrontPurgePlugin` (`src/plugins/cloudfront-purge.ts`), already registered in `src/payload.config.ts`.

1. **AWS Setup:**
   - Point the CloudFront origin to the **regional** S3 domain (`<bucket>.s3.<region>.amazonaws.com`) with Origin Path `/media`, Cache Policy `Managed-CachingOptimized`, and Origin Access Control (OAC).
   - Grant the IAM user/role `cloudfront:CreateInvalidation` on the distribution ARN (in addition to S3 bucket object permissions).
   - Once verified, restrict direct public S3 bucket reads so public access goes only through CloudFront OAC.

2. **Configure via Environment Variables (or CMS Admin → Site Settings):**
```env
CDN_PROVIDER=cloudfront
CDN_URL=https://your-distribution.cloudfront.net
CLOUDFRONT_DISTRIBUTION_ID=E1234ABCDEFGH
CLOUDFRONT_ORIGIN_PATH=/media
CLOUDFRONT_REGION=us-east-1
# Optional: omit to reuse S3_ACCESS_KEY_ID / S3_SECRET_ACCESS_KEY
CLOUDFRONT_ACCESS_KEY_ID=
CLOUDFRONT_SECRET_ACCESS_KEY=
```

3. **Behavior:**
   - Public media URLs automatically strip `CLOUDFRONT_ORIGIN_PATH` (default `/media`) so `media/<key>/<file>` is served as `https://<cdn>/<key>/<file>`.
   - Static assets synced via **Site Settings → Storage (S3) → Sync to S3** upload under `<originPath>/assets/` and load via `CDN_URL`.
   - Media updates/replacements and deletions automatically trigger batched CloudFront invalidations after post-commit S3 deletions complete. Invalidation errors are logged and do not roll back CMS operations.

---

### Option 2: Cloudflare CDN

**Plugin:** Custom `cloudflarePurgePlugin` (`src/plugins/cloudflare-purge.ts`), already registered in `src/payload.config.ts`.

Configure the provider, API token, and Zone ID in **Site Settings → CDN Settings** or via `CDN_PROVIDER=cloudflare`, `CLOUDFLARE_API_TOKEN`, and `CLOUDFLARE_ZONE_ID`. Set `NODE_ENV=production` and `SITE_URL`, then restart the application.

---

## S3 Storage Configuration

`@payloadcms/storage-s3` is already wired into the top-level `storage` array in `src/payload.config.ts` and reads from `readStorageConfig()`.

### Environment Variables (optional — overrides CMS Site Settings when set):
```env
S3_ENABLED=true
S3_BUCKET=your-bucket
S3_REGION=ap-south-2
S3_ACCESS_KEY_ID=your-access-key-id
S3_SECRET_ACCESS_KEY=your-secret-access-key
# Leave empty for standard AWS S3; set only for S3-compatible services (e.g. MinIO)
S3_ENDPOINT=
S3_FORCE_PATH_STYLE=false
```

See `.env.example` for the full list of supported variables.

---

## Production Deployment

### Build Steps:

```bash
# Install dependencies
npm install

# Generate types
npm run generate:types

# Build for production
npm run build

# Start production server
npm run start
```

### Docker Deployment:

Build the repository Dockerfile, which uses Node `24.22.3` for every stage and starts the standalone server with the existing `pm2-runtime server.js` command. Package engines require `^24.22.3 || >=26.13.1`.

```bash
docker compose up -d --build
```

See [the Payload 4 deployment handover](docs/PAYLOAD_4_DEPLOYMENT.md) for the migration preparation IT Support must complete before deployment.

### Nginx Configuration:

```nginx
server {
    listen 80;
    server_name athidi-payload-node-dev.ktree.org;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## Troubleshooting

### Cache Not Clearing

1. **Check CDN credentials and Distribution ID / Zone ID are correct**
2. **Verify `NODE_ENV=production`** (required for Cloudflare cache purge; CloudFront runs whenever enabled)
3. **Check server logs** for purge errors:
   ```bash
   tail -f /var/log/app.log | grep -i "cloudfront\|cloudflare"
   ```

### Database Migration Errors

```bash
# Check migration status
npm run payload migrate:status

# Fresh migration (WARNING: drops all data)
npm run payload migrate:fresh

# Push schema changes in development
npm run payload push
```

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next

# Clear node_modules cache
rm -rf node_modules/.cache

# Reinstall dependencies
rm -rf node_modules && npm install
```

---

## Environment Variables Summary

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URI` | PostgreSQL connection string | Yes |
| `PAYLOAD_SECRET` | Secret key for Payload CMS | Yes |
| `SITE_URL` | Public URL of the site | Yes |
| `NODE_ENV` | Environment (development/production) | Yes |
| `S3_ENABLED` | Enable S3 storage (`true`/`false`) | Optional (overrides Admin) |
| `S3_BUCKET` | S3 Bucket name | Optional (overrides Admin) |
| `S3_REGION` | S3 Bucket AWS region | Optional (overrides Admin) |
| `S3_ACCESS_KEY_ID` | S3 Access Key ID | Optional (overrides Admin) |
| `S3_SECRET_ACCESS_KEY` | S3 Secret Access Key | Optional (overrides Admin) |
| `S3_ENDPOINT` | Custom S3 endpoint (leave empty for AWS S3) | Optional |
| `S3_FORCE_PATH_STYLE` | Force path-style URLs (`false` for AWS S3) | Optional |
| `CDN_PROVIDER` | `cloudfront`, `cloudflare`, or `none` | Optional (overrides Admin) |
| `CDN_URL` | Public CDN base URL (aliases: `CLOUDFRONT_URL`, `S3_ASSET_BASE_URL`) | Optional (overrides Admin) |
| `CLOUDFRONT_DISTRIBUTION_ID` | CloudFront Distribution ID (alias: `AWS_CLOUDFRONT_DISTRIBUTION_ID`) | Optional (overrides Admin) |
| `CLOUDFRONT_ORIGIN_PATH` | CloudFront Origin Path (default `/media`) | Optional |
| `CLOUDFRONT_REGION` | CloudFront API region (default `us-east-1`) | Optional |
| `CLOUDFRONT_ACCESS_KEY_ID` | CloudFront Access Key ID (defaults to S3 key) | Optional |
| `CLOUDFRONT_SECRET_ACCESS_KEY` | CloudFront Secret Access Key (defaults to S3 secret) | Optional |
| `CLOUDFLARE_API_TOKEN` | Cloudflare API token | If using Cloudflare via env |
| `CLOUDFLARE_ZONE_ID` | Cloudflare Zone ID | If using Cloudflare via env |
