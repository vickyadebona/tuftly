-- A tiny table the keep-alive workflow can read without signing in
-- (.github/workflows/supabase-keepalive.yml). keepalive() from 0004 reads no tables, and Supabase
-- still warned that the project was inactive, so the workflow now reads real rows instead.
-- Holds no user data, and visitors can only read it. Safe to run more than once.
create table if not exists public.heartbeat (
  id   integer primary key,
  note text not null
);

insert into public.heartbeat (id, note) values
  (1, 'Read by the keep-alive workflow. No user data here.')
on conflict (id) do nothing;

alter table public.heartbeat enable row level security;

revoke all on public.heartbeat from anon, authenticated;
grant select on public.heartbeat to anon;

drop policy if exists "Anyone can read the heartbeat" on public.heartbeat;
create policy "Anyone can read the heartbeat"
  on public.heartbeat for select
  to anon
  using (true);

-- Let the API see the new table right away.
notify pgrst, 'reload schema';
