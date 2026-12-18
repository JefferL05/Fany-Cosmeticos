-- Fleetbase (Fleet-Ops) logistics integration, phase 1.
--
-- The checkout previously stored only the destination UF, which is enough to
-- price freight by state but not to dispatch a delivery. These columns carry
-- the complete dropoff address and phone, plus the Fleetbase order reference
-- and delivery status written back by the Edge Functions.
--
-- Address columns stay nullable so existing demo orders remain valid; the
-- storefront requires them for new orders and the sync function refuses to
-- create a Fleetbase order without a complete address.
--
-- Idempotent on purpose (IF NOT EXISTS): safe to paste into the SQL Editor
-- and re-run if the activation is interrupted halfway.
--
-- NOTE: the remote migration history diverges from these filenames (see
-- docs/configuracao-loja.md). Reconcile the history before running
-- `supabase db push`; do not reapply the foundation migrations.

alter table public.orders add column if not exists customer_phone text
  check (customer_phone is null or customer_phone ~ '^[0-9]{10,13}$');
alter table public.orders add column if not exists shipping_cep text
  check (shipping_cep is null or shipping_cep ~ '^[0-9]{8}$');
alter table public.orders add column if not exists shipping_street text
  check (shipping_street is null or char_length(shipping_street) between 2 and 200);
alter table public.orders add column if not exists shipping_number text
  check (shipping_number is null or char_length(shipping_number) between 1 and 20);
alter table public.orders add column if not exists shipping_complement text
  check (shipping_complement is null or char_length(shipping_complement) <= 100);
alter table public.orders add column if not exists shipping_neighborhood text
  check (shipping_neighborhood is null or char_length(shipping_neighborhood) <= 100);
alter table public.orders add column if not exists shipping_city text
  check (shipping_city is null or char_length(shipping_city) between 2 and 100);

-- Written only by supabase/functions/fleetbase-sync-order and
-- supabase/functions/fleetbase-webhook (service role). No insert/update grant
-- is added for authenticated/anon, so customers can read their own delivery
-- status through the existing own_orders_read policy but never forge it.
alter table public.orders add column if not exists fleetbase_order_id text;
alter table public.orders add column if not exists fleetbase_public_id text;
alter table public.orders add column if not exists delivery_status text not null default 'not_created'
  check (delivery_status in ('not_created', 'created', 'dispatched', 'delivered', 'cancelled', 'failed'));
alter table public.orders add column if not exists fleetbase_synced_at timestamptz;

create unique index if not exists orders_fleetbase_order_id_idx
  on public.orders(fleetbase_order_id) where fleetbase_order_id is not null;
create unique index if not exists orders_fleetbase_public_id_idx
  on public.orders(fleetbase_public_id) where fleetbase_public_id is not null;

grant insert(customer_phone, shipping_cep, shipping_street, shipping_number,
             shipping_complement, shipping_neighborhood, shipping_city)
  on public.orders to authenticated;
