insert into public.orders (
  order_id,
  account_id,
  order_created_at,
  order_updated_at,
  order_status
) values
  (
    '99999999-9999-4999-8999-999999999991',
    '367c4446-d95a-4475-90a6-03e85ac581f5',
    '2026-05-10T13:00:00+07:00',
    '2026-05-10T13:30:00+07:00',
    'paid'
  ),
  (
    '99999999-9999-4999-8999-999999999992',
    '367c4446-d95a-4475-90a6-03e85ac581f5',
    '2026-05-11T10:15:00+07:00',
    '2026-05-11T16:00:00+07:00',
    'shipped'
  ),
  (
    '99999999-9999-4999-8999-999999999993',
    '367c4446-d95a-4475-90a6-03e85ac581f5',
    '2026-05-12T18:45:00+07:00',
    '2026-05-12T18:45:00+07:00',
    'pending'
  ),
  (
    '99999999-9999-4999-8999-999999999994',
    '367c4446-d95a-4475-90a6-03e85ac581f5',
    '2026-05-13T09:00:00+07:00',
    '2026-05-14T12:00:00+07:00',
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
    'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbb1',
    '99999999-9999-4999-8999-999999999991',
    '66666666-6666-4666-8666-666666666661',
    1,
    18900.00
  ),
  (
    'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbb2',
    '99999999-9999-4999-8999-999999999991',
    '66666666-6666-4666-8666-666666666665',
    2,
    15800.00
  ),
  (
    'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbb3',
    '99999999-9999-4999-8999-999999999992',
    '66666666-6666-4666-8666-666666666663',
    1,
    22900.00
  ),
  (
    'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbb4',
    '99999999-9999-4999-8999-999999999993',
    '66666666-6666-4666-8666-666666666666',
    1,
    8200.00
  ),
  (
    'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbb5',
    '99999999-9999-4999-8999-999999999994',
    '66666666-6666-4666-8666-666666666664',
    1,
    12900.00
  )
on conflict (order_item_id) do update set
  order_id = excluded.order_id,
  product_var_id = excluded.product_var_id,
  order_item_amount = excluded.order_item_amount,
  order_item_total = excluded.order_item_total;
