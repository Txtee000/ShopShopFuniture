-- products
create table public.products(
    product_id uuid primary key default gen_random_uuid(),
    category_id uuid not null,
    product_name text not null,
    product_rating numeric(2,1) not null,
    product_slug text not null unique,
    product_status text not null,
    product_created_at timestamptz not null default now(),
    product_updated_at timestamptz not null default now(),


    foreign key (category_id) references public.categories (category_id) on delete restrict
) TABLESPACE pg_default;


-- product variants
create table public.product_variants (
    product_var_id uuid primary key default gen_random_uuid(),
    product_id uuid not null,
    color text not null,
    product_var_price numeric(10,2) not null,
    product_var_sku text not null unique,
    product_var_status text not null, -- สถานะของสินค้า เปิด ปิด
    product_var_amount int not null default 0, --จำนวนของสินค้าประเภทนี้
    product_var_created_at timestamptz not null default now(),
    product_var_updated_at timestamptz not null default now(),

    foreign key (product_id)
        references public.products (product_id)
        on delete restrict
) TABLESPACE pg_default;

-- product images
create table public.product_images(
    product_image_id uuid primary key default gen_random_uuid(),
    product_var_id uuid not null,
    product_image_create_at timestamptz not null default now(),
    image_url text not null,
    sort_order int not null,

    foreign key(product_var_id) references public.product_variants(product_var_id) on delete cascade
) TABLESPACE pg_default;

-- product attributes
create table public.product_attributes(
    product_attribute_id uuid primary key default gen_random_uuid(),
    product_id uuid not null,
    attribute_name text not null,
    attribute_value text not null,
    unit text null,
    sort_order int not null,

    foreign key(product_id) references public.products(product_id) on delete cascade
) TABLESPACE pg_default;