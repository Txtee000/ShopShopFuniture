insert into public.accounts (
  id,
  username,
  firstname,
  lastname,
  email,
  phone
) values
  (
    '11111111-1111-4111-8111-111111111111',
    'tee_shop',
    'Tee',
    'Sopha',
    'tee@example.com',
    '0812345678'
  ),
  (
    '22222222-2222-4222-8222-222222222222',
    'may_home',
    'May',
    'Wong',
    'may@example.com',
    '0823456789'
  ),
  (
    '33333333-3333-4333-8333-333333333333',
    'non_design',
    'Non',
    'Prasert',
    'non@example.com',
    '0834567890'
  )
on conflict (id) do update set
  username = excluded.username,
  firstname = excluded.firstname,
  lastname = excluded.lastname,
  email = excluded.email,
  phone = excluded.phone;

insert into public.locations (
  location_id,
  account_id,
  city,
  country,
  postcode,
  line1,
  line2,
  line3
) values
  (
    'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaa1',
    '11111111-1111-4111-8111-111111111111',
    'Bangkok',
    'Thailand',
    '10110',
    '88 Sukhumvit Road',
    'Khlong Toei',
    'Condo A, Room 1204'
  ),
  (
    'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaa2',
    '22222222-2222-4222-8222-222222222222',
    'Nonthaburi',
    'Thailand',
    '11000',
    '24 Rattanathibet Road',
    'Bang Kraso',
    'House 12/5'
  ),
  (
    'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaa3',
    '33333333-3333-4333-8333-333333333333',
    'Chiang Mai',
    'Thailand',
    '50000',
    '15 Nimman Road',
    'Suthep',
    'Apartment 402'
  )
on conflict (location_id) do update set
  account_id = excluded.account_id,
  city = excluded.city,
  country = excluded.country,
  postcode = excluded.postcode,
  line1 = excluded.line1,
  line2 = excluded.line2,
  line3 = excluded.line3;
