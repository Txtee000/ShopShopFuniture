-- best_selling_products is a view, not a table.
-- After running order mock data, use this query to inspect the view.
--
-- Note: schema/best_selling.sql currently does not match the current table columns.
-- Adjust the view definition before running this query.

select *
from public.best_selling_products;
