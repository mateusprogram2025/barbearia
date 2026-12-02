-- Execute no SQL Editor do Supabase da barbearia.
-- IDs, nomes, valores e durações precisam ser ajustados para os dados reais.
create extension if not exists btree_gist;

create table if not exists public.services (
  id text primary key,
  name text not null,
  price_cents integer not null default 0 check (price_cents >= 0),
  duration_minutes integer not null check (duration_minutes between 5 and 480),
  is_active boolean not null default true
);

create table if not exists public.professionals (
  id text primary key,
  name text not null,
  is_active boolean not null default true
);

create table if not exists public.business_hours (
  weekday smallint primary key check (weekday between 0 and 6),
  opens_at time,
  closes_at time,
  break_starts_at time,
  break_ends_at time,
  is_closed boolean not null default false,
  check (is_closed or (opens_at is not null and closes_at is not null and opens_at < closes_at))
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  service_id text not null references public.services(id),
  professional_id text not null references public.professionals(id),
  customer_name text not null check (char_length(customer_name) between 3 and 120),
  customer_phone text not null check (customer_phone ~ '^[0-9]{10,13}$'),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  created_at timestamptz not null default now(),
  check (ends_at > starts_at)
);

-- Impede sobreposição ativa no mesmo profissional, inclusive em inserções simultâneas.
alter table public.bookings drop constraint if exists bookings_no_overlapping_active_slots;
alter table public.bookings add constraint bookings_no_overlapping_active_slots
  exclude using gist (
    professional_id with =,
    tstzrange(starts_at, ends_at, '[)') with &&
  ) where (status in ('pending', 'confirmed'));

create index if not exists bookings_professional_start_idx
  on public.bookings (professional_id, starts_at)
  where status in ('pending', 'confirmed');

alter table public.services enable row level security;
alter table public.professionals enable row level security;
alter table public.business_hours enable row level security;
alter table public.bookings enable row level security;

drop policy if exists "public can read active services" on public.services;
create policy "public can read active services" on public.services
  for select to anon, authenticated using (is_active = true);

drop policy if exists "public can read active professionals" on public.professionals;
create policy "public can read active professionals" on public.professionals
  for select to anon, authenticated using (is_active = true);

drop policy if exists "public can read business hours" on public.business_hours;
create policy "public can read business hours" on public.business_hours
  for select to anon, authenticated using (true);

drop policy if exists "public can request a booking" on public.bookings;
create policy "public can request a booking" on public.bookings
  for insert to anon, authenticated
  with check (
    status = 'pending'
    and char_length(trim(customer_name)) between 3 and 120
    and customer_phone ~ '^[0-9]{10,13}$'
    and ends_at > starts_at
  );

-- Não conceda SELECT público em bookings: os dados pessoais dos clientes são privados.
