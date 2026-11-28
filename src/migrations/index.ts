import * as migration_20260918_151143_initial from './20260918_151143_initial'
import * as migration_20260929_081753_media_storage_prefix from './20260929_081753_media_storage_prefix'
import * as migration_20260929_091300_realisations_and_tattoo_blocks from './20260929_091300_realisations_and_tattoo_blocks'
import * as migration_20260929_102924_realisations_before_photo from './20260929_102924_realisations_before_photo'
import * as migration_20260929_104524_studio_details from './20260929_104524_studio_details'
import * as migration_20260929_180232_faq_categories from './20260929_180232_faq_categories'
import * as migration_20260929_180300_faq_content from './20260929_180300_faq_content'
import * as migration_20260929_190000_pompey_wording from './20260929_190000_pompey_wording'
import * as migration_20261004_134124_faq_category_buttons from './20261004_134124_faq_category_buttons'
import * as migration_20261004_140155_faq_highlights from './20261004_140155_faq_highlights'
import * as migration_20261004_141000_faq_final_content from './20261004_141000_faq_final_content'
import * as migration_20261009_111000_a_propos_content from './20261009_111000_a_propos_content'
import * as migration_20261009_111606_testimonials_block from './20261009_111606_testimonials_block'
import * as migration_20261009_113328_key_facts_block from './20261009_113328_key_facts_block'
import * as migration_20261009_113400_a_propos_layout from './20261009_113400_a_propos_layout'
import * as migration_20261009_121252_hero_dot_pattern from './20261009_121252_hero_dot_pattern'
import * as migration_20261009_121347_service_buttons from './20261009_121347_service_buttons'
import * as migration_20261009_130000_dot_pattern_everywhere from './20261009_130000_dot_pattern_everywhere'
import * as migration_20261009_130834_nested_pages from './20261009_130834_nested_pages'
import * as migration_20261009_130900_service_pages_content from './20261009_130900_service_pages_content'
import * as migration_20261009_135406_faq_retouche_interval from './20261009_135406_faq_retouche_interval'
import * as migration_20261009_140018_blocks_schema_snapshot from './20261009_140018_blocks_schema_snapshot'
import * as migration_20261009_140500_home_content from './20261009_140500_home_content'
import * as migration_20261009_143400_studio_phone from './20261009_143400_studio_phone'
import * as migration_20261009_143500_home_service_buttons from './20261009_143500_home_service_buttons'
import * as migration_20261017_120000_contact_form_email from './20261017_120000_contact_form_email'
import * as migration_20261017_133000_a_propos_wording from './20261017_133000_a_propos_wording'
import * as migration_20261019_184720_home_google_reviews from './20261019_184720_home_google_reviews'
import * as migration_20261019_193802_review_photos from './20261019_193802_review_photos'
import * as migration_20261107_171752_content_column_image_and_cta_photo from './20261107_171752_content_column_image_and_cta_photo'
import * as migration_20261107_174500_a_propos_photos from './20261107_174500_a_propos_photos'
import * as migration_20261109_090000_contact_photos from './20261109_090000_contact_photos'
import * as migration_20261109_110000_realisations_photos from './20261109_110000_realisations_photos'
import * as migration_20261113_145332_realisation_views from './20261113_145332_realisation_views'
import * as migration_20261121_120000_media_webp_sizes from './20261121_120000_media_webp_sizes'
import * as migration_20261121_140000_merge_realisation_client from './20261121_140000_merge_realisation_client'
import * as migration_20261121_164445_faq_key_facts from './20261121_164445_faq_key_facts'
import * as migration_20261127_122718_cta_style from './20261127_122718_cta_style'
import * as migration_20261127_164759_effect_drawings from './20261127_164759_effect_drawings'
import * as migration_20261127_170650_mockup_sections from './20261127_170650_mockup_sections'
import * as migration_20261127_173408_services_layout from './20261127_173408_services_layout'
import * as migration_20261127_173500_home_rework from './20261127_173500_home_rework'
import * as migration_20261127_193204_home_hairline_photo from './20261127_193204_home_hairline_photo'
import * as migration_20261128_175437_prestations_rework from './20261128_175437_prestations_rework'

export const migrations = [
  {
    up: migration_20260918_151143_initial.up,
    down: migration_20260918_151143_initial.down,
    name: '20260918_151143_initial',
  },
  {
    up: migration_20260929_081753_media_storage_prefix.up,
    down: migration_20260929_081753_media_storage_prefix.down,
    name: '20260929_081753_media_storage_prefix',
  },
  {
    up: migration_20260929_091300_realisations_and_tattoo_blocks.up,
    down: migration_20260929_091300_realisations_and_tattoo_blocks.down,
    name: '20260929_091300_realisations_and_tattoo_blocks',
  },
  {
    up: migration_20260929_102924_realisations_before_photo.up,
    down: migration_20260929_102924_realisations_before_photo.down,
    name: '20260929_102924_realisations_before_photo',
  },
  {
    up: migration_20260929_104524_studio_details.up,
    down: migration_20260929_104524_studio_details.down,
    name: '20260929_104524_studio_details',
  },
  {
    up: migration_20260929_180232_faq_categories.up,
    down: migration_20260929_180232_faq_categories.down,
    name: '20260929_180232_faq_categories',
  },
  {
    up: migration_20260929_180300_faq_content.up,
    down: migration_20260929_180300_faq_content.down,
    name: '20260929_180300_faq_content',
  },
  {
    up: migration_20260929_190000_pompey_wording.up,
    down: migration_20260929_190000_pompey_wording.down,
    name: '20260929_190000_pompey_wording',
  },
  {
    up: migration_20261004_134124_faq_category_buttons.up,
    down: migration_20261004_134124_faq_category_buttons.down,
    name: '20261004_134124_faq_category_buttons',
  },
  {
    up: migration_20261004_140155_faq_highlights.up,
    down: migration_20261004_140155_faq_highlights.down,
    name: '20261004_140155_faq_highlights',
  },
  {
    up: migration_20261004_141000_faq_final_content.up,
    down: migration_20261004_141000_faq_final_content.down,
    name: '20261004_141000_faq_final_content',
  },
  {
    up: migration_20261009_111000_a_propos_content.up,
    down: migration_20261009_111000_a_propos_content.down,
    name: '20261009_111000_a_propos_content',
  },
  {
    up: migration_20261009_111606_testimonials_block.up,
    down: migration_20261009_111606_testimonials_block.down,
    name: '20261009_111606_testimonials_block',
  },
  {
    up: migration_20261009_113328_key_facts_block.up,
    down: migration_20261009_113328_key_facts_block.down,
    name: '20261009_113328_key_facts_block',
  },
  {
    up: migration_20261009_113400_a_propos_layout.up,
    down: migration_20261009_113400_a_propos_layout.down,
    name: '20261009_113400_a_propos_layout',
  },
  {
    up: migration_20261009_121252_hero_dot_pattern.up,
    down: migration_20261009_121252_hero_dot_pattern.down,
    name: '20261009_121252_hero_dot_pattern',
  },
  {
    up: migration_20261009_121347_service_buttons.up,
    down: migration_20261009_121347_service_buttons.down,
    name: '20261009_121347_service_buttons',
  },
  {
    up: migration_20261009_130000_dot_pattern_everywhere.up,
    down: migration_20261009_130000_dot_pattern_everywhere.down,
    name: '20261009_130000_dot_pattern_everywhere',
  },
  {
    up: migration_20261009_130834_nested_pages.up,
    down: migration_20261009_130834_nested_pages.down,
    name: '20261009_130834_nested_pages',
  },
  {
    up: migration_20261009_130900_service_pages_content.up,
    down: migration_20261009_130900_service_pages_content.down,
    name: '20261009_130900_service_pages_content',
  },
  {
    up: migration_20261009_135406_faq_retouche_interval.up,
    down: migration_20261009_135406_faq_retouche_interval.down,
    name: '20261009_135406_faq_retouche_interval',
  },
  {
    up: migration_20261009_140018_blocks_schema_snapshot.up,
    down: migration_20261009_140018_blocks_schema_snapshot.down,
    name: '20261009_140018_blocks_schema_snapshot',
  },
  {
    up: migration_20261009_140500_home_content.up,
    down: migration_20261009_140500_home_content.down,
    name: '20261009_140500_home_content',
  },
  {
    up: migration_20261009_143400_studio_phone.up,
    down: migration_20261009_143400_studio_phone.down,
    name: '20261009_143400_studio_phone',
  },
  {
    up: migration_20261009_143500_home_service_buttons.up,
    down: migration_20261009_143500_home_service_buttons.down,
    name: '20261009_143500_home_service_buttons',
  },
  {
    up: migration_20261017_120000_contact_form_email.up,
    down: migration_20261017_120000_contact_form_email.down,
    name: '20261017_120000_contact_form_email',
  },
  {
    up: migration_20261017_133000_a_propos_wording.up,
    down: migration_20261017_133000_a_propos_wording.down,
    name: '20261017_133000_a_propos_wording',
  },
  {
    up: migration_20261019_184720_home_google_reviews.up,
    down: migration_20261019_184720_home_google_reviews.down,
    name: '20261019_184720_home_google_reviews',
  },
  {
    up: migration_20261019_193802_review_photos.up,
    down: migration_20261019_193802_review_photos.down,
    name: '20261019_193802_review_photos',
  },
  {
    up: migration_20261107_171752_content_column_image_and_cta_photo.up,
    down: migration_20261107_171752_content_column_image_and_cta_photo.down,
    name: '20261107_171752_content_column_image_and_cta_photo',
  },
  {
    up: migration_20261107_174500_a_propos_photos.up,
    down: migration_20261107_174500_a_propos_photos.down,
    name: '20261107_174500_a_propos_photos',
  },
  {
    up: migration_20261109_090000_contact_photos.up,
    down: migration_20261109_090000_contact_photos.down,
    name: '20261109_090000_contact_photos',
  },
  {
    up: migration_20261109_110000_realisations_photos.up,
    down: migration_20261109_110000_realisations_photos.down,
    name: '20261109_110000_realisations_photos',
  },
  {
    up: migration_20261113_145332_realisation_views.up,
    down: migration_20261113_145332_realisation_views.down,
    name: '20261113_145332_realisation_views',
  },
  {
    up: migration_20261121_120000_media_webp_sizes.up,
    down: migration_20261121_120000_media_webp_sizes.down,
    name: '20261121_120000_media_webp_sizes',
  },
  {
    up: migration_20261121_140000_merge_realisation_client.up,
    down: migration_20261121_140000_merge_realisation_client.down,
    name: '20261121_140000_merge_realisation_client',
  },
  {
    up: migration_20261121_164445_faq_key_facts.up,
    down: migration_20261121_164445_faq_key_facts.down,
    name: '20261121_164445_faq_key_facts',
  },
  {
    up: migration_20261127_122718_cta_style.up,
    down: migration_20261127_122718_cta_style.down,
    name: '20261127_122718_cta_style',
  },
  {
    up: migration_20261127_164759_effect_drawings.up,
    down: migration_20261127_164759_effect_drawings.down,
    name: '20261127_164759_effect_drawings',
  },
  {
    up: migration_20261127_170650_mockup_sections.up,
    down: migration_20261127_170650_mockup_sections.down,
    name: '20261127_170650_mockup_sections',
  },
  {
    up: migration_20261127_173408_services_layout.up,
    down: migration_20261127_173408_services_layout.down,
    name: '20261127_173408_services_layout',
  },
  {
    up: migration_20261127_173500_home_rework.up,
    down: migration_20261127_173500_home_rework.down,
    name: '20261127_173500_home_rework',
  },
  {
    up: migration_20261127_193204_home_hairline_photo.up,
    down: migration_20261127_193204_home_hairline_photo.down,
    name: '20261127_193204_home_hairline_photo',
  },
  {
    up: migration_20261128_175437_prestations_rework.up,
    down: migration_20261128_175437_prestations_rework.down,
    name: '20261128_175437_prestations_rework',
  },
]
