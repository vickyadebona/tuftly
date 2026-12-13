-- A function the daily keep-alive workflow can call without signing in
-- (.github/workflows/supabase-keepalive.yml). It runs a real query, reads no tables and gives
-- nothing away, so user_data stays open to signed-in users only.
-- Safe to run more than once. (0003 is parked in supabase/pending.)
create or replace function public.keepalive()
returns integer
language sql
stable
set search_path = ''
as $$ select 1 $$;

revoke all on function public.keepalive() from public;
grant execute on function public.keepalive() to anon, authenticated;

-- Let the API see the new function right away.
notify pgrst, 'reload schema';
