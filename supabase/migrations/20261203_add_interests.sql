-- Add multi-select granular interests column to public.user_preferences
alter table public.user_preferences
  add column if not exists interests text[] not null default '{}';
