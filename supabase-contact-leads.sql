create table if not exists public.contact_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_leads enable row level security;

grant usage on schema public to anon;
grant insert on public.contact_leads to anon;

drop policy if exists "Allow public contact form inserts" on public.contact_leads;

create policy "Allow public contact form inserts"
on public.contact_leads
for insert
to anon
with check (true);
