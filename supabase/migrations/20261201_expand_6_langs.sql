-- Migration: Expand preferred_lang check constraint to 6 languages (en, es, de, fr, pt, tr)
-- Safe to run on an existing AtmacaLog Supabase database.

alter table public.user_preferences
  drop constraint if exists user_preferences_preferred_lang_check;

alter table public.user_preferences
  add constraint user_preferences_preferred_lang_check
  check (preferred_lang in ('en', 'es', 'de', 'fr', 'pt', 'tr'));
