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
    '55555555-5555-4555-8555-555555555551',
    '44444444-4444-4444-8444-444444444441',
    'Cloud Soft Sofa',
    4.8,
    'cloud-soft-sofa',
    'active',
    '2026-05-01T09:00:00+07:00',
    '2026-05-01T09:00:00+07:00'
  ),
  (
    '55555555-5555-4555-8555-555555555552',
    '44444444-4444-4444-8444-444444444442',
    'Nordic Oak Bed',
    4.6,
    'nordic-oak-bed',
    'active',
    '2026-05-01T10:00:00+07:00',
    '2026-05-01T10:00:00+07:00'
  ),
  (
    '55555555-5555-4555-8555-555555555553',
    '44444444-4444-4444-8444-444444444443',
    'Round Dining Table',
    4.5,
    'round-dining-table',
    'active',
    '2026-05-02T09:30:00+07:00',
    '2026-05-02T09:30:00+07:00'
  ),
  (
    '55555555-5555-4555-8555-555555555554',
    '44444444-4444-4444-8444-444444444444',
    'Ergo Work Chair',
    4.7,
    'ergo-work-chair',
    'active',
    '2026-05-02T11:00:00+07:00',
    '2026-05-02T11:00:00+07:00'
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
    '66666666-6666-4666-8666-666666666661',
    '55555555-5555-4555-8555-555555555551',
    'Cream',
    18900.00,
    'SOFA-CLOUD-CREAM',
    'active',
    12,
    '2026-05-01T09:10:00+07:00',
    '2026-05-01T09:10:00+07:00'
  ),
  (
    '66666666-6666-4666-8666-666666666662',
    '55555555-5555-4555-8555-555555555551',
    'Charcoal',
    19500.00,
    'SOFA-CLOUD-CHARCOAL',
    'active',
    7,
    '2026-05-01T09:15:00+07:00',
    '2026-05-01T09:15:00+07:00'
  ),
  (
    '66666666-6666-4666-8666-666666666663',
    '55555555-5555-4555-8555-555555555552',
    'Natural Oak',
    22900.00,
    'BED-NORDIC-OAK',
    'active',
    5,
    '2026-05-01T10:15:00+07:00',
    '2026-05-01T10:15:00+07:00'
  ),
  (
    '66666666-6666-4666-8666-666666666664',
    '55555555-5555-4555-8555-555555555553',
    'Walnut',
    12900.00,
    'TABLE-ROUND-WALNUT',
    'active',
    9,
    '2026-05-02T09:45:00+07:00',
    '2026-05-02T09:45:00+07:00'
  ),
  (
    '66666666-6666-4666-8666-666666666665',
    '55555555-5555-4555-8555-555555555554',
    'Black',
    7900.00,
    'CHAIR-ERGO-BLACK',
    'active',
    20,
    '2026-05-02T11:15:00+07:00',
    '2026-05-02T11:15:00+07:00'
  ),
  (
    '66666666-6666-4666-8666-666666666666',
    '55555555-5555-4555-8555-555555555554',
    'Sand',
    8200.00,
    'CHAIR-ERGO-SAND',
    'active',
    14,
    '2026-05-02T11:20:00+07:00',
    '2026-05-02T11:20:00+07:00'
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
    '77777777-7777-4777-8777-777777777771',
    '66666666-6666-4666-8666-666666666661',
    '2026-05-01T09:20:00+07:00',
    '/images/mock/sofa-cloud-cream-1.png',
    1
  ),
  (
    '77777777-7777-4777-8777-777777777772',
    '66666666-6666-4666-8666-666666666662',
    '2026-05-01T09:25:00+07:00',
    '/images/mock/sofa-cloud-charcoal-1.png',
    1
  ),
  (
    '77777777-7777-4777-8777-777777777773',
    '66666666-6666-4666-8666-666666666663',
    '2026-05-01T10:20:00+07:00',
    '/images/mock/bed-nordic-oak-1.png',
    1
  ),
  (
    '77777777-7777-4777-8777-777777777774',
    '66666666-6666-4666-8666-666666666664',
    '2026-05-02T09:50:00+07:00',
    '/images/mock/table-round-walnut-1.png',
    1
  ),
  (
    '77777777-7777-4777-8777-777777777775',
    '66666666-6666-4666-8666-666666666665',
    '2026-05-02T11:25:00+07:00',
    '/images/mock/chair-ergo-black-1.png',
    1
  ),
  (
    '77777777-7777-4777-8777-777777777776',
    '66666666-6666-4666-8666-666666666666',
    '2026-05-02T11:30:00+07:00',
    '/images/mock/chair-ergo-sand-1.png',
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
    '88888888-8888-4888-8888-888888888881',
    '55555555-5555-4555-8555-555555555551',
    'Width',
    '220',
    'cm',
    1
  ),
  (
    '88888888-8888-4888-8888-888888888882',
    '55555555-5555-4555-8555-555555555551',
    'Material',
    'Fabric and solid wood frame',
    null,
    2
  ),
  (
    '88888888-8888-4888-8888-888888888883',
    '55555555-5555-4555-8555-555555555552',
    'Mattress Size',
    'King',
    null,
    1
  ),
  (
    '88888888-8888-4888-8888-888888888884',
    '55555555-5555-4555-8555-555555555553',
    'Diameter',
    '120',
    'cm',
    1
  ),
  (
    '88888888-8888-4888-8888-888888888885',
    '55555555-5555-4555-8555-555555555554',
    'Adjustable Height',
    'Yes',
    null,
    1
  )
on conflict (product_attribute_id) do update set
  product_id = excluded.product_id,
  attribute_name = excluded.attribute_name,
  attribute_value = excluded.attribute_value,
  unit = excluded.unit,
  sort_order = excluded.sort_order;
