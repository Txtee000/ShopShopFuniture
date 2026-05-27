create table public.carts(
    account_id uuid not null,
    product_var_id uuid not null,
    amount int not null default 1, --จำนวนของสินค้านั้น

    primary key (account_id, product_var_id),
    foreign key(product_var_id) references public.product_variants(product_var_id) on delete cascade, 
    foreign key (account_id) references public.accounts (id) on delete cascade
)