-- Sync read article history and feed view preferences across devices
alter table public.user_preferences
  add column if not exists read_keys text[] not null default '{}',
  add column if not exists feed_sort text not null default 'newest'
    check (feed_sort in ('newest', 'oldest', 'importance')),
  add column if not exists unread_only boolean not null default false;
