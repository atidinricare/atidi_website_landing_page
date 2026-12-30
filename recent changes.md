# Recent Changes

## 2026-12-30

### 09:53 AM — Optimized Hero Video Queue & Image Lazy Loading for Faster Page Loads
- **Files:** `src/components/HeroMosaic.jsx`, `src/components/WhyAtidiClinics.jsx`, `src/components/Testimonials.jsx`, `src/components/Footer.jsx`, `src/components/BlogPageClient.jsx`, `src/components/TestimonialVideos.jsx`
- Updated `HeroMosaic.jsx` so high-priority hero images (`fetchPriority="high"`, `decoding="async"`) load first, and mosaic videos stream sequentially one at a time after initial paint/idle (`preload="metadata"`, advancing as each video loads, with instant load on hover/click and Save-Data/2G awareness) instead of opening 8 simultaneous `preload="auto"` streams.
- Added `loading="lazy"` and `decoding="async"` to below-the-fold images across `WhyAtidiClinics.jsx`, `Testimonials.jsx`, `Footer.jsx`, `BlogPageClient.jsx`, and `TestimonialVideos.jsx` (`preload="metadata"` on modal video).

## 2026-12-29

### 04:28 PM — Designed & Connected `/nri-dental-care-hyderabad` Page to Payload CMS (`Pages`)
- **Files:** `src/app/(frontend)/nri-dental-care-hyderabad/page.tsx`, `src/components/ServiceLandingClient.jsx`
- Added optional 3rd comparison column (`USA / UK Cost`) to the `ServiceLandingClient` pricing table when `usaCost` is provided.
- Built `/nri-dental-care-hyderabad` responsive for desktop, tablet (`≤ 1024px`), and mobile (`≤ 768px`), connected directly to **CMS Admin → Pages** (`slug: nri-dental-care-hyderabad`) with exact SEO metadata and `FAQPage` JSON-LD schema (zero DB migrations needed).

### 04:17 PM — Created `Emergency Dental Care` Treatment (`Urgent Care`) & Designed `/emergency-dental-care-hyderabad`
- **Files:** `src/lib/treatment-landings.ts`, `src/app/(frontend)/emergency-dental-care-hyderabad/page.tsx`
- Created category `Urgent Care` and treatment **Emergency Dental Care** (`slug: emergency-dental-care-hyderabad`, `featured: true`, `opensInNewTab: true`) in **CMS Admin → Treatments**.
- Added `/emergency-dental-care-hyderabad` using the responsive Atidi `ServiceLandingClient` template (desktop, tablet `≤ 1024px`, mobile `≤ 768px`) with all editable `Landing Page Content` fields, procedure steps, FAQs, SEO metadata, and `FAQPage` JSON-LD schema (zero DB migrations needed).

### 04:11 PM — Designed & Connected `/pediatric-dentistry-hyderabad` to CMS Treatment (`Pediatric Dentistry`)
- **Files:** `src/lib/treatment-landings.ts`, `src/app/(frontend)/pediatric-dentistry-hyderabad/page.tsx`
- Added `/pediatric-dentistry-hyderabad` using the responsive Atidi `ServiceLandingClient` template (desktop, tablet `≤ 1024px`, mobile `≤ 768px`), connected directly to **CMS Admin → Treatments → Pediatric Dentistry** (`ID: 21`, `slug: pediatric-dentistry-hyderabad`, aliases `pediatric-dentistry`, `kids-dentist`).
- Populated all editable `Landing Page Content` fields, parent tips steps, FAQs, SEO metadata, and `FAQPage` JSON-LD schema on the `Pediatric Dentistry` record (zero DB migrations needed).

### 04:04 PM — Designed & Connected `/wisdom-tooth-removal-hyderabad` to CMS Treatment (`Wisdom Teeth Removal`)
- **Files:** `src/lib/treatment-landings.ts`, `src/app/(frontend)/wisdom-tooth-removal-hyderabad/page.tsx`
- Added `/wisdom-tooth-removal-hyderabad` using the responsive Atidi `ServiceLandingClient` template (desktop, tablet `≤ 1024px`, mobile `≤ 768px`), connected directly to **CMS Admin → Treatments → Wisdom Teeth Removal** (`ID: 12`, `slug: wisdom-tooth-removal-hyderabad`, aliases `wisdom-teeth`, `wisdom-tooth-removal`).
- Populated all editable `Landing Page Content` fields, procedure steps, FAQs, SEO metadata, and `FAQPage` JSON-LD schema on the `Wisdom Teeth Removal` record (zero DB migrations needed).

### 03:58 PM — Designed & Connected `/dentures-hyderabad` to CMS Treatment (`Dentures`)
- **Files:** `src/lib/treatment-landings.ts`, `src/app/(frontend)/dentures-hyderabad/page.tsx`
- Added `/dentures-hyderabad` using the responsive Atidi `ServiceLandingClient` template (desktop, tablet `≤ 1024px`, mobile `≤ 768px`), connected directly to **CMS Admin → Treatments → Dentures** (`ID: 14`, `slug: dentures-hyderabad`, alias `dentures`).
- Populated all editable `Landing Page Content` fields, procedure steps, FAQs, SEO metadata, and `FAQPage` JSON-LD schema on the `Dentures` record (zero DB migrations needed).

### 03:51 PM — Designed & Connected `/dental-crowns-hyderabad` to CMS Treatment (`Dental Crowns`)
- **Files:** `src/lib/treatment-landings.ts`, `src/app/(frontend)/dental-crowns-hyderabad/page.tsx`
- Added `/dental-crowns-hyderabad` using the responsive Atidi `ServiceLandingClient` template (desktop, tablet `≤ 1024px`, mobile `≤ 768px`), connected directly to **CMS Admin → Treatments → Dental Crowns** (`ID: 6`, `slug: dental-crowns-hyderabad`, aliases `dental-crowns`, `crowns`).
- Populated all editable `Landing Page Content` fields, procedure steps, FAQs, SEO metadata, and `FAQPage` JSON-LD schema on the `Dental Crowns` record (zero DB migrations needed).

### 03:21 PM — Designed & Connected `/teeth-whitening-hyderabad` to CMS Treatment (`Teeth Whitening`)
- **Files:** `src/lib/treatment-landings.ts`, `src/app/(frontend)/teeth-whitening-hyderabad/page.tsx`
- Added `/teeth-whitening-hyderabad` using the responsive Atidi `ServiceLandingClient` template (desktop, tablet `≤ 1024px`, mobile `≤ 768px`), connected directly to **CMS Admin → Treatments → Teeth Whitening** (`ID: 5`, `slug: teeth-whitening-hyderabad`, aliases `teeth-whitening`, `whitening`).
- Populated all editable `Landing Page Content` fields, procedure steps, FAQs, SEO metadata, and `FAQPage` JSON-LD schema on the `Teeth Whitening` record (zero DB migrations needed).

### 03:15 PM — Designed & Connected `/dental-veneers-hyderabad` to CMS Treatment (`Dental Veneers`)
- **Files:** `src/lib/treatment-landings.ts`, `src/app/(frontend)/dental-veneers-hyderabad/page.tsx`
- Added `/dental-veneers-hyderabad` using the responsive Atidi `ServiceLandingClient` template (desktop, tablet `≤ 1024px`, mobile `≤ 768px`), connected directly to **CMS Admin → Treatments → Dental Veneers** (`ID: 3`, `slug: dental-veneers-hyderabad`, aliases `dental-veneers`, `veneers`).
- Populated all editable `Landing Page Content` fields, procedure steps, FAQs, SEO metadata, and `FAQPage` JSON-LD schema on the `Dental Veneers` record (zero DB migrations needed).

### 02:51 PM — Linked `/full-mouth-dental-implants-hyderabad` to `Full Mouth Dental Implants` Treatment (`ID: 26`)
- **File:** `src/lib/treatment-landings.ts`
- Normalized leading/trailing slashes in `getTreatmentLandingBySlug` and updated the new **Full Mouth Dental Implants** treatment (`ID: 26`) with clean name, `slug: full-mouth-dental-implants-hyderabad`, and full editable `Landing Page Content`, procedure steps, FAQs, and SEO metadata.

### 02:33 PM — Linked `/smile-makeover-hyderabad` to `Full Mouth Makeover` Treatment Card
- **File:** `src/lib/treatment-landings.ts`
- Updated slug alias mapping so clicking the **Full Mouth Makeover** card (`ID: 4`, `slug: smile-makeover-hyderabad`) opens `/smile-makeover-hyderabad` with the full Smile Makeover landing page design and CMS content; restored `Digital Smile Design` (`ID: 13`) to `slug: smile-design`.

### 12:16 PM — Designed & Connected `/smile-makeover-hyderabad` to CMS Treatment (`Digital Smile Design`)
- **Files:** `src/lib/treatment-landings.ts`, `src/app/(frontend)/smile-makeover-hyderabad/page.tsx`
- Added `/smile-makeover-hyderabad` using the responsive Atidi `ServiceLandingClient` template (desktop, tablet `≤ 1024px`, mobile `≤ 768px`), connected directly to **CMS Admin → Treatments → Digital Smile Design** (`slug: smile-makeover-hyderabad`, aliases `smile-design`, `smile-makeover`).
- Populated all editable `Landing Page Content` fields, procedure steps, FAQs, SEO metadata, and `FAQPage` JSON-LD schema on the `Digital Smile Design` record (zero DB migrations needed).

### 12:12 PM — Designed & Connected `/braces-treatment-hyderabad` to CMS Treatment (`Orthodontic Treatment`)
- **Files:** `src/lib/treatment-landings.ts`, `src/app/(frontend)/braces-treatment-hyderabad/page.tsx`
- Added `/braces-treatment-hyderabad` using the responsive Atidi `ServiceLandingClient` template (desktop, tablet `≤ 1024px`, mobile `≤ 768px`), connected directly to **CMS Admin → Treatments → Orthodontic Treatment** (`slug: braces-treatment-hyderabad`, aliases `orthodontics`, `braces`).
- Populated all editable `Landing Page Content` fields, procedure steps, FAQs, SEO metadata, and `FAQPage` JSON-LD schema on the `Orthodontic Treatment` record (zero DB migrations needed).

### 11:55 AM — Designed & Connected `/clear-aligners-hyderabad` to CMS Treatment (`Invisalign/Aligners`)
- **Files:** `src/lib/treatment-landings.ts`, `src/app/(frontend)/clear-aligners-hyderabad/page.tsx`
- Added `/clear-aligners-hyderabad` using the responsive Atidi `ServiceLandingClient` template (desktop, tablet `≤ 1024px`, mobile `≤ 768px`), connected directly to **CMS Admin → Treatments → Invisalign/Aligners** (`slug: clear-aligners-hyderabad`, aliases `invisalign-aligners`, `clear-aligners`).
- Populated all editable `Landing Page Content` fields, procedure steps, FAQs, SEO metadata, and `FAQPage` JSON-LD schema on the `Invisalign/Aligners` treatment record (zero DB migrations needed).

## 2026-12-28

### 05:14 PM — Fixed "Back to Treatments" Alignment & Redirect on Treatment Landing Pages
- **Files:** `src/components/ServiceLandingClient.jsx`, `src/components/ServiceLanding.module.css`
- Placed `← Back to Treatments` in its own dedicated `.backRow` above the Hero eyebrow/headline as a clean pill button (preventing it from sitting inline beside the eyebrow).
- Switched the link to a standard `<a href="/#treatments">` so clicking **Back to Treatments** reliably redirects to the Home page `#treatments` section.

### 05:05 PM — Added CMS-Editable `Landing Page Content` Fields to `Treatments` Collection + Versioned Migration
- **Files:** `src/collections/Treatments.ts`, `src/migrations/20261228_treatment_landing_fields.ts`, `src/migrations/index.ts`, `src/lib/adapters.ts`, `src/lib/treatment-landings.ts`, `schema update.md`
- Added a collapsible `Landing Page Content` (`landingPage`) group to **CMS Admin → Treatments** so every section (Hero, Intro, Overview, Benefits/Signs, Inline CTA, Callout Card, Treatment Options, Pricing Table, Steps Heading, NRI & Eligibility/Comparison Cards, Why Choose Atidi, Closing CTA) is editable directly inside each Treatment record.
- Added idempotent versioned migration `20261228_treatment_landing_fields` registered in `src/migrations/index.ts` (no SQL in `entrypoint.sh`).
- Populated all 4 Hyderabad treatments (`dental-implants-hyderabad`, `full-mouth-dental-implants-hyderabad`, `all-on-4-dental-implants-hyderabad`, `root-canal-treatment-hyderabad`) with full editable landing content in local CMS Admin.

### 04:55 PM — Linked Hyderabad Service Landings Directly to CMS Treatments (Replacing Old Treatment Detail Design)
- **Files:** `src/lib/treatment-landings.ts`, `src/app/(frontend)/treatments/[slug]/page.tsx`, `src/app/(frontend)/dental-implants-hyderabad/page.tsx`, `src/app/(frontend)/full-mouth-dental-implants-hyderabad/page.tsx`, `src/app/(frontend)/all-on-4-dental-implants-hyderabad/page.tsx`, `src/app/(frontend)/root-canal-treatment-hyderabad/page.tsx`, `src/components/HomePageClient.jsx`, `src/components/ServiceLandingClient.jsx`, `src/components/ServiceLanding.module.css`
- Consolidated the 4 Hyderabad service landing pages (`dental-implants-hyderabad`, `full-mouth-dental-implants-hyderabad`, `all-on-4-dental-implants-hyderabad`, `root-canal-treatment-hyderabad`) into `src/lib/treatment-landings.ts` and connected them directly to **CMS Admin → Treatments** (instead of separate entries in **Pages**).
- Clicking **Dental Implants**, **Full Mouth Makeover**, **All-on-4 Implants**, or **Root Canal Treatment** in the Home page **Treatments** section (or visiting `/treatments/<slug>` or `/<slug>`) now renders the new responsive `ServiceLandingClient` design with live procedure steps, FAQs, and SEO metadata from **Treatments**, plus a `Back to Treatments` link.

### 04:02 PM — Designed & Connected `/root-canal-treatment-hyderabad` Service Landing Page to Payload CMS
- **Files:** `src/app/(frontend)/root-canal-treatment-hyderabad/page.tsx`, `src/components/ServiceLandingClient.jsx`
- Extended `ServiceLandingClient` with an optional `calloutSection` card (used for *Is Root Canal Treatment Painful?*) and built `/root-canal-treatment-hyderabad` responsive for desktop, tablet (`≤ 1024px`), and mobile (`≤ 768px`).
- Connected to Payload CMS (`Pages` slug `root-canal-treatment-hyderabad`) with exact SEO metadata and `FAQPage` JSON-LD schema (zero DB migrations required).

### 03:15 PM — Designed & Connected `/all-on-4-dental-implants-hyderabad` Service Landing Page to Payload CMS
- **Files:** `src/app/(frontend)/all-on-4-dental-implants-hyderabad/page.tsx`, `src/components/ServiceLandingClient.jsx`
- Added `/all-on-4-dental-implants-hyderabad` using the responsive Atidi service landing template (desktop, tablet `≤ 1024px`, mobile `≤ 768px`) with customizable eyebrow labels on the dual info cards (*NRI Care* + *Comparison: All-on-4 vs All-on-6*).
- Connected to Payload CMS (`Pages` slug `all-on-4-dental-implants-hyderabad`) with exact SEO metadata and `FAQPage` JSON-LD schema (zero DB migrations required).

### 12:35 PM — Designed & Connected `/full-mouth-dental-implants-hyderabad` Service Landing Page to Payload CMS
- **Files:** `src/app/(frontend)/full-mouth-dental-implants-hyderabad/page.tsx`, `src/components/ServiceLandingClient.jsx`, `src/components/ServiceLanding.module.css`
- Extended reusable `ServiceLandingClient` with an optional responsive 3-column `optionsSection` (for treatment options) and centered single-card NRI layout (`singleInfoWrap`) for desktop, tablet (`≤ 1024px`), and mobile (`≤ 768px`).
- Connected `/full-mouth-dental-implants-hyderabad` to Payload CMS (`Pages` slug `full-mouth-dental-implants-hyderabad`) using existing CMS blocks with SEO metadata and `FAQPage` JSON-LD schema (zero DB migrations required).

### 11:42 AM — Designed & Connected `/dental-implants-hyderabad` Service Landing Page to Payload CMS
- **Files:** `src/app/(frontend)/dental-implants-hyderabad/page.tsx`, `src/components/ServiceLandingClient.jsx`, `src/components/ServiceLanding.module.css`
- Built reusable Atidi-themed service landing layout (`ServiceLandingClient`) fully responsive for desktop, tablet (`≤ 1024px`), and mobile (`≤ 768px`).
- Connected `/dental-implants-hyderabad` to Payload CMS (`Pages` slug `dental-implants-hyderabad`) using existing CMS blocks (`hero`, `richContent`, `principlesList`, `costGuideBlock`, `ctaBlock`, `legalContent`, SEO `meta` + `FAQPage` JSON-LD schema) with zero DB migrations required.

### 10:16 AM — Restored Row-by-Row Process Steps on Mobile While Keeping Single-Line Heading
- **File:** `src/components/HowItWorks.module.css`
- Restored the Process steps (`01`, `02`, `03`) back to a vertical row-by-row layout on mobile (matching desktop), while keeping **Three simple steps.** on a single centered line strictly for mobile view (`≤ 768px`).

## 2026-12-24

### 12:18 PM — Placed Process Steps (01, 02, 03) in a Single Horizontal Row on Mobile View Only
- **File:** `src/components/HowItWorks.module.css`
- Updated `.right` to a 3-column horizontal grid (`repeat(3, minmax(0, 1fr))`) strictly inside `@media (max-width: 768px)` with a horizontal connecting timeline behind the `01`, `02`, `03` circles and neatly centered titles, icons, and descriptions underneath (desktop & tablet layouts untouched).

### 12:04 PM — Capped Mobile Treatments List to 10 Total (3 Initial + Load More to 10)
- **File:** `src/components/Treatments.jsx`
- Capped mobile view (`≤ 768px`) to at most `10` treatments total (`3` initially, clicking **Load More Treatments** expands up to `10` total, then switches to **See Less**).
- Desktop (`> 1200px`) and tablet (`769px–1200px`) remain untouched and continue to load all treatments.

### 11:46 AM — Made "Three simple steps." Single-Line Centered on Mobile View Only
- **Files:** `src/components/HowItWorks.jsx`, `src/components/HowItWorks.module.css`
- Added `.titleBreak` to heading line breaks and hid it strictly on mobile (`≤ 768px`) with responsive centered sizing so **Three simple steps.** renders cleanly on one centered line on mobile without affecting desktop or tablet.

### 11:35 AM — Center-Aligned Hero Stats on Mobile View Only
- **File:** `src/app/(frontend)/globals.css`
- Centered `.hero-stats` and `.hero-stat` strictly inside `@media (max-width: 768px)` so desktop and tablet layouts remain untouched.

### 11:32 AM — Removed `HELLO` Background Watermark from Contact Us Page
- **File:** `src/components/ContactUsClient.jsx`
- Removed the large `HELLO` background watermark (`styles.bgText`) from the Contact Us page.

### 11:08 AM — Added "Book Free Consultation" Links to Footer, Contact Us, and Our Services Pages
- **Files:** `src/components/Footer.jsx`, `src/components/ContactUsClient.jsx`, `src/components/OurServicesClient.jsx`
- Added **Book Free Consultation** (`/consultation`) to the **Footer** (auto-included under **Contact** or **Resources** even when remote CMS Footer hasn't added it yet).
- Added a **Free Consultation** card linking to `/consultation` on the **Contact Us** page (completing a balanced 6-card grid).
- Wired the **"Book a free consultation"** closing CTA button on the **Our Services** page to `/consultation`.

## 2026-12-23

### 04:46 PM — Kept FAQ Question Numbers Visible on Mobile View (`≤ 480px`)
- **Files:** `src/components/FAQ.module.css`, `src/components/FAQ.jsx`
- Removed `display: none` on `.questionNum` inside `@media (max-width: 480px)` and adjusted the mobile grid to `28px 1fr 32px` so FAQ numbers (`01`, `02`, `03`...) remain cleanly visible without cutting off on small mobile screens.
- Updated the FAQ header counter to show `00` when all items are collapsed and the active item number when expanded.

### 12:34 PM — Center-Aligned Footer on Mobile View Only
- **File:** `src/app/(frontend)/globals.css`
- Centered `.footer-grid`, `.footer-brand`, `.footer-logo`, `.footer-brand p`, and `.footer-links` strictly inside `@media (max-width: 768px)` so desktop and tablet footer layouts remain completely untouched.

### 10:53 AM — Updated Treatment Pricing Table to Show First 6 Rows Before "See More"
- **File:** `src/components/CostGuide.jsx`
- Changed `INITIAL_ROWS` from `2` to `6` so the Treatment Pricing table displays the first 6 rows initially across desktop, tablet, and mobile, followed by **See More** (loads all remaining rows) and **See Less**.

### 10:47 AM — Temporarily Hid "As Featured In" Media Logos in Trust Banner
- **File:** `src/components/TrustBanner.jsx`
- Temporarily commented out the **As Featured In** heading and media logos (`Times of India`, `Entrepreneur`, `The Economic Times`, `Business Standard`, `YourStory`) in `TrustBanner.jsx` while keeping the 4 trust metric items and CMS data intact.

### 10:37 AM — Made Hero Stats Responsive (Row on Desktop/Tablet, Column on Mobile)
- **File:** `src/app/(frontend)/globals.css`
- Kept `.hero-stats` as-is (row-wise) on desktop, balanced into an even single row on tablet (`≤ 1024px`), and stacked into a clean vertical column on mobile (`≤ 768px`) without changing the theme or typography style.

### 10:12 AM — Made Consultation Form "Thank You" Confirmation Screen Editable in Payload CMS
- **Files:** `src/collections/Pages.ts`, `src/components/ConsultationFormClient.jsx`, `src/migrations/20261223_consultation_success_fields.ts`, `src/migrations/index.ts`, `schema update.md`
- Added **Thank You Heading** (`successTitle`), **Thank You Message** (`successMessage`), and **Thank You Button Label** (`successButtonLabel`) fields to `consultationFormBlock` in Payload CMS (with `{name}`, `{phone}`, `{email}` placeholder support).
- Added version-tracked Payload migration `20261223_consultation_success_fields` (no SQL in `entrypoint.sh`).

## 2026-12-22

### 10:38 PM — Restored Original Single-Row Hero Stats Design
- **Files:** `src/app/(frontend)/globals.css`, `src/components/HomePageClient.jsx`
- Restored `.hero-stats` from the stacked card layout back to the original clean horizontal single-row layout (`2rem` serif value on top, uppercase letter-spaced label below) with responsive spacing across desktop, tablet, and mobile.

### 10:25 PM — Removed SQL Statements from `entrypoint.sh` (Relying on Versioned Payload Migrations)
- **File:** `entrypoint.sh`
- Removed `ensure_custom_tables()` and all raw `psql` schema SQL from `entrypoint.sh` so container startups/restarts no longer re-run SQL directly.
- Verified all 5 custom schema migrations (`20261217_hero_mosaic_tiles`, `20261219_about_atidi_images`, `20261219_why_clinics_images`, `20261221_consultation_form_block`, `20261221_consultation_requests`) are complete, registered in `src/migrations/index.ts`, and executed in a controlled, version-tracked manner via `prodMigrations` in `src/payload.config.ts`.

### 09:54 PM — Kept All FAQ Questions Collapsed by Default
- **File:** `src/components/FAQ.jsx`
- Changed initial `expandedIndex` state from `0` to `null` (and reset to `null` when collapsing expanded FAQ items) so the first FAQ question is no longer open by default.

### 09:51 PM — Updated Locations "Explore More Locations" to Load All at Once
- **Files:** `src/components/Locations.jsx`, `src/components/Locations.module.css`
- Changed **Explore More Locations** for both **India** and **USA** tabs to reveal all remaining locations in a single click (with smooth capped stagger animation) and switch to **Show Less** to collapse back to the initial 3 cards.
- Tuned button sizing and touch targets for desktop, tablet (`≤ 1024px`), and mobile (`≤ 768px` / `≤ 480px`).

### 09:47 PM — Updated Treatment Pricing ("Cost Guide") See More to Load All Rows at Once
- **Files:** `src/components/CostGuide.jsx`, `src/components/CostGuide.module.css`
- Changed the Treatment Pricing (`CostGuide`) **See More** button to expand all remaining pricing rows in a single click (showing `+{remaining}` total remaining rows) and toggle to a **See Less** button to collapse back to the initial 2 rows.
- Tuned button sizing and touch targets for desktop, tablet (`≤ 1024px`), and mobile (`≤ 768px` / `≤ 480px`).

### 09:42 PM — Updated Treatments "Load More" to Load All at Once with Responsive "See Less" Toggle
- **Files:** `src/components/Treatments.jsx`, `src/components/Treatments.module.css`
- Changed **Load More Treatments** to expand all remaining treatments in a single click (instead of row-by-row) while keeping responsive initial counts (desktop: `12`, tablet: `4`, mobile: `3`).
- Added a **See Less** collapse button with smooth scroll-back and responsive sizing across desktop, tablet (`≤ 1200px`), and mobile (`≤ 768px` / `≤ 480px`).

### 09:16 PM — Reduced Hero Mosaic Tile Hover/Tap Zoom Scale
- **File:** `src/app/(frontend)/globals.css`
- Reduced `.hero-mosaic-tile-*.is-active` zoom scale and translate offsets across desktop (`1.24` → `1.14`), tablet (`1.16` → `1.10`), and mobile (`1.12` → `1.07`) for a subtler, cleaner zoom effect.

### 09:14 PM — Removed Patchy Background from Atidi Logo (`AthidiLogo.webp` / `AthidiLogo.png`)
- **Files:** `public/AthidiLogo.webp`, `public/AthidiLogo.png`
- Converted the off-white/lavender opaque background of `AthidiLogo.webp` and `AthidiLogo.png` into a clean transparent background with smooth anti-aliased edges so the logo blends seamlessly into any background without looking patchy.

### 09:08 PM — Removed `GLOBAL` Background Watermark from Locations Section
- **File:** `src/components/Locations.jsx`
- Removed the large `GLOBAL` background watermark text (`styles.bgText`) from the Locations section.

### 09:05 PM — Re-enabled Cost Guide, Dental Tourism, and About Atidi Sections
- **File:** `src/components/HomePageClient.jsx`
- Unhid `<CostGuide />`, `<WhyAtidiClinics />` (Dental Tourism), and `<AboutAtidi />` on the home page so all three sections are visible again.

### 01:55 PM — Temporarily Hid Cost Guide, Dental Tourism, and About Atidi Sections
- **File:** `src/components/HomePageClient.jsx`
- Temporarily commented out `<CostGuide />`, `<WhyAtidiClinics />` (Dental Tourism), and `<AboutAtidi />` on the home page while keeping all components and Payload CMS blocks intact for easy re-enabling later.

### 10:21 AM — Switched Consultation Form Email Delivery to Brevo HTTP API
- **Files:** `src/app/api/consultation/route.ts`, `.env.example`
- Updated `POST /api/consultation` to send email notifications via **Brevo Transactional HTTP API** (`https://api.brevo.com/v3/smtp/email`) using `BREVO_API_KEY`, `BREVO_SENDER_EMAIL` (or `BREVO_SUPPORT_EMAIL`), `BREVO_SENDER_NAME`, and `CONSULTATION_TO_EMAIL` (`contact@atidinricare.com`), with `replyTo` set to the submitted email.
- Kept SMTP as an optional fallback only when `BREVO_API_KEY` is not set.

## 2026-12-21

### 02:50 PM — Added Validated Email Field to Consultation Form & Inquiries Table
- **Files:** `src/components/ConsultationFormClient.jsx`, `src/app/api/consultation/route.ts`, `src/collections/ConsultationRequests.ts`, `src/collections/Pages.ts`, `src/migrations/20261221_consultation_requests.ts`, `src/migrations/20261221_consultation_form_block.ts`, `entrypoint.sh`
- Added required **Email** field with client-side & server-side email format validation (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) to `/consultation` (with CMS-editable label and placeholder).
- Added `email` column to **Admin → Inquiries → Consultation Requests** and PostgreSQL (`consultation_requests`), included the patient's email in notification emails, and set `replyTo` to the patient's email.

### 02:43 PM — Removed Logo Box from Consultation Form Panel
- **File:** `src/components/ConsultationFormClient.jsx`
- Removed the Atidi logo box above the eyebrow in the `/consultation` left brand panel.

### 02:29 PM — Removed `requestType` Field from Consultation Requests (Admin & PostgreSQL)
- **Files:** `src/collections/ConsultationRequests.ts`, `src/app/api/consultation/route.ts`, `src/migrations/20261221_consultation_requests.ts`, `entrypoint.sh`
- Removed `requestType` from the Payload CMS **Consultation Requests** collection and replaced it with `issue` in the Admin table columns (`name`, `location`, `phone`, `issue`, `status`, `createdAt`).
- Dropped the `request_type` column and `enum_consultation_requests_request_type` enum from local PostgreSQL, migration, and `entrypoint.sh`.

### 02:26 PM — Removed WhatsApp Button from Consultation Form Success Screen
- **File:** `src/components/ConsultationFormClient.jsx`
- Removed the **Send via WhatsApp for Faster Reply** button from the post-submission confirmation card, keeping only **Submit Another Request**.

### 01:26 PM — Connected Consultation Form to PostgreSQL Table & SMTP Email
- **Files:** `src/collections/ConsultationRequests.ts`, `src/payload.config.ts`, `src/app/api/consultation/route.ts`, `src/migrations/20261221_consultation_requests.ts`, `src/migrations/index.ts`, `entrypoint.sh`, `.env.example`, `package.json`
- Added **Consultation Requests** (`consultation-requests`) Payload CMS collection so every `/consultation` form submission is stored in PostgreSQL and viewable in a table under **Admin → Inquiries → Consultation Requests** (with Name, Location, Phone, Issue, Request Type, Status, and Internal Notes).
- Connected `POST /api/consultation` to `nodemailer` SMTP email delivery (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `CONSULTATION_TO_EMAIL`) sending formatted HTML + text notifications on every submission.
- Registered `20261221_consultation_requests` migration and added idempotent table creation in `entrypoint.sh` for automatic dev/prod setup.

### 11:26 AM — Editable Form Field Labels & Placeholders in Consultation CMS Block
- **Files:** `src/collections/Pages.ts`, `src/components/ConsultationFormClient.jsx`, `src/migrations/20261221_consultation_form_block.ts`, `entrypoint.sh`
- Removed the separate Free Estimate eyebrow, heading, and submit label fields from `consultationFormBlock`.
- Added CMS-editable labels and placeholders for all 4 form fields (`Name`, `Location`, `Phone Number`, and `What is the issue?`) connected end-to-end to Payload CMS, local Postgres, migration, and Docker `entrypoint.sh`.

### 11:06 AM — Made Consultation Page Editable in Payload CMS (`consultationFormBlock`)
- **Files:** `src/collections/Pages.ts`, `src/app/(frontend)/consultation/page.tsx`, `src/components/ConsultationFormClient.jsx`, `src/migrations/20261221_consultation_form_block.ts`, `src/migrations/index.ts`, `entrypoint.sh`
- Added `consultationFormBlock` to `Pages.ts` so admins can edit the logo, eyebrows, headings (Consultation & Free Estimate), subtitle, bullet highlights, phone/WhatsApp numbers, submit labels, and privacy note from **Admin → Pages → Book Free Consultation** (`slug: consultation`).
- Registered `20261221_consultation_form_block` (and `20261219_why_clinics_images`) in `src/migrations/index.ts` and added idempotent `CREATE TABLE IF NOT EXISTS` statements to `entrypoint.sh` so both dev and prod auto-create the tables on startup.

### 11:02 AM — Removed Dark Top Background Band on Consultation Page
- **Files:** `src/components/ConsultationFormClient.jsx`, `src/components/ConsultationForm.module.css`
- Removed `.bgAccent` and `.bgGlow` from `/consultation` so the page uses the normal warm cream background (`#faf8f5`), and updated `.backLink` to dark slate with terracotta hover.

### 10:07 AM — Removed Mode Switch Pill from Consultation Form
- **File:** `src/components/ConsultationFormClient.jsx`
- Removed the `Book Free Consultation / Get Free Estimate` pill toggle at the top of the `/consultation` form (heading and submit label still adapt automatically from the URL `?type=` parameter).

### 09:59 AM — Automatic Custom Table Creation in Docker `entrypoint.sh`
- **File:** `entrypoint.sh`
- Added `ensure_custom_tables()` using `psql "$DATABASE_URI"` with `IF NOT EXISTS` checks so Docker deployments on both dev and prod automatically create `pages_blocks_hero_mosaic_tiles`, `pages_blocks_about_atidi_block_images`, `pages_blocks_why_clinics_block_images`, and their `_pages_v_*` version tables before Next.js starts.

### 09:49 AM — Added Consultation & Free Estimate Contact Form Page (`/consultation`)
- **Files:** `src/app/(frontend)/consultation/page.tsx`, `src/components/ConsultationFormClient.jsx`, `src/components/ConsultationForm.module.css`, `src/app/api/consultation/route.ts`, `src/components/CostGuide.jsx`, `src/components/HomePageClient.jsx`, `src/components/BlogPostClient.jsx`
- Created a dedicated Atidi-themed consultation & free estimate contact form page at `/consultation` featuring the Atidi NRI Care logo, mode toggle (`Book Free Consultation` / `Get Free Estimate`), and required fields: **Name**, **Location**, **Phone Number**, and **What is the issue?**.
- Added `/api/consultation` POST handler, client-side validation, success confirmation screen, and an optional pre-filled WhatsApp quick-send action.
- Wired **Book Free Consultation** (Hero & Blog CTAs) to `/consultation?type=consultation` and **Get My Free Treatment Estimate** (Cost Guide CTA) to `/consultation?type=estimate`.

## 2026-12-19

### 04:22 PM — Simplified Standalone 404 Page Not Found
- **Files:** `src/app/(frontend)/not-found.tsx`, `src/app/(frontend)/not-found.module.css`
- Simplified the standalone full-screen 404 page to a clean, minimal static white screen showing only `404`, **Page Not Found**, and the message (removed glow/card effects and removed the **Back to Home** button).

### 04:18 PM — Designed Standalone Full-Screen 404 Page Not Found
- **Files:** `src/app/(frontend)/not-found.tsx`, `src/app/(frontend)/not-found.module.css`
- Replaced the unstyled Tailwind-based 404 fallback with a clean, standalone full-screen **404 Page Not Found** view (`position: fixed; inset: 0; z-index: 9999;`) that hides the navbar, footer, logo, and floating buttons completely.
- Styled responsively for desktop, tablet, and mobile with a dark editorial card, sculptural `404` display number, message, and **Back to Home** button.

### 03:34 PM — Removed Scrollable Track on About Atidi & Dental Tourism Galleries
- **Files:** `src/components/AboutAtidi.jsx`, `src/components/AboutAtidi.module.css`, `src/components/WhyAtidiClinics.module.css`
- Replaced the horizontal scrollable gallery in `AboutAtidi` with a clean, non-scrollable responsive grid (1, 2, 3 bento, or 4 columns on desktop; 2 columns on tablet; 1 column on mobile).
- Updated `WhyAtidiClinics` thumbnail filmstrip on tablet/mobile to a clean 4-column wrapping grid with no horizontal scroll.

### 03:30 PM — Scrollable Gallery for About Atidi + Unique Spotlight Showcase for Dental Tourism
- **Files:** `src/components/AboutAtidi.jsx`, `src/components/AboutAtidi.module.css`, `src/components/WhyAtidiClinics.jsx`, `src/components/WhyAtidiClinics.module.css`, `src/collections/Pages.ts`, `src/migrations/20261219_why_clinics_images.ts`, `src/migrations/index.ts`
- Converted the **About / Why Atidi** CMS gallery into a smooth horizontal scrollable carousel (`scroll-snap`, touch-swipeable, left/right arrow buttons, up to 10 images) tuned for desktop, tablet, and mobile.
- Added **Dental Tourism Showcase Images** (`images`, up to 8 images with Media upload, alt text, optional tag badge, and caption) to `whyClinicsBlock` in `Pages.ts`, along with the `20261219_why_clinics_images` Payload `prodMigration`.
- Built a unique **Interactive Spotlight + Thumbnail Filmstrip** gallery in `WhyAtidiClinics` (side-by-side spotlight + vertical filmstrip on desktop; full-width spotlight + horizontal swipeable filmstrip on tablet and mobile).

### 02:35 PM — Added Editable CMS Image Gallery to About / Why Atidi Section
- **Files:** `src/collections/Pages.ts`, `src/components/AboutAtidi.jsx`, `src/components/AboutAtidi.module.css`, `src/migrations/20261219_about_atidi_images.ts`, `src/migrations/index.ts`
- Added `images` array field (1–4 images with Media upload, alt text, and optional caption) to `aboutAtidiBlock` in `Pages.ts`.
- Designed an adaptive, editorial dark-theme responsive image gallery in `AboutAtidi` supporting 1, 2, 3 (featured bento), or 4 images cleanly across desktop, tablet (`≤ 1024px`), and mobile (`≤ 768px`) with subtle hover zoom and gradient captions.
- Added and registered the `20261219_about_atidi_images` Payload `prodMigration` for `pages_blocks_about_atidi_block_images` and `_pages_v_blocks_about_atidi_block_images` (and applied locally).

### 10:11 AM — Simplified Dental Tourism Section with "Read More / Read Less" After 2 Cards
- **Files:** `src/components/WhyAtidiClinics.jsx`, `src/components/WhyAtidiClinics.module.css`
- Simplified the Dental Tourism (`WhyAtidiClinics`) section to display only the first `2` highlight cards initially, hiding the remaining highlight cards and vetting/emergency details behind a smooth **Read More / Read Less** toggle button alongside the primary CTA.
- Tuned responsive spacing, card padding, and full-width mobile buttons for desktop, tablet (`≤ 1024px`), and mobile (`≤ 768px`).

## 2026-12-18

### 05:30 PM — Added "Explore More Locations" After 3 Cards for India & USA
- **Files:** `src/components/Locations.jsx`, `src/components/Locations.module.css`
- Updated both **India** and **USA** location tabs to show `3` location cards initially (`INITIAL_COUNT = 3`) with an **Explore More Locations** button loading `3` more per click and a **Show Less** button to collapse back.
- Adjusted desktop `.grid` to `repeat(3, 1fr)` so 3 cards form a clean full row on desktop while staying responsive on tablet (`2` cols) and mobile (`1` col), with wrapping button layout in `.loadMoreWrapper`.

### 04:30 PM — Added 20-Word Truncation & "View More / View Less" to Cost Guide Notes
- **Files:** `src/components/CostGuide.jsx`, `src/components/CostGuide.module.css`
- Truncated each Cost Guide note card paragraph after `20` words with an independent **View More / View Less** pill button, styled responsively for desktop, tablet, and mobile views.

### 03:39 PM — Cost Guide Table "See More" (+4) & "Hide" Toggle
- **Files:** `src/components/CostGuide.jsx`, `src/components/CostGuide.module.css`
- Updated the Cost Guide pricing table to show `2` treatment price rows initially across desktop, tablet, and mobile.
- Added a **See More** button that loads `4` additional rows per click and a **Hide** button that collapses the table back to `2` rows, styled responsively for desktop, tablet, and mobile views.

### 03:23 PM — Made Cost Guide Table Fit Mobile & Tablet Without Horizontal Scroll
- **File:** `src/components/CostGuide.module.css`
- Removed the `min-width: 640px` horizontal scroll constraint on tablet (`≤ 1024px`) and mobile (`≤ 768px` / `≤ 480px`) by switching to `min-width: 0; table-layout: fixed; overflow-x: hidden;` with clean word wrapping and compact responsive font sizes/padding.

### 12:55 PM — Desktop Treatments "Load More" After 3 Rows
- **File:** `src/components/Treatments.jsx`
- Updated desktop (`> 1200px`, 4 columns) initial visible treatments from `16` (4 rows) to `12` (**3 rows**), loading `4` more per click.

### 11:27 AM — Responsive Treatments "Load More" Counts (Desktop, Tablet & Mobile)
- **File:** `src/components/Treatments.jsx`
- Adjusted initial visible treatments and load-more step by viewport:
  - **Desktop (`> 1200px`, 4 columns):** 16 initially (4 rows), loads 4 more per click.
  - **Tablet (`769px – 1200px`, 2 columns):** 4 initially (2 rows), loads 4 more per click.
  - **Mobile (`≤ 768px`, 1 column):** 3 initially (3 rows), loads 3 more per click.
- Updated Framer Motion card entrance/stagger thresholds to use the responsive `config.initial` value.

### 10:55 AM — Fixed `localPath.trim is not a function` for Uploaded Hero Mosaic Media
- **File:** `src/components/HeroMosaic.jsx`
- Updated `resolveMediaSrc` to pass `mediaField.url` (string) instead of the raw Media object to `getStaticAssetUrl` / `getImageUrl`.

### 10:52 AM — Wired `mosaicTiles` from `HomePage` Server Component
- **File:** `src/app/(frontend)/page.tsx`
- Passed `heroBlock.mosaicTiles` through `heroContent` so uploaded/edited Hero Mosaic Tiles from Payload CMS Admin render on the homepage.

## 2026-12-17

### 04:08 PM — Registered Payload Migration for Hero Mosaic Tiles (`prodMigrations`)
- **Files:** `src/migrations/20261217_hero_mosaic_tiles.ts`, `src/migrations/index.ts`
- Added and registered the idempotent Payload migration `20261217_hero_mosaic_tiles` so Jenkins/Docker deployments automatically create `pages_blocks_hero_mosaic_tiles` and `_pages_v_blocks_hero_mosaic_tiles` on startup via `prodMigrations`.

### 03:36 PM — Documented Database Schema Changes
- **File:** `schema update.md`
- Created `schema update.md` documenting the new `pages_blocks_hero_mosaic_tiles` and `_pages_v_blocks_hero_mosaic_tiles` tables (columns, foreign keys, indexes, and idempotent SQL script) along with the local `admin_totp` schema initialization.

### 03:33 PM — Smooth Staggered Loading & Zero-Stutter Hover Playback for Hero Mosaic
- **Files:** `src/components/HeroMosaic.jsx`, `src/app/(frontend)/globals.css`
- Deferred mounting of each `<video>` in a staggered wave (`350ms` apart) while showing the crisp tile image immediately, fading each video in smoothly (`opacity: 0 → 1`) once `onPlaying` fires so there are no frozen frames on load.
- Automatically pauses the other 7 background tiles while a tile is hovered/tapped so the zoomed-in video gets full GPU decoding bandwidth and plays smoothly without stuttering.

### 03:29 PM — Replaced Close-Up Teeth Video in Hero Mosaic
- **File:** `src/components/HeroMosaic.jsx`
- Removed `/videos/3761533-uhd_3840_2160_25fps.mp4` from `tile-2`, `tile-4`, and `tile-7` and replaced it with the other project videos (`/videos/5356608-uhd_2160_3840_25fps.mp4` and `/videos/5356056-uhd_2160_3840_25fps.mp4`).

### 03:25 PM — Made Hero Mosaic Tiles Editable in Payload CMS Admin
- **Files:** `src/collections/Pages.ts`, `src/components/HomePageClient.jsx`, `src/components/HeroMosaic.jsx`
- Added a `mosaicTiles` array field (up to 8 tiles) to the Hero block in `Pages.ts` so admins can add, edit, reorder, or delete hero mosaic images and videos directly from **Admin → Pages → Home → Hero Block → Hero Mosaic Tiles**.
- Created the PostgreSQL tables `pages_blocks_hero_mosaic_tiles` and `_pages_v_blocks_hero_mosaic_tiles`.
- Updated `HeroMosaic.jsx` and `HomePageClient.jsx` to render CMS-configured tiles (supporting both Media uploads and static paths, video or image-only), falling back to the built-in default tiles when empty.

### 03:13 PM — Center-Focused Zoom-In on Hero Mosaic Videos
- **File:** `src/app/(frontend)/globals.css`
- Changed active mosaic tile zoom to pull smoothly toward the center of the mosaic (`translate(...) scale(...)` with `transform-origin: center center`) across desktop, tablet (`≤ 1024px`), and mobile (`≤ 768px`) so the zoomed video stays fully visible without edge clipping.
- Centered video framing (`object-position: center center`) and removed redundant inner video scaling so the subject stays clearly visible while zoomed in.

### 03:12 PM — Optimized Hero Mosaic Video Playback & Loading
- **File:** `src/components/HeroMosaic.jsx`
- Added `IntersectionObserver` + `visibilitychange` handling so mosaic videos automatically pause when scrolled out of view or when the browser tab is hidden.
- Switched to `preload="metadata"`, staggered start (`250ms` per tile), added `disablePictureInPicture` / `disableRemotePlayback`, and removed the redundant overlapping `<img>` behind each `<video>` (relying on `poster`) to reduce GPU/network load.

### 12:09 PM — Fixed All Hero Mosaic Videos Autoplaying Reliably
- **File:** `src/components/HeroMosaic.jsx`
- Explicitly set `video.defaultMuted = true` and `video.muted = true` before calling `play()`, staggered initial playback (`120ms` per tile) to avoid browser connection stalls, and added `onLoadedData` / `onCanPlay` playback triggers so all 8 tiles play continuously.

### 12:07 PM — Autoplay All Hero Mosaic Videos + Stronger Hover/Tap Zoom
- **Files:** `src/components/HeroMosaic.jsx`, `src/app/(frontend)/globals.css`
- Set all hero mosaic tiles to autoplay continuously (`autoPlay muted loop playsInline`) with `poster` fallback images even without hovering.
- Increased the active zoom-in on hover (desktop) and tap (tablet/mobile) to `scale(1.22)` on desktop, `scale(1.15)` on tablet (`≤ 1024px`), and `scale(1.12)` on mobile (`≤ 768px`), with an inner `scale(1.06)` video zoom for extra depth.

### 11:59 AM — Hero Mosaic Zoom-In Video Playback (Desktop, Tablet & Mobile)
- **Files:** `src/components/HeroMosaic.jsx`, `src/app/(frontend)/globals.css`
- Updated `HeroMosaic` so hovering (desktop) or tapping (mobile/tablet) a tile zooms the tile forward (`scale(1.14)` desktop, `scale(1.1)` tablet, `scale(1.08)` mobile) above neighboring tiles while playing its video, with edge-aware `transform-origin` so tiles zoom inward cleanly without clipping.
- Subtly dims non-active tiles while a tile is zoomed in and playing, and ensures only one video plays at a time on touch devices.
- Tuned `.hero-right` and `.hero-mosaic-grid` spacing/height for tablet (`≤ 1024px`) and mobile (`≤ 768px`).

### 11:45 AM — Modern Animated Hero Stats
- **Files:** `src/components/HomePageClient.jsx`, `src/app/(frontend)/globals.css`
- Added staggered Framer Motion slide-in entrance animations and smooth hover slide (`whileHover={{ x: 6 }}`) to each `.hero-stat` item.
- Upgraded `.hero-stat` styling with frosted glass gradient surfaces (`backdrop-filter: blur(8px)`, `border-radius: 12px`), a hover light-shimmer sweep (`::after`), terracotta accent highlight on hover, and cleaner modern typography (removed all-caps uppercase styling on `.hero-stat-label`).

### 11:43 AM — Increased Hero Stat Label Font Size
- **File:** `src/app/(frontend)/globals.css`
- Increased `.hero-stat-label` font size from `0.8rem` to `1rem` on desktop/tablet (and `0.72rem` to `0.9rem` on mobile) with `letter-spacing: 0.4px` for clearer readability.

### 11:19 AM — Tightened Hero Stats Value-to-Label Alignment
- **File:** `src/app/(frontend)/globals.css`
- Replaced `justify-content: space-between` on `.hero-stat` with `justify-content: flex-start; gap: 1.25rem;` and a fixed `min-width` on `.hero-stat-value` (`4.8rem` desktop/tablet, `4rem` mobile) so values sit close to their labels and all labels line up along the same vertical axis.

### 11:18 AM — Hero Stats Column-Wise Design (Desktop, Tablet & Mobile)
- **File:** `src/app/(frontend)/globals.css`
- Changed `.hero-stats` from a horizontal row to a vertical column-wise stack across desktop, tablet (`≤ 1024px`), and mobile (`≤ 768px`).
- Styled each `.hero-stat` item as a clean card row with a subtle background, sage-light left accent border, bold metric value on the left, and aligned uppercase label on the right, with compact padding/typography on mobile.

### 11:12 AM — Responsive Navbar (Desktop, Tablet & Mobile)
- **File:** `src/app/(frontend)/globals.css`
- Made desktop nav spacing fluid (`gap: clamp(1.25rem, 2.5vw, 2.75rem)`) with `white-space: nowrap` and `flex-shrink: 0` on the logo and CTA so links never wrap or collide.
- Added tablet (`769px – 1024px`) navbar layout: switches to the menu drawer while keeping a compact CTA button aligned next to the menu icon.
- Refined mobile (`≤ 768px`) navbar: scaled logo to `44px`, full-width drawer links, and scrollable drawer height.

### 11:10 AM — Hero Content Justified & Responsive Alignment
- **File:** `src/app/(frontend)/globals.css`
- Applied justified text alignment (`text-align: justify; text-justify: inter-word; hyphens: auto;`) to `.hero-description` across desktop, tablet (`≤ 1024px`), and mobile (`≤ 768px`).
- Aligned `.hero-description`, `.hero-search`, `.hero-buttons`, and `.hero-stats` to a consistent `540px` width on desktop and full width on tablet/mobile, with a clean 3-column stats grid on mobile.

### 11:06 AM — Removed Watermarks & Hero Scroll Indicator
- **Files:** `src/components/JourneyCTA.jsx`, `src/components/Testimonials.jsx`, `src/components/HomePageClient.jsx`
- Removed the `APP` background watermark (`bgText`) from the Mobile App CTA section (`JourneyCTA.jsx`).
- Removed the `Stories` background watermark (`bgText`) from the Testimonials section (`Testimonials.jsx`).
- Removed the `Scroll` label and vertical line (`.hero-scroll` / `.hero-scroll-line`) from the hero background image (`HomePageClient.jsx`).

### 10:05 AM — Hero Background Mosaic — Zigzag Layout
- **File:** `src/app/(frontend)/globals.css`
- Replaced the uniform 3×3 equal grid (`.hero-mosaic-grid`) with an asymmetric **12-column × 6-row** staggered zigzag mosaic around the centered Atidi logo.
- Updated tile spans (`.hero-mosaic-tile-1` through `.hero-mosaic-tile-8`) and `.hero-mosaic-logo` so vertical joints shift across rows (`5 / 3 / 4` → `4 / 4 / 4` → `3 / 5 / 4`) and horizontal breaks on the right column are offset from the left and middle rows.
- Updated tile and logo `border-radius` from `6px` to `8px`.
