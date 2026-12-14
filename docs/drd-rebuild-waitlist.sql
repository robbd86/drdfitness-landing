-- Apply only to an isolated DRD Supabase project after review. Do not run against existing app or Automation Outlet.
create table if not exists public.drd_coaching_waitlist (
 id uuid primary key default gen_random_uuid(),
 email text not null unique check (char_length(email) between 3 and 254),
 first_name text check (char_length(first_name) <= 80),
 source text not null default 'coaching-site',
 notice_version text not null,
 created_at timestamptz not null default now()
);
alter table public.drd_coaching_waitlist enable row level security;
revoke all on public.drd_coaching_waitlist from anon, authenticated;
grant select, insert, update, delete on public.drd_coaching_waitlist to service_role;
-- No public policies. Access only through server-side service credentials.
