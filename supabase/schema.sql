-- AtmacaLog — Supabase Schema & Hardened Row Level Security
-- Applied cleanly with zero Security/Performance Advisor warnings.

-- 1. Reader Profile & Synced Preferences Table
create table if not exists public.user_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  profession text not null default 'all'
    check (profession in ('all', 'software', 'medicine', 'law', 'design', 'psychology', 'student')),
  interests text[] not null default '{}',
  saved_keys text[] not null default '{}',
  read_keys text[] not null default '{}',
  followed_editors text[] not null default '{}',
  muted_editors text[] not null default '{}',
  preferred_lang text not null default 'tr'
    check (preferred_lang in ('en', 'es', 'de', 'fr', 'pt', 'tr')),
  theme text not null default 'dark'
    check (theme in ('dark', 'light')),
  feed_sort text not null default 'newest'
    check (feed_sort in ('newest', 'oldest', 'importance')),
  unread_only boolean not null default false,
  morning_brief_opt_in boolean not null default false,
  updated_at timestamptz not null default now()
);

-- Explicit least-privilege table grants (anon has zero access; authenticated is gated by RLS)
revoke all on table public.user_preferences from public, anon;
grant select, insert, update, delete on table public.user_preferences to authenticated;

-- 2. Strict Row Level Security (InitPlan-optimized (select auth.uid()))
alter table public.user_preferences enable row level security;

drop policy if exists "user_preferences_select_own" on public.user_preferences;
create policy "user_preferences_select_own"
  on public.user_preferences
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "user_preferences_insert_own" on public.user_preferences;
create policy "user_preferences_insert_own"
  on public.user_preferences
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "user_preferences_update_own" on public.user_preferences;
create policy "user_preferences_update_own"
  on public.user_preferences
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "user_preferences_delete_own" on public.user_preferences;
create policy "user_preferences_delete_own"
  on public.user_preferences
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- 3. Keep updated_at fresh on every update (immutable empty search_path)
create or replace function public.set_user_preferences_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

revoke all on function public.set_user_preferences_updated_at() from public, anon, authenticated;

drop trigger if exists trg_user_preferences_updated_at on public.user_preferences;
create trigger trg_user_preferences_updated_at
  before update on public.user_preferences
  for each row
  execute function public.set_user_preferences_updated_at();

-- 4. Auto-create preference row on first signup (Google OAuth or Passwordless Email)
create or replace function public.handle_new_atmacalog_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.user_preferences (user_id, display_name, avatar_url)
  values (
    new.id,
    coalesce(
      nullif(new.raw_user_meta_data ->> 'full_name', ''),
      nullif(new.raw_user_meta_data ->> 'name', ''),
      nullif(new.raw_user_meta_data ->> 'user_name', ''),
      split_part(coalesce(new.email, ''), '@', 1)
    ),
    coalesce(
      nullif(new.raw_user_meta_data ->> 'avatar_url', ''),
      nullif(new.raw_user_meta_data ->> 'picture', '')
    )
  )
  on conflict (user_id) do nothing;
  return new;
end;
$$;

revoke all on function public.handle_new_atmacalog_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created_atmacalog on auth.users;
create trigger on_auth_user_created_atmacalog
  after insert on auth.users
  for each row
  execute function public.handle_new_atmacalog_user();

-- 5. Self-service account deletion RPC (KVKK / GDPR Art. 17 right to erasure)
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  caller_id uuid := auth.uid();
begin
  if caller_id is null then
    raise exception 'Not authenticated';
  end if;

  delete from auth.users where id = caller_id;
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
