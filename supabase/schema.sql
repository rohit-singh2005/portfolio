-- Run once in the Supabase SQL editor.
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- Lock the table down: only the server's service-role key (which bypasses RLS) can write.
alter table public.contact_messages enable row level security;
