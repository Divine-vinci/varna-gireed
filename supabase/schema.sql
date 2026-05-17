-- Varna Health — Supabase schema for GiREED orders
-- Run this once in the Supabase SQL editor after creating the project.

-- ============================================================
-- ORDERS TABLE
-- ============================================================
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now() not null,

  -- Customer info
  full_name text not null,
  phone text not null,
  delivery_address text not null,
  city text not null,
  state text not null,

  -- Order detail
  quantity int not null default 1,                  -- 1, 2, or 3 bottles
  unit_price int not null default 25000,
  total_price int not null,                         -- 25000 / 45000 / 60000

  -- Status workflow (health-vertical specific: includes consultation step)
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'dispatched', 'delivered', 'consultation_done', 'cancelled', 'refunded')),

  -- Internal
  admin_notes text,
  consultant_assigned text,                          -- which consultant handles follow-up

  -- Attribution
  utm_source text,
  utm_medium text,
  utm_campaign text,

  -- Debug
  user_agent text,
  ip_address text
);

-- Indexes
create index if not exists idx_orders_created_at on public.orders(created_at desc);
create index if not exists idx_orders_status on public.orders(status);
create index if not exists idx_orders_phone on public.orders(phone);
create index if not exists idx_orders_consultant on public.orders(consultant_assigned);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
alter table public.orders enable row level security;

-- Anyone can INSERT (public form)
create policy "Anyone can place orders"
  on public.orders for insert
  to anon, authenticated
  with check (true);

-- Only authenticated admins can SELECT/UPDATE/DELETE
create policy "Admins read orders"
  on public.orders for select
  to authenticated
  using (true);

create policy "Admins update orders"
  on public.orders for update
  to authenticated
  using (true);

create policy "Admins delete orders"
  on public.orders for delete
  to authenticated
  using (true);
