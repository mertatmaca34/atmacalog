-- Add daily Morning Brief email subscription preference for signed-in readers
alter table public.user_preferences
  add column if not exists morning_brief_opt_in boolean not null default false;
