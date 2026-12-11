-- ============================================================================
-- TOKO MALIK INTERVIEW GUIDE — SUPABASE POSTGRES & REALTIME SCHEMA
-- Salin seluruh isi file ini, tempel di Supabase -> SQL Editor -> klik RUN
-- ============================================================================

-- 1. Tabel Pertanyaan & Jawaban Wawancara
create table if not exists public.interview_questions (
  id integer primary key,
  category_id text not null,
  category text not null,
  question text not null,
  input_type text not null default 'text',
  options jsonb not null default '[]'::jsonb,
  target_respondent text default 'Mas Aris',
  selected_option text default '',
  answer text default '',
  notes text default '',
  is_answered boolean not null default false,
  is_bookmarked boolean not null default false,
  needs_follow_up boolean not null default false,
  is_custom boolean not null default false,
  follow_up_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);

-- Pastikan kolom follow_up_data tersedia jika tabel sudah dibuat sebelumnya
alter table public.interview_questions
  add column if not exists follow_up_data jsonb not null default '{}'::jsonb;

-- 2. Tabel Profil / Identitas Wawancara
create table if not exists public.interview_metadata (
  id text primary key default 'toko-malik',
  interviewer_name text default '',
  respondent_name text default 'Mas Aris / Mba',
  respondent_role text default 'Pemilik & Pengelola Toko Malik',
  interview_date text default '',
  location text default 'Toko Malik',
  thesis_title text default 'Perancangan Sistem Informasi Pengadaan, Stok, dan Penjualan Toko Malik',
  updated_at timestamptz default now()
);

-- 3. Aktifkan REPLICA IDENTITY FULL agar event UPDATE/DELETE Realtime lengkap
alter table public.interview_questions replica identity full;
alter table public.interview_metadata replica identity full;

-- 4. Aktifkan Supabase Realtime pada kedua tabel
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and tablename = 'interview_questions'
  ) then
    alter publication supabase_realtime add table public.interview_questions;
  end if;

  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and tablename = 'interview_metadata'
  ) then
    alter publication supabase_realtime add table public.interview_metadata;
  end if;
end $$;

-- 5. Izin akses Data API & Row Level Security (RLS)
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on table public.interview_questions to anon, authenticated;
grant select, insert, update, delete on table public.interview_metadata to anon, authenticated;

alter table public.interview_questions enable row level security;
alter table public.interview_metadata enable row level security;

drop policy if exists "Allow public read questions" on public.interview_questions;
drop policy if exists "Allow public write questions" on public.interview_questions;
drop policy if exists "Allow public update questions" on public.interview_questions;
drop policy if exists "Allow public delete questions" on public.interview_questions;

create policy "Allow public read questions"
  on public.interview_questions for select
  using (true);

create policy "Allow public write questions"
  on public.interview_questions for insert
  with check (true);

create policy "Allow public update questions"
  on public.interview_questions for update
  using (true)
  with check (true);

create policy "Allow public delete questions"
  on public.interview_questions for delete
  using (true);

drop policy if exists "Allow public read metadata" on public.interview_metadata;
drop policy if exists "Allow public write metadata" on public.interview_metadata;
drop policy if exists "Allow public update metadata" on public.interview_metadata;

create policy "Allow public read metadata"
  on public.interview_metadata for select
  using (true);

create policy "Allow public write metadata"
  on public.interview_metadata for insert
  with check (true);

create policy "Allow public update metadata"
  on public.interview_metadata for update
  using (true)
  with check (true);
