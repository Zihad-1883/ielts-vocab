-- Words table (seeded with IELTS vocabulary)
create table if not exists words (
  id uuid primary key default gen_random_uuid(),
  word text not null unique,
  category text default 'General',
  difficulty text default 'Medium',
  created_at timestamp default now()
);

-- Track word stats per word (aggregated)
create table if not exists word_stats (
  id uuid primary key default gen_random_uuid(),
  word_id uuid references words(id) on delete cascade unique,
  views integer default 0,
  correct_count integer default 0,
  wrong_count integer default 0
);

-- User progress (saved session results for logged-in users)
create table if not exists user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  correct_count integer not null,
  total_count integer not null,
  created_at timestamp default now()
);

-- Enable RLS
alter table words enable row level security;
alter table word_stats enable row level security;
alter table user_progress enable row level security;

-- Words: public read
drop policy if exists "Allow public read on words" on words;
create policy "Allow public read on words" on words for select using (true);

-- word_stats: allow select and upsert
drop policy if exists "Allow word_stats select" on word_stats;
create policy "Allow word_stats select" on word_stats for select using (true);
drop policy if exists "Allow word_stats insert" on word_stats;
create policy "Allow word_stats insert" on word_stats for insert with check (true);
drop policy if exists "Allow word_stats update" on word_stats;
create policy "Allow word_stats update" on word_stats for update using (true);

-- user_progress: allow insert and select
drop policy if exists "Allow user_progress insert" on user_progress;
create policy "Allow user_progress insert" on user_progress for insert with check (true);
drop policy if exists "Allow user_progress select" on user_progress;
create policy "Allow user_progress select" on user_progress for select using (true);
