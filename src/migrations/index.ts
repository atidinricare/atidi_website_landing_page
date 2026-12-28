import * as clientContentSchema from './20261202_060000_client_content_schema';
import * as nativeAdminTotp from './20261201_120000_native_admin_totp';
import * as migration_20260227_textarea_to_richtext from './20260227_textarea_to_richtext';
import * as migration_20260402_set_status_published from './20260402_set_status_published';
import * as migration_20260423_opens_in_new_tab from './20260423_opens_in_new_tab';
import * as migration_20260827_aws_regions_full_list from './20260827_aws_regions_full_list';
import * as migration_20260924_block_appearance_options from './20260924_block_appearance_options';
import * as migration_20261027_seo_keywords_and_schema from './20261027_seo_keywords_and_schema';
import * as migration_20261127_071430_sizes_to_variants from './20261127_071430_sizes_to_variants';
import * as migration_20261127_payload_4_schema_delta from './20261127_payload_4_schema_delta';
import * as migration_20261207_seo_og_fields from './20261207_seo_og_fields';
import * as migration_20261207_navigation_logo from './20261207_navigation_logo';
import * as migration_20261208_hero_search_placeholder from './20261208_hero_search_placeholder';
import * as migration_20261208_hero_image_alt from './20261208_hero_image_alt';
import * as migration_20261209_cost_guide_block from './20261209_cost_guide_block';
import * as migration_20261210_locations_block_fields from './20261210_locations_block_fields';
import * as migration_20261210_why_clinics_block from './20261210_why_clinics_block';
import * as migration_20261210_about_atidi_block from './20261210_about_atidi_block';
import * as migration_20261210_hero_floating_cta from './20261210_hero_floating_cta';
import * as migration_20261217_hero_mosaic_tiles from './20261217_hero_mosaic_tiles';
import * as migration_20261219_about_atidi_images from './20261219_about_atidi_images';
import * as migration_20261219_why_clinics_images from './20261219_why_clinics_images';
import * as migration_20261221_consultation_form_block from './20261221_consultation_form_block';
import * as migration_20261221_consultation_requests from './20261221_consultation_requests';
import * as migration_20261223_consultation_success_fields from './20261223_consultation_success_fields';
import * as migration_20261228_treatment_landing_fields from './20261228_treatment_landing_fields';

export const migrations = [
  {
    up: migration_20260227_textarea_to_richtext.up,
    down: migration_20260227_textarea_to_richtext.down,
    name: '20260227_textarea_to_richtext',
  },
  {
    up: migration_20260402_set_status_published.up,
    down: migration_20260402_set_status_published.down,
    name: '20260402_set_status_published',
  },
  {
    up: migration_20260423_opens_in_new_tab.up,
    down: migration_20260423_opens_in_new_tab.down,
    name: '20260423_opens_in_new_tab',
  },
  {
    up: migration_20260827_aws_regions_full_list.up,
    down: migration_20260827_aws_regions_full_list.down,
    name: '20260827_aws_regions_full_list',
  },
  {
    up: migration_20260924_block_appearance_options.up,
    down: migration_20260924_block_appearance_options.down,
    name: '20260924_block_appearance_options',
  },
  {
    up: migration_20261027_seo_keywords_and_schema.up,
    down: migration_20261027_seo_keywords_and_schema.down,
    name: '20261027_seo_keywords_and_schema',
  },
  {
    up: migration_20261127_071430_sizes_to_variants.up,
    down: migration_20261127_071430_sizes_to_variants.down,
    name: '20261127_071430_sizes_to_variants'
  },
  {
    up: migration_20261127_payload_4_schema_delta.up,
    down: migration_20261127_payload_4_schema_delta.down,
    name: '20261127_payload_4_schema_delta'
  },
  { name: '20261201_120000_native_admin_totp', up: nativeAdminTotp.up, down: nativeAdminTotp.down },
  { name: '20261202_060000_client_content_schema', up: clientContentSchema.up, down: clientContentSchema.down },
  { name: '20261207_seo_og_fields', up: migration_20261207_seo_og_fields.up, down: migration_20261207_seo_og_fields.down },
  { name: '20261207_navigation_logo', up: migration_20261207_navigation_logo.up, down: migration_20261207_navigation_logo.down },
  { name: '20261208_hero_search_placeholder', up: migration_20261208_hero_search_placeholder.up, down: migration_20261208_hero_search_placeholder.down },
  { name: '20261208_hero_image_alt', up: migration_20261208_hero_image_alt.up, down: migration_20261208_hero_image_alt.down },
  { name: '20261209_cost_guide_block', up: migration_20261209_cost_guide_block.up, down: migration_20261209_cost_guide_block.down },
  { name: '20261210_locations_block_fields', up: migration_20261210_locations_block_fields.up, down: migration_20261210_locations_block_fields.down },
  { name: '20261210_why_clinics_block', up: migration_20261210_why_clinics_block.up, down: migration_20261210_why_clinics_block.down },
  { name: '20261210_about_atidi_block', up: migration_20261210_about_atidi_block.up, down: migration_20261210_about_atidi_block.down },
  { name: '20261210_hero_floating_cta', up: migration_20261210_hero_floating_cta.up, down: migration_20261210_hero_floating_cta.down },
  { name: '20261217_hero_mosaic_tiles', up: migration_20261217_hero_mosaic_tiles.up, down: migration_20261217_hero_mosaic_tiles.down },
  { name: '20261219_about_atidi_images', up: migration_20261219_about_atidi_images.up, down: migration_20261219_about_atidi_images.down },
  { name: '20261219_why_clinics_images', up: migration_20261219_why_clinics_images.up, down: migration_20261219_why_clinics_images.down },
  { name: '20261221_consultation_form_block', up: migration_20261221_consultation_form_block.up, down: migration_20261221_consultation_form_block.down },
  { name: '20261221_consultation_requests', up: migration_20261221_consultation_requests.up, down: migration_20261221_consultation_requests.down },
  { name: '20261223_consultation_success_fields', up: migration_20261223_consultation_success_fields.up, down: migration_20261223_consultation_success_fields.down },
  { name: '20261228_treatment_landing_fields', up: migration_20261228_treatment_landing_fields.up, down: migration_20261228_treatment_landing_fields.down },
];
