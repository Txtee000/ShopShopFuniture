-- order
create table public.orders(
    order_id uuid primary key default gen_random_uuid(),
    account_id uuid not null,
    order_created_at timestamptz not null default now(),
    order_updated_at timestamptz not null default now(),

    order_status text not null default 'pending',
    
    constraint orders_status_check check (
        order_status in ('pending', 'paid', 'shipped', 'completed', 'cancelled')
    ),

   foreign key (account_id) references public.accounts (id) on delete restrict
)TABLESPACE pg_default;

-- order items
create table public.order_items(
    product_var_id uuid not null,
    order_id uuid not null,
    order_item_id uuid primary key default gen_random_uuid(),
    order_item_amount int not null default 1, -- จำนวนของสินค้าชิ้นนี้
    order_item_total numeric(10,2) not null default 0, --ยอดราคาของสินค้าชิ้นนี้

    foreign key(product_var_id) references public.product_variants(product_var_id) on delete restrict,
    foreign key(order_id) references public.orders(order_id) on delete cascade
) TABLESPACE pg_default;