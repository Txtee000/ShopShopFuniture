create or replace view public.best_selling_products as
select
  p.product_id,
  p.product_name,
  p.product_slug,
  p.product_rating,
  p.product_status,
  pv.product_var_id,
  pv.color,
  pv.product_var_price,
  pi.image_url,
  sum(oi.order_item_amount) as total_sold
from public.order_items oi
join public.orders o
  on o.order_id = oi.order_id
join public.product_variants pv
  on pv.product_var_id = oi.product_var_id
join public.products p
  on p.product_id = pv.product_id
left join public.product_images pi
  on pi.product_var_id = pv.product_var_id
  and pi.sort_order = 1
where o.order_status in ('paid', 'shipped', 'completed')
  and p.product_status = 'active'
  and pv.product_var_status = 'active'
group by
  p.product_id,
  p.product_name,
  p.product_slug,
  p.product_rating,
  p.product_status,
  pv.product_var_id,
  pv.color,
  pv.product_var_price,
  pi.image_url
order by total_sold desc;
