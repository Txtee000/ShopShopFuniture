insert into public.categories (
  category_id,
  category_name,
  category_slug
) values
  (
    '44444444-4444-4444-8444-444444444441',
    'Living Room',
    'living-room'
  ),
  (
    '44444444-4444-4444-8444-444444444442',
    'Bedroom',
    'bedroom'
  ),
  (
    '44444444-4444-4444-8444-444444444443',
    'Dining Room',
    'dining-room'
  ),
  (
    '44444444-4444-4444-8444-444444444444',
    'Office',
    'office'
  )
on conflict (category_id) do update set
  category_name = excluded.category_name,
  category_slug = excluded.category_slug;
