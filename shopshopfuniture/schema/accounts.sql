
-- accounts
create table public.accounts (
    id uuid not null default gen_random_uuid (),
    username text not null,
    firstname text null,
    lastname text null,
    email text null,
    phone text null,
    constraint account_pkey primary key (id)
) TABLESPACE pg_default;


-- account locations

create table public.locations (
    location_id uuid primary key default gen_random_uuid(),
    account_id uuid not null,
    city text null,
    country text null,
    postcode text null,
    line1 text null, --อธิบายเพิ่ม
    line2 text null, --อธิบายเพิ่ม
    line3 text null, --อธิบายเพิ่ม

    foreign key (account_id) references public.accounts (id) on delete cascade
) tablespace pg_default;