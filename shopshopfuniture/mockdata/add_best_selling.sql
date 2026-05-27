-- Mock best-selling data.
-- Run this after:
-- 1. mockdata/01_accounts.sql
-- 2. mockdata/02_categories.sql
-- 3. mockdata/add_product.sql
--
-- best_selling_products is a view, so we mock it by adding paid/shipped/completed
-- orders and order_items. The view will calculate total_sold from this data.

insert into public.orders (
  order_id,
  account_id,
  order_created_at,
  order_updated_at,
  order_status
) values
  (
    'aa000001-0000-4000-8000-000000000001',
    '367c4446-d95a-4475-90a6-03e85ac581f5',
    '2026-05-18T09:00:00+07:00',
    '2026-05-18T09:20:00+07:00',
    'paid'
  ),
  (
    'aa000002-0000-4000-8000-000000000002',
    '367c4446-d95a-4475-90a6-03e85ac581f5',
    '2026-05-18T09:30:00+07:00',
    '2026-05-18T10:00:00+07:00',
    'shipped'
  ),
  (
    'aa000003-0000-4000-8000-000000000003',
    '367c4446-d95a-4475-90a6-03e85ac581f5',
    '2026-05-18T10:15:00+07:00',
    '2026-05-18T10:45:00+07:00',
    'completed'
  ),
  (
    'aa000004-0000-4000-8000-000000000004',
    '367c4446-d95a-4475-90a6-03e85ac581f5',
    '2026-05-18T11:00:00+07:00',
    '2026-05-18T11:30:00+07:00',
    'paid'
  ),
  (
    'aa000005-0000-4000-8000-000000000005',
    '367c4446-d95a-4475-90a6-03e85ac581f5',
    '2026-05-18T12:00:00+07:00',
    '2026-05-18T12:30:00+07:00',
    'completed'
  )
on conflict (order_id) do update set
  account_id = excluded.account_id,
  order_created_at = excluded.order_created_at,
  order_updated_at = excluded.order_updated_at,
  order_status = excluded.order_status;

insert into public.order_items (
  order_item_id,
  order_id,
  product_var_id,
  order_item_amount,
  order_item_total
) values
  (
    'ab000001-0000-4000-8000-000000000001',
    'aa000001-0000-4000-8000-000000000001',
    'd0000009-0000-4000-8000-000000000009',
    12,
    202800.00
  ),
  (
    'ab000002-0000-4000-8000-000000000002',
    'aa000001-0000-4000-8000-000000000001',
    'd0000001-0000-4000-8000-000000000001',
    10,
    249000.00
  ),
  (
    'ab000003-0000-4000-8000-000000000003',
    'aa000002-0000-4000-8000-000000000002',
    'd0000004-0000-4000-8000-000000000004',
    9,
    251100.00
  ),
  (
    'ab000004-0000-4000-8000-000000000004',
    'aa000002-0000-4000-8000-000000000002',
    'd0000008-0000-4000-8000-000000000008',
    8,
    119200.00
  ),
  (
    'ab000005-0000-4000-8000-000000000005',
    'aa000003-0000-4000-8000-000000000003',
    'd0000006-0000-4000-8000-000000000006',
    7,
    111300.00
  ),
  (
    'ab000006-0000-4000-8000-000000000006',
    'aa000003-0000-4000-8000-000000000003',
    'd0000003-0000-4000-8000-000000000003',
    6,
    71400.00
  ),
  (
    'ab000007-0000-4000-8000-000000000007',
    'aa000004-0000-4000-8000-000000000004',
    'd0000002-0000-4000-8000-000000000002',
    5,
    34500.00
  ),
  (
    'ab000008-0000-4000-8000-000000000008',
    'aa000004-0000-4000-8000-000000000004',
    'd0000010-0000-4000-8000-000000000010',
    4,
    35600.00
  ),
  (
    'ab000009-0000-4000-8000-000000000009',
    'aa000005-0000-4000-8000-000000000005',
    'd0000007-0000-4000-8000-000000000007',
    3,
    8700.00
  ),
  (
    'ab000010-0000-4000-8000-000000000010',
    'aa000005-0000-4000-8000-000000000005',
    'd0000005-0000-4000-8000-000000000005',
    2,
    7800.00
  )
on conflict (order_item_id) do update set
  order_id = excluded.order_id,
  product_var_id = excluded.product_var_id,
  order_item_amount = excluded.order_item_amount,
  order_item_total = excluded.order_item_total;

-- Check result after your best_selling_products view has been created.
select *
from public.best_selling_products
limit 10;
