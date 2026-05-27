
create table favorites(
    account_id uuid not null,
    product_id uuid not null,
    primary key(account_id, product_id),

    foreign key(account_id) references public.accounts (id) on delete cascade,
    foreign key(product_id) references public.products(product_id) on delete cascade
)TABLESPACE pg_default;