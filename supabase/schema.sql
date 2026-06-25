-- ============================================================
-- EMT 마스터 Supabase Schema
-- Supabase SQL Editor에서 한 번에 실행하세요.
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ──────────────────────────────────────────────────────────
-- 1. users (auth.users와 1:1 연결)
-- ──────────────────────────────────────────────────────────
create table if not exists public.users (
  id              uuid primary key references auth.users(id) on delete cascade,
  nickname        text not null default '익명',
  avatar_url      text,
  exam_date       date,
  level           text check (level in ('1급', '2급')),
  is_public       boolean not null default true,
  premium_until   timestamptz,
  plan_type       text not null default 'free' check (plan_type in ('free', 'basic', 'pro')),
  created_at      timestamptz not null default now()
);

alter table public.users enable row level security;

create policy "users: own row read/write"
  on public.users for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- public 프로필은 누구나 조회 가능
create policy "users: public profiles readable"
  on public.users for select
  using (is_public = true);

-- 신규 회원 자동 프로필 생성 trigger
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.users (id, nickname, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1), '익명'),
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ──────────────────────────────────────────────────────────
-- 2. study_logs (일별 학습 기록)
-- ──────────────────────────────────────────────────────────
create table if not exists public.study_logs (
  id               uuid primary key default uuid_generate_v4(),
  user_id          uuid not null references public.users(id) on delete cascade,
  date             date not null default current_date,
  questions_solved integer not null default 0,
  correct_count    integer not null default 0,
  subject          text,
  duration         integer default 0,  -- seconds
  started_at       timestamptz,
  ended_at         timestamptz,
  created_at       timestamptz not null default now()
);

create index study_logs_user_date on public.study_logs(user_id, date desc);

alter table public.study_logs enable row level security;

create policy "study_logs: own rows"
  on public.study_logs for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ──────────────────────────────────────────────────────────
-- 3. streaks (연속 학습일)
-- ──────────────────────────────────────────────────────────
create table if not exists public.streaks (
  id               uuid primary key default uuid_generate_v4(),
  user_id          uuid not null unique references public.users(id) on delete cascade,
  current_streak   integer not null default 0,
  max_streak       integer not null default 0,
  last_study_date  date
);

alter table public.streaks enable row level security;

create policy "streaks: own row"
  on public.streaks for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ──────────────────────────────────────────────────────────
-- 4. badges (성취 뱃지)
-- ──────────────────────────────────────────────────────────
create table if not exists public.badges (
  id         uuid primary key default uuid_generate_v4(),
  user_id    uuid not null references public.users(id) on delete cascade,
  badge_type text not null,
  earned_at  timestamptz not null default now(),
  unique (user_id, badge_type)
);

alter table public.badges enable row level security;

create policy "badges: own rows"
  on public.badges for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ──────────────────────────────────────────────────────────
-- 5. question_progress (SRS 문제별 진도)
-- ──────────────────────────────────────────────────────────
create table if not exists public.question_progress (
  id               uuid primary key default uuid_generate_v4(),
  user_id          uuid not null references public.users(id) on delete cascade,
  question_id      text not null,
  srs_stage        smallint not null default 0 check (srs_stage between 0 and 4),
  next_review_date date,
  last_answered    timestamptz,
  total_correct    integer not null default 0,
  total_wrong      integer not null default 0,
  unique (user_id, question_id)
);

create index question_progress_review on public.question_progress(user_id, next_review_date);

alter table public.question_progress enable row level security;

create policy "question_progress: own rows"
  on public.question_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ──────────────────────────────────────────────────────────
-- 6. study_presence (실시간 학습 현황)
-- ──────────────────────────────────────────────────────────
create table if not exists public.study_presence (
  id              uuid primary key default uuid_generate_v4(),
  user_id         uuid not null unique references public.users(id) on delete cascade,
  nickname        text not null,
  current_subject text,
  today_duration  integer not null default 0,  -- seconds
  last_seen       timestamptz not null default now(),
  is_online       boolean not null default false
);

alter table public.study_presence enable row level security;

create policy "study_presence: own row write"
  on public.study_presence for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "study_presence: public read"
  on public.study_presence for select
  using (true);

-- ──────────────────────────────────────────────────────────
-- 7. payments (결제 내역)
-- ──────────────────────────────────────────────────────────
create table if not exists public.payments (
  id         uuid primary key default uuid_generate_v4(),
  user_id    uuid not null references public.users(id) on delete cascade,
  amount     integer not null,
  plan_type  text not null check (plan_type in ('basic', 'pro')),
  status     text not null default 'pending' check (status in ('pending', 'paid', 'refunded', 'failed')),
  paid_at    timestamptz,
  created_at timestamptz not null default now()
);

alter table public.payments enable row level security;

create policy "payments: own rows"
  on public.payments for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ──────────────────────────────────────────────────────────
-- 8. posts (커뮤니티 게시글)
-- ──────────────────────────────────────────────────────────
create table if not exists public.posts (
  id         uuid primary key default uuid_generate_v4(),
  user_id    uuid not null references public.users(id) on delete cascade,
  category   text not null default 'general',
  title      text not null,
  content    text not null,
  likes      integer not null default 0,
  created_at timestamptz not null default now()
);

create index posts_category on public.posts(category, created_at desc);

alter table public.posts enable row level security;

create policy "posts: anyone can read"
  on public.posts for select using (true);

create policy "posts: own row write"
  on public.posts for insert
  with check (auth.uid() = user_id);

create policy "posts: own row update/delete"
  on public.posts for update using (auth.uid() = user_id);

create policy "posts: own row delete"
  on public.posts for delete using (auth.uid() = user_id);

-- ──────────────────────────────────────────────────────────
-- 9. comments (댓글)
-- ──────────────────────────────────────────────────────────
create table if not exists public.comments (
  id         uuid primary key default uuid_generate_v4(),
  post_id    uuid not null references public.posts(id) on delete cascade,
  user_id    uuid not null references public.users(id) on delete cascade,
  content    text not null,
  created_at timestamptz not null default now()
);

create index comments_post on public.comments(post_id, created_at);

alter table public.comments enable row level security;

create policy "comments: anyone can read"
  on public.comments for select using (true);

create policy "comments: own row write"
  on public.comments for insert
  with check (auth.uid() = user_id);

create policy "comments: own row delete"
  on public.comments for delete using (auth.uid() = user_id);

-- ──────────────────────────────────────────────────────────
-- 10. groups (스터디 그룹)
-- ──────────────────────────────────────────────────────────
create table if not exists public.groups (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  owner_id    uuid not null references public.users(id) on delete cascade,
  exam_date   date,
  max_members integer not null default 10,
  is_public   boolean not null default true,
  created_at  timestamptz not null default now()
);

alter table public.groups enable row level security;

create policy "groups: public readable"
  on public.groups for select using (is_public = true or auth.uid() = owner_id);

create policy "groups: owner write"
  on public.groups for all using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

-- ──────────────────────────────────────────────────────────
-- 11. group_members (그룹 멤버)
-- ──────────────────────────────────────────────────────────
create table if not exists public.group_members (
  id         uuid primary key default uuid_generate_v4(),
  group_id   uuid not null references public.groups(id) on delete cascade,
  user_id    uuid not null references public.users(id) on delete cascade,
  joined_at  timestamptz not null default now(),
  unique (group_id, user_id)
);

alter table public.group_members enable row level security;

create policy "group_members: member read"
  on public.group_members for select
  using (auth.uid() = user_id);

create policy "group_members: join/leave own"
  on public.group_members for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
