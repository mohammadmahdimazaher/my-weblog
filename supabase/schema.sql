create extension if not exists pgcrypto;
create table if not exists public.contact_messages (
 id uuid primary key default gen_random_uuid(),
 name text not null check (char_length(name) between 2 and 100),
 email text not null check (char_length(email) <= 254),
 message text not null check (char_length(message) between 5 and 5000),
 language text not null default 'fa' check (language in ('fa','en')),
 is_read boolean not null default false,
 created_at timestamptz not null default now()
);
alter table public.contact_messages enable row level security;
revoke all on public.contact_messages from anon, authenticated;
grant select, update, delete on public.contact_messages to authenticated;
drop policy if exists "Admins can read contact messages" on public.contact_messages;
create policy "Admins can read contact messages" on public.contact_messages for select to authenticated using (true);
drop policy if exists "Admins can update contact messages" on public.contact_messages;
create policy "Admins can update contact messages" on public.contact_messages for update to authenticated using (true) with check (true);
drop policy if exists "Admins can delete contact messages" on public.contact_messages;
create policy "Admins can delete contact messages" on public.contact_messages for delete to authenticated using (true);
