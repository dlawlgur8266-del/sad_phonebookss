-- 1. contacts 테이블 생성
create table contacts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  created_at timestamptz default now()
);

-- 2. RLS 활성화
alter table contacts enable row level security;

-- 3. 로그인 없이 전체 접근 허용 (public)
create policy "public select" on contacts for select using (true);
create policy "public insert" on contacts for insert with check (true);
create policy "public update" on contacts for update using (true);
create policy "public delete" on contacts for delete using (true);
