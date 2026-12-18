-- Read-only activation checks for the Fleetbase integration.
-- Paste into Supabase Dashboard -> SQL Editor and run BEFORE and AFTER
-- applying supabase/migrations/20261218120000_fleetbase_logistics.sql.
-- Nothing here writes data.

-- 1) Remote migration history (compare with supabase/migrations/ filenames;
--    known divergence: store_foundation is registered remotely as
--    20260920134922 while the local file is 20260920134549).
select version, name
from supabase_migrations.schema_migrations
order by version;

-- 2) Delivery/address columns on orders.
--    Before the migration: only shipping_uf exists.
--    After: all 13 columns below must be listed.
select column_name, data_type, is_nullable, column_default
from information_schema.columns
where table_schema = 'public' and table_name = 'orders'
  and column_name in (
    'customer_phone', 'shipping_cep', 'shipping_street', 'shipping_number',
    'shipping_complement', 'shipping_neighborhood', 'shipping_city',
    'shipping_uf', 'fleetbase_order_id', 'fleetbase_public_id',
    'delivery_status', 'fleetbase_synced_at'
  )
order by column_name;

-- 3) Customers may insert address columns but must NOT be able to write the
--    Fleetbase/delivery columns (only Edge Functions with service role do).
select grantee, privilege_type, column_name
from information_schema.column_privileges
where table_schema = 'public' and table_name = 'orders'
  and grantee in ('anon', 'authenticated')
order by grantee, privilege_type, column_name;

-- 4) Order pipeline snapshot: paid orders without a delivery are the ones
--    the sync still owes Fleetbase (expected while secrets are unset).
--    Run only AFTER the migration (delivery_status must exist).
-- select payment_status, delivery_status, count(*) as orders
-- from public.orders
-- group by payment_status, delivery_status
-- order by payment_status, delivery_status;
