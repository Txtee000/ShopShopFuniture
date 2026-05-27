insert into public.products (
  product_id,
  category_id,
  product_name,
  product_rating,
  product_slug,
  product_status,
  product_created_at,
  product_updated_at
) values
  (
    'c0000001-0000-4000-8000-000000000001',
    '44444444-4444-4444-8444-444444444441',
    'Luna Lounge Sofa',
    4.7,
    'luna-lounge-sofa',
    'active',
    '2026-05-17T09:00:00+07:00',
    '2026-05-17T09:00:00+07:00'
  ),
  (
    'c0000002-0000-4000-8000-000000000002',
    '44444444-4444-4444-8444-444444444441',
    'Marble Nest Coffee Table',
    4.4,
    'marble-nest-coffee-table',
    'active',
    '2026-05-17T09:05:00+07:00',
    '2026-05-17T09:05:00+07:00'
  ),
  (
    'c0000003-0000-4000-8000-000000000003',
    '44444444-4444-4444-8444-444444444441',
    'Haru Media Console',
    4.5,
    'haru-media-console',
    'active',
    '2026-05-17T09:10:00+07:00',
    '2026-05-17T09:10:00+07:00'
  ),
  (
    'c0000004-0000-4000-8000-000000000004',
    '44444444-4444-4444-8444-444444444442',
    'Serene Storage Bed',
    4.8,
    'serene-storage-bed',
    'active',
    '2026-05-17T09:15:00+07:00',
    '2026-05-17T09:15:00+07:00'
  ),
  (
    'c0000005-0000-4000-8000-000000000005',
    '44444444-4444-4444-8444-444444444442',
    'Mira Bedside Table',
    4.3,
    'mira-bedside-table',
    'active',
    '2026-05-17T09:20:00+07:00',
    '2026-05-17T09:20:00+07:00'
  ),
  (
    'c0000006-0000-4000-8000-000000000006',
    '44444444-4444-4444-8444-444444444442',
    'Softline Wardrobe',
    4.6,
    'softline-wardrobe',
    'active',
    '2026-05-17T09:25:00+07:00',
    '2026-05-17T09:25:00+07:00'
  ),
  (
    'c0000007-0000-4000-8000-000000000007',
    '44444444-4444-4444-8444-444444444443',
    'Aster Dining Chair',
    4.4,
    'aster-dining-chair',
    'active',
    '2026-05-17T09:30:00+07:00',
    '2026-05-17T09:30:00+07:00'
  ),
  (
    'c0000008-0000-4000-8000-000000000008',
    '44444444-4444-4444-8444-444444444443',
    'Fable Sideboard',
    4.5,
    'fable-sideboard',
    'active',
    '2026-05-17T09:35:00+07:00',
    '2026-05-17T09:35:00+07:00'
  ),
  (
    'c0000009-0000-4000-8000-000000000009',
    '44444444-4444-4444-8444-444444444444',
    'Focus Standing Desk',
    4.9,
    'focus-standing-desk',
    'active',
    '2026-05-17T09:40:00+07:00',
    '2026-05-17T09:40:00+07:00'
  ),
  (
    'c0000010-0000-4000-8000-000000000010',
    '44444444-4444-4444-8444-444444444444',
    'Arc Book Shelf',
    4.2,
    'arc-book-shelf',
    'active',
    '2026-05-17T09:45:00+07:00',
    '2026-05-17T09:45:00+07:00'
  )
on conflict (product_id) do update set
  category_id = excluded.category_id,
  product_name = excluded.product_name,
  product_rating = excluded.product_rating,
  product_slug = excluded.product_slug,
  product_status = excluded.product_status,
  product_updated_at = excluded.product_updated_at;

insert into public.product_variants (
  product_var_id,
  product_id,
  color,
  product_var_price,
  product_var_sku,
  product_var_status,
  product_var_amount,
  product_var_created_at,
  product_var_updated_at
) values
  (
    'd0000001-0000-4000-8000-000000000001',
    'c0000001-0000-4000-8000-000000000001',
    'Ivory',
    24900.00,
    'SOFA-LUNA-IVORY',
    'active',
    8,
    '2026-05-17T09:01:00+07:00',
    '2026-05-17T09:01:00+07:00'
  ),
  (
    'd0000002-0000-4000-8000-000000000002',
    'c0000002-0000-4000-8000-000000000002',
    'White Marble',
    6900.00,
    'TABLE-MARBLE-NEST-WHITE',
    'active',
    15,
    '2026-05-17T09:06:00+07:00',
    '2026-05-17T09:06:00+07:00'
  ),
  (
    'd0000003-0000-4000-8000-000000000003',
    'c0000003-0000-4000-8000-000000000003',
    'Oak',
    11900.00,
    'CONSOLE-HARU-OAK',
    'active',
    10,
    '2026-05-17T09:11:00+07:00',
    '2026-05-17T09:11:00+07:00'
  ),
  (
    'd0000004-0000-4000-8000-000000000004',
    'c0000004-0000-4000-8000-000000000004',
    'Walnut',
    27900.00,
    'BED-SERENE-WALNUT',
    'active',
    6,
    '2026-05-17T09:16:00+07:00',
    '2026-05-17T09:16:00+07:00'
  ),
  (
    'd0000005-0000-4000-8000-000000000005',
    'c0000005-0000-4000-8000-000000000005',
    'Natural',
    3900.00,
    'TABLE-MIRA-NATURAL',
    'active',
    24,
    '2026-05-17T09:21:00+07:00',
    '2026-05-17T09:21:00+07:00'
  ),
  (
    'd0000006-0000-4000-8000-000000000006',
    'c0000006-0000-4000-8000-000000000006',
    'Warm White',
    15900.00,
    'WARDROBE-SOFTLINE-WHITE',
    'active',
    9,
    '2026-05-17T09:26:00+07:00',
    '2026-05-17T09:26:00+07:00'
  ),
  (
    'd0000007-0000-4000-8000-000000000007',
    'c0000007-0000-4000-8000-000000000007',
    'Tan',
    2900.00,
    'CHAIR-ASTER-TAN',
    'active',
    30,
    '2026-05-17T09:31:00+07:00',
    '2026-05-17T09:31:00+07:00'
  ),
  (
    'd0000008-0000-4000-8000-000000000008',
    'c0000008-0000-4000-8000-000000000008',
    'Dark Walnut',
    14900.00,
    'SIDEBOARD-FABLE-WALNUT',
    'active',
    7,
    '2026-05-17T09:36:00+07:00',
    '2026-05-17T09:36:00+07:00'
  ),
  (
    'd0000009-0000-4000-8000-000000000009',
    'c0000009-0000-4000-8000-000000000009',
    'Black Oak',
    16900.00,
    'DESK-FOCUS-BLACK-OAK',
    'active',
    11,
    '2026-05-17T09:41:00+07:00',
    '2026-05-17T09:41:00+07:00'
  ),
  (
    'd0000010-0000-4000-8000-000000000010',
    'c0000010-0000-4000-8000-000000000010',
    'Ash',
    8900.00,
    'SHELF-ARC-ASH',
    'active',
    13,
    '2026-05-17T09:46:00+07:00',
    '2026-05-17T09:46:00+07:00'
  )
on conflict (product_var_id) do update set
  product_id = excluded.product_id,
  color = excluded.color,
  product_var_price = excluded.product_var_price,
  product_var_sku = excluded.product_var_sku,
  product_var_status = excluded.product_var_status,
  product_var_amount = excluded.product_var_amount,
  product_var_updated_at = excluded.product_var_updated_at;

insert into public.product_images (
  product_image_id,
  product_var_id,
  product_image_create_at,
  image_url,
  sort_order
) values
  (
    'e0000001-0000-4000-8000-000000000001',
    'd0000001-0000-4000-8000-000000000001',
    '2026-05-17T09:02:00+07:00',
    '/images/mock/luna-lounge-sofa-ivory.png',
    1
  ),
  (
    'e0000002-0000-4000-8000-000000000002',
    'd0000002-0000-4000-8000-000000000002',
    '2026-05-17T09:07:00+07:00',
    '/images/mock/marble-nest-coffee-table-white.png',
    1
  ),
  (
    'e0000003-0000-4000-8000-000000000003',
    'd0000003-0000-4000-8000-000000000003',
    '2026-05-17T09:12:00+07:00',
    '/images/mock/haru-media-console-oak.png',
    1
  ),
  (
    'e0000004-0000-4000-8000-000000000004',
    'd0000004-0000-4000-8000-000000000004',
    '2026-05-17T09:17:00+07:00',
    '/images/mock/serene-storage-bed-walnut.png',
    1
  ),
  (
    'e0000005-0000-4000-8000-000000000005',
    'd0000005-0000-4000-8000-000000000005',
    '2026-05-17T09:22:00+07:00',
    '/images/mock/mira-bedside-table-natural.png',
    1
  ),
  (
    'e0000006-0000-4000-8000-000000000006',
    'd0000006-0000-4000-8000-000000000006',
    '2026-05-17T09:27:00+07:00',
    '/images/mock/softline-wardrobe-white.png',
    1
  ),
  (
    'e0000007-0000-4000-8000-000000000007',
    'd0000007-0000-4000-8000-000000000007',
    '2026-05-17T09:32:00+07:00',
    '/images/mock/aster-dining-chair-tan.png',
    1
  ),
  (
    'e0000008-0000-4000-8000-000000000008',
    'd0000008-0000-4000-8000-000000000008',
    '2026-05-17T09:37:00+07:00',
    '/images/mock/fable-sideboard-walnut.png',
    1
  ),
  (
    'e0000009-0000-4000-8000-000000000009',
    'd0000009-0000-4000-8000-000000000009',
    '2026-05-17T09:42:00+07:00',
    '/images/mock/focus-standing-desk-black-oak.png',
    1
  ),
  (
    'e0000010-0000-4000-8000-000000000010',
    'd0000010-0000-4000-8000-000000000010',
    '2026-05-17T09:47:00+07:00',
    '/images/mock/arc-book-shelf-ash.png',
    1
  )
on conflict (product_image_id) do update set
  product_var_id = excluded.product_var_id,
  product_image_create_at = excluded.product_image_create_at,
  image_url = excluded.image_url,
  sort_order = excluded.sort_order;

insert into public.product_attributes (
  product_attribute_id,
  product_id,
  attribute_name,
  attribute_value,
  unit,
  sort_order
) values
  (
    'f0000001-0000-4000-8000-000000000001',
    'c0000001-0000-4000-8000-000000000001',
    'Width',
    '240',
    'cm',
    1
  ),
  (
    'f0000002-0000-4000-8000-000000000002',
    'c0000002-0000-4000-8000-000000000002',
    'Material',
    'Marble top and metal frame',
    null,
    1
  ),
  (
    'f0000003-0000-4000-8000-000000000003',
    'c0000003-0000-4000-8000-000000000003',
    'Storage',
    '3 drawers',
    null,
    1
  ),
  (
    'f0000004-0000-4000-8000-000000000004',
    'c0000004-0000-4000-8000-000000000004',
    'Mattress Size',
    'Queen',
    null,
    1
  ),
  (
    'f0000005-0000-4000-8000-000000000005',
    'c0000005-0000-4000-8000-000000000005',
    'Height',
    '55',
    'cm',
    1
  ),
  (
    'f0000006-0000-4000-8000-000000000006',
    'c0000006-0000-4000-8000-000000000006',
    'Doors',
    '3',
    null,
    1
  ),
  (
    'f0000007-0000-4000-8000-000000000007',
    'c0000007-0000-4000-8000-000000000007',
    'Seat Material',
    'PU leather',
    null,
    1
  ),
  (
    'f0000008-0000-4000-8000-000000000008',
    'c0000008-0000-4000-8000-000000000008',
    'Width',
    '160',
    'cm',
    1
  ),
  (
    'f0000009-0000-4000-8000-000000000009',
    'c0000009-0000-4000-8000-000000000009',
    'Adjustable Height',
    '72-118',
    'cm',
    1
  ),
  (
    'f0000010-0000-4000-8000-000000000010',
    'c0000010-0000-4000-8000-000000000010',
    'Shelves',
    '5',
    null,
    1
  )
on conflict (product_attribute_id) do update set
  product_id = excluded.product_id,
  attribute_name = excluded.attribute_name,
  attribute_value = excluded.attribute_value,
  unit = excluded.unit,
  sort_order = excluded.sort_order;
