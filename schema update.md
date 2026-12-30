# Database Schema Updates

## 2026-12-28 — 05:05 PM

### Treatment Landing Page Content Fields (`landingPage` group on `Treatments`)
- **Payload Config:** `src/collections/Treatments.ts` (`landingPage` group)
- **Migration:** `src/migrations/20261228_treatment_landing_fields.ts` (registered in `src/migrations/index.ts`; runs via `prodMigrations`)
- **New Columns on `treatments`:** `landing_page_hero_*`, `landing_page_intro_*`, `landing_page_overview_*`, `landing_page_benefits_*`, `landing_page_mid_cta_*`, `landing_page_callout_*`, `landing_page_options_*`, `landing_page_pricing_*`, `landing_page_steps_heading`, `landing_page_nri_*`, `landing_page_candidate_*`, `landing_page_why_choose_heading`, `landing_page_closing_*` (`varchar`).
- **New Child Tables:**
  1. `public.treatments_landing_page_benefits_items`
  2. `public.treatments_landing_page_options_items`
  3. `public.treatments_landing_page_pricing_rows`
  4. `public.treatments_landing_page_why_choose_items`

---

## 2026-12-23 — 10:12 AM

### Consultation Form Confirmation Fields (`consultationFormBlock` on `Pages`)
- **Payload Config:** `src/collections/Pages.ts` (`consultationFormBlock`)
- **Migration:** `src/migrations/20261223_consultation_success_fields.ts` (registered in `src/migrations/index.ts`; runs via `prodMigrations`)
- **New Columns (on `pages_blocks_consultation_form_block` and `_pages_v_blocks_consultation_form_block`):**
  - `success_title` (`varchar`, default `'Thank you, {name}!'`)
  - `success_message` (`varchar`, default `"We've received your free consultation request. Our Atidi care coordinator will contact you shortly on {phone}."`)
  - `success_button_label` (`varchar`, default `'Submit Another Request'`)

---

## 2026-12-21 — 01:26 PM

### Consultation Requests Table (`consultation-requests` collection)
- **Payload Config:** `src/collections/ConsultationRequests.ts` (registered in `src/payload.config.ts`)
- **Migration:** `src/migrations/20261221_consultation_requests.ts` (registered in `src/migrations/index.ts` and auto-ensured in `entrypoint.sh`)
- **New Table & Types:**
  - `public.consultation_requests` (`id`, `name`, `location`, `phone`, `issue`, `request_type`, `status`, `notes`, `updated_at`, `created_at`)
  - Enums: `enum_consultation_requests_request_type`, `enum_consultation_requests_status`
  - Added `consultation_requests_id` FK column + index to `payload_locked_documents_rels`

---

## 2026-12-21 — 11:06 AM

### Consultation Form Section (`consultationFormBlock` on `Pages`)
- **Payload Config:** `src/collections/Pages.ts` (`consultationFormBlock`)
- **Migration:** `src/migrations/20261221_consultation_form_block.ts` (registered in `src/migrations/index.ts` and auto-ensured in `entrypoint.sh`)
- **New Tables:**
  1. `public.pages_blocks_consultation_form_block`
  2. `public.pages_blocks_consultation_form_block_perks`
  3. `public._pages_v_blocks_consultation_form_block`
  4. `public._pages_v_blocks_consultation_form_block_perks`

---

## 2026-12-19 — 03:30 PM

### Dental Tourism Showcase Images (`images` array on `Pages` → `whyClinicsBlock`)
- **Payload Config:** `src/collections/Pages.ts` (`images` array field, max 8 rows)
- **Migration:** `src/migrations/20261219_why_clinics_images.ts` (registered in `src/migrations/index.ts`)
- **New Tables:**
  1. `public.pages_blocks_why_clinics_block_images`
  2. `public._pages_v_blocks_why_clinics_block_images` (draft/versioning table)

#### Columns Added
| Column | Type | Notes |
| --- | --- | --- |
| `_order` | `integer NOT NULL` | Image display order |
| `_parent_id` | `varchar` / `integer NOT NULL` | FK → `pages_blocks_why_clinics_block(id)` / `_pages_v_blocks_why_clinics_block(id)` (`ON DELETE CASCADE`) |
| `id` | `varchar` / `serial PRIMARY KEY` | Row identifier |
| `image_id` | `integer` | FK → `media(id)` (`ON DELETE SET NULL`) — uploaded image |
| `alt` | `varchar DEFAULT 'Atidi Dental Tourism in India'` | Alt text |
| `tag` | `varchar` | Optional badge tag (e.g. `Modern Clinic`, `3D CBCT`) |
| `caption` | `varchar` | Optional caption |
| `_uuid` | `varchar` | Present on `_pages_v_blocks_why_clinics_block_images` |

---

## 2026-12-19 — 02:35 PM

### About / Why Atidi Section Images (`images` array on `Pages` → `aboutAtidiBlock`)
- **Payload Config:** `src/collections/Pages.ts` (`images` array field, max 4 rows)
- **Migration:** `src/migrations/20261219_about_atidi_images.ts` (registered in `src/migrations/index.ts`)
- **New Tables:**
  1. `public.pages_blocks_about_atidi_block_images`
  2. `public._pages_v_blocks_about_atidi_block_images` (draft/versioning table)

#### Columns Added
| Column | Type | Notes |
| --- | --- | --- |
| `_order` | `integer NOT NULL` | Image display order |
| `_parent_id` | `varchar` / `integer NOT NULL` | FK → `pages_blocks_about_atidi_block(id)` / `_pages_v_blocks_about_atidi_block(id)` (`ON DELETE CASCADE`) |
| `id` | `varchar` / `serial PRIMARY KEY` | Row identifier |
| `image_id` | `integer` | FK → `media(id)` (`ON DELETE SET NULL`) — uploaded image |
| `alt` | `varchar DEFAULT 'Atidi NRI Care'` | Alt text |
| `caption` | `varchar` | Optional caption |
| `_uuid` | `varchar` | Present on `_pages_v_blocks_about_atidi_block_images` |

---

## 2026-12-17 — 03:25 PM

### Hero Mosaic Tiles (`mosaicTiles` array on `Pages` → `hero` block)
- **Payload Config:** `src/collections/Pages.ts` (`mosaicTiles` array field, max 8 rows)
- **New Tables:**
  1. `public.pages_blocks_hero_mosaic_tiles`
  2. `public._pages_v_blocks_hero_mosaic_tiles` (draft/versioning table)

#### Columns Added
| Column | Type | Notes |
| --- | --- | --- |
| `_order` | `integer NOT NULL` | Tile display order |
| `_parent_id` | `varchar` / `integer NOT NULL` | FK → `pages_blocks_hero(id)` / `_pages_v_blocks_hero(id)` (`ON DELETE CASCADE`) |
| `id` | `varchar` / `serial PRIMARY KEY` | Row identifier |
| `image_id` | `integer` | FK → `media(id)` (`ON DELETE SET NULL`) — uploaded poster/tile image |
| `image_url` | `varchar` | Optional static path or URL fallback |
| `video_id` | `integer` | FK → `media(id)` (`ON DELETE SET NULL`) — uploaded video |
| `video_url` | `varchar` | Optional static path or URL fallback |
| `alt` | `varchar DEFAULT 'Atidi NRI Care'` | Alt text |
| `_uuid` | `varchar` | Present on `_pages_v_blocks_hero_mosaic_tiles` |

#### SQL Migration Script
```sql
CREATE TABLE IF NOT EXISTS "pages_blocks_hero_mosaic_tiles" (
  "_order" integer NOT NULL,
  "_parent_id" varchar NOT NULL,
  "id" varchar PRIMARY KEY NOT NULL,
  "image_id" integer REFERENCES "media"("id") ON DELETE SET NULL,
  "image_url" varchar,
  "video_id" integer REFERENCES "media"("id") ON DELETE SET NULL,
  "video_url" varchar,
  "alt" varchar DEFAULT 'Atidi NRI Care'
);
CREATE INDEX IF NOT EXISTS "pages_blocks_hero_mosaic_tiles_order_idx" ON "pages_blocks_hero_mosaic_tiles" ("_order");
CREATE INDEX IF NOT EXISTS "pages_blocks_hero_mosaic_tiles_parent_id_idx" ON "pages_blocks_hero_mosaic_tiles" ("_parent_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_hero_mosaic_tiles_image_idx" ON "pages_blocks_hero_mosaic_tiles" ("image_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_hero_mosaic_tiles_video_idx" ON "pages_blocks_hero_mosaic_tiles" ("video_id");
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_blocks_hero_mosaic_tiles_parent_id_fk') THEN
    ALTER TABLE "pages_blocks_hero_mosaic_tiles"
      ADD CONSTRAINT "pages_blocks_hero_mosaic_tiles_parent_id_fk"
      FOREIGN KEY ("_parent_id") REFERENCES "pages_blocks_hero"("id") ON DELETE CASCADE;
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS "_pages_v_blocks_hero_mosaic_tiles" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY NOT NULL,
  "image_id" integer REFERENCES "media"("id") ON DELETE SET NULL,
  "image_url" varchar,
  "video_id" integer REFERENCES "media"("id") ON DELETE SET NULL,
  "video_url" varchar,
  "alt" varchar DEFAULT 'Atidi NRI Care',
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_hero_mosaic_tiles_order_idx" ON "_pages_v_blocks_hero_mosaic_tiles" ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_hero_mosaic_tiles_parent_id_idx" ON "_pages_v_blocks_hero_mosaic_tiles" ("_parent_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_hero_mosaic_tiles_image_idx" ON "_pages_v_blocks_hero_mosaic_tiles" ("image_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_hero_mosaic_tiles_video_idx" ON "_pages_v_blocks_hero_mosaic_tiles" ("video_id");
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_blocks_hero_mosaic_tiles_parent_id_fk') THEN
    ALTER TABLE "_pages_v_blocks_hero_mosaic_tiles"
      ADD CONSTRAINT "_pages_v_blocks_hero_mosaic_tiles_parent_id_fk"
      FOREIGN KEY ("_parent_id") REFERENCES "_pages_v_blocks_hero"("id") ON DELETE CASCADE;
  END IF;
END $$;
```

---

## 2026-12-16 — Local Database Initialization

### Base Payload Schema + `admin_totp` Schema
- Pushed initial Payload CMS `public.*` tables to `atidi_dev`.
- Created the `admin_totp` schema and tables (`policy`, `factors`, `verified_sessions`, `attempts`, `audit`) matching `src/migrations/20261201_120000_native_admin_totp.ts`.
