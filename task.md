# Task: 웹 기반 전화번호 관리 시스템 구현

## Phase 1 — 프로젝트 초기 설정

- [ ] **T1-1** Next.js 프로젝트 생성  
  `npx create-next-app@latest sad-phonebook --typescript --tailwind --app`

- [ ] **T1-2** Supabase 클라이언트 패키지 설치  
  `npm install @supabase/supabase-js`

- [ ] **T1-3** 환경 변수 파일 설정  
  `.env.local` 에 `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` 추가

- [ ] **T1-4** Supabase 클라이언트 유틸 파일 생성  
  `lib/supabase.ts` — createClient 인스턴스 export

---

## Phase 2 — Supabase 데이터베이스 설정

- [ ] **T2-1** Supabase 프로젝트 생성 (supabase.com 대시보드)

- [ ] **T2-2** `contacts` 테이블 생성  
  ```sql
  create table contacts (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    phone text not null,
    created_at timestamptz default now()
  );
  ```

- [ ] **T2-3** RLS(Row Level Security) 정책 설정  
  인증 없이 전체 읽기·쓰기·수정·삭제 허용 (public access)

---

## Phase 3 — 프론트엔드 구현

- [ ] **T3-1** 타입 정의  
  `types/contact.ts` — `Contact` 인터페이스 (`id`, `name`, `phone`, `created_at`)

- [ ] **T3-2** 연락처 목록 조회 기능  
  - Supabase에서 `contacts` 전체 SELECT
  - 테이블 형태로 렌더링 (이름 / 전화번호 / 수정 / 삭제 컬럼)

- [ ] **T3-3** 연락처 추가 폼  
  - 이름, 전화번호 input + 저장 버튼
  - 빈 값 제출 방지 (클라이언트 유효성 검사)
  - 저장 후 목록 자동 갱신

- [ ] **T3-4** 연락처 인라인 수정  
  - 수정 버튼 클릭 시 해당 행을 input으로 전환
  - 저장 버튼 → DB UPDATE 후 목록 갱신
  - 취소 버튼 → 원래 값으로 복원

- [ ] **T3-5** 연락처 삭제  
  - 삭제 버튼 클릭 시 `window.confirm` 확인
  - 확인 시 DB DELETE 후 목록 갱신

- [ ] **T3-6** 반응형 레이아웃 적용  
  - 모바일에서 테이블 스크롤 또는 카드 레이아웃 대응

---

## Phase 4 — 배포

- [ ] **T4-1** GitHub 저장소 생성 후 코드 push

- [ ] **T4-2** Vercel 프로젝트 연결  
  - GitHub 저장소 import
  - 환경 변수(`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) 등록

- [ ] **T4-3** 배포 후 동작 확인  
  - 추가 / 수정 / 삭제 전체 기능 smoke test

---

## 파일 구조 (최종)

```
sad-phonebook/
├── app/
│   ├── page.tsx          # 메인 페이지 (목록 + 추가 폼)
│   └── layout.tsx
├── components/
│   ├── ContactForm.tsx   # 추가 폼
│   └── ContactTable.tsx  # 목록 테이블 (수정/삭제 포함)
├── lib/
│   └── supabase.ts       # Supabase 클라이언트
├── types/
│   └── contact.ts        # Contact 타입
└── .env.local
```
