-- Shipday free-plan delivery flow (chosen 2026-12-18: no card, no API).
--
-- The free plan has no API/webhook, so the store admin creates the delivery
-- in Shipday (manually or via the CSV export in the admin panel) and pastes
-- the tracking link back here. Customers read it in "Meus pedidos".
-- Fleetbase columns stay untouched for a future migration.
--
-- Idempotent on purpose: safe to paste into the SQL Editor and re-run.
-- Apply AFTER 20261218120000_fleetbase_logistics.sql (needs delivery_status).

alter table public.orders add column if not exists delivery_provider text
  check (delivery_provider is null or delivery_provider in ('shipday', 'fleetbase'));
alter table public.orders add column if not exists external_delivery_id text
  check (external_delivery_id is null or char_length(external_delivery_id) <= 120);
alter table public.orders add column if not exists tracking_url text
  check (tracking_url is null or tracking_url ~ '^https://');

-- Only store admins may write delivery fields, and only these columns.
grant update(delivery_status, delivery_provider, external_delivery_id, tracking_url)
  on public.orders to authenticated;

drop policy if exists admin_orders_delivery_update on public.orders;
create policy admin_orders_delivery_update on public.orders for update to authenticated
using (exists(select 1 from public.store_admins where user_id = (select auth.uid())))
with check (exists(select 1 from public.store_admins where user_id = (select auth.uid())));
