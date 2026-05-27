create table public.categories(
    category_id uuid primary key default gen_random_uuid(),
    category_name text not null,
    category_slug text not null,
)