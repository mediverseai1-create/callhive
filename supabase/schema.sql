-- CallHive schema. Run in Supabase SQL editor.
create extension if not exists "pgcrypto";

create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text, company text,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale')),
  ai_credits_used int not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  name text not null, title text, company text, email text, phone text,
  status text not null default 'new' check (status in ('new','contacted','meeting','qualified','lost')),
  notes text, created_at timestamptz not null default now()
);
create table if not exists calls (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  lead_id uuid references leads on delete set null,
  title text not null, transcript text not null,
  rep_words int not null default 0, prospect_words int not null default 0,
  analysis jsonb, created_at timestamptz not null default now()
);
create table if not exists sequences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  lead_id uuid references leads on delete set null,
  name text not null, channel text not null default 'email', steps jsonb not null default '[]',
  status text not null default 'draft', created_at timestamptz not null default now()
);
create table if not exists signals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  account text not null, kind text not null, detail text, strength int not null default 3 check (strength between 1 and 5),
  created_at timestamptz not null default now()
);
create table if not exists payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete set null,
  stripe_session_id text unique, amount_total int, plan text,
  created_at timestamptz not null default now()
);
create table if not exists demo_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, company text, team_size text, message text,
  created_at timestamptz not null default now()
);
create index if not exists leads_user on leads(user_id);
create index if not exists calls_user on calls(user_id);
create index if not exists sequences_user on sequences(user_id);
create index if not exists signals_user on signals(user_id);

alter table profiles enable row level security;
alter table leads enable row level security;
alter table calls enable row level security;
alter table sequences enable row level security;
alter table signals enable row level security;
alter table payments enable row level security;
alter table demo_requests enable row level security;

create policy "own profile read" on profiles for select using (auth.uid() = id);
create policy "own profile update name" on profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "own leads" on leads for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own calls" on calls for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own sequences" on sequences for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own signals" on signals for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own payments read" on payments for select using (auth.uid() = user_id);
-- demo_requests: no policies; only the service role (API route) writes.

-- Prevent users from self-upgrading plan/credits via the API.
revoke update on profiles from authenticated;
grant update (full_name, company) on profiles to authenticated;

create or replace function handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, full_name) values (new.id, new.raw_user_meta_data->>'full_name') on conflict do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();

-- Table privileges. Needed on projects that do not grant new tables to the API roles automatically.
-- Row Level Security (schema.sql) still limits which rows each user can see.
grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to service_role;
grant select, insert, update, delete on public.leads, public.calls, public.sequences, public.signals to authenticated;
grant select on public.profiles, public.payments to authenticated;
grant update (full_name, company) on public.profiles to authenticated;
