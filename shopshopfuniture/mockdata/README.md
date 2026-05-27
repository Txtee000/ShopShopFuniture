# Mock Data

Run these files after creating the tables in `schema/`.

Suggested order:

1. `01_accounts.sql`
2. `02_categories.sql`
3. `03_products.sql`
4. `04_favorites.sql`
5. `05_carts.sql`
6. `06_orders.sql`
7. `07_best_selling.sql`

Notes:

- `best_selling_products` is a view, so it does not need mock inserts. Its sample file only queries the view after order data exists.
- `schema/categories.sql` currently has a trailing comma after `category_slug text not null,`; remove that comma before running the schema.
- `schema/best_selling.sql` references columns like `p.id`, `p.name`, `p.price`, `oi.quantity`, and `oi.product_id`, but the current product/order schemas use names like `product_id`, `product_name`, `product_var_price`, `order_item_amount`, and `product_var_id`. The view will need to be adjusted before it can run against the current schema.
