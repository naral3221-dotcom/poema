# 🚀 POEMA 개발 실행 가이드

> **용도**: Antigravity(AI Agent)가 단계별로 참조하며 개발을 진행하기 위한 실행안
> **작성 기준**: POEMA-PROJECT-PLAN.md v1.0 + .agent/ 설정 파일 17개
> **업데이트**: 2025-02-05

---

## 📌 사전 준비 (Phase 0)

> 개발 시작 전 반드시 완료해야 할 세팅

### 0-1. .agent/ 폴더 배치

프로젝트 루트(`C:\Lacal_workspace\project\POEMA\`)에 아래 구조로 배치:

```
.agent/
├── skills/
│   ├── landing-page/SKILL.md
│   ├── case-study/SKILL.md
│   ├── service-page/SKILL.md
│   ├── contact-form/SKILL.md    ← 별도 생성 필요 (아래 참조)
│   ├── i18n/SKILL.md
│   └── seo/SKILL.md
├── rules/
│   ├── brand-voice.md
│   ├── code-convention.md
│   ├── security.md
│   ├── react-component.md
│   └── api-route.md
└── workflows/
    ├── new-page.md
    ├── new-component.md
    ├── new-case-study.md
    ├── pre-deploy.md
    ├── pr-ready.md
    └── add-i18n.md
```

**⚠️ 누락 파일 확인**: 기획안에는 `contact-form` Skill이 있지만 현재 파일이 없음. Phase 2에서 견적 폼 개발 전에 생성 필요.

### 0-2. Git 초기 커밋

```bash
cd C:\Lacal_workspace\project\POEMA
git add .agent/
git commit -m "chore: add .agent/ configuration (skills, rules, workflows)"
git push origin main
```

### 0-3. 상시 적용 Rules (모든 Phase에서)

| Rule | 파일 | 적용 범위 |
|------|------|-----------|
| 브랜드 보이스 | `rules/brand-voice.md` | 모든 사용자 노출 텍스트 |
| 코딩 컨벤션 | `rules/code-convention.md` | 모든 코드 파일 |
| 보안 | `rules/security.md` | 모든 코드 파일 |

> **Antigravity 참조 방법**: 코드 작성 시 항상 위 3개 Rules를 컨텍스트로 포함할 것.

---

## Phase 1: 프로젝트 초기화 + 기본 레이아웃 (Day 1~3)

### 목표
Next.js 프로젝트 세팅, 다국어 구조, 공통 레이아웃(헤더/푸터) 완성

### 참조 파일
| 종류 | 파일 | 용도 |
|------|------|------|
| Skill | `skills/i18n/SKILL.md` | next-intl 설정, 로케일 라우팅, 번역 파일 구조 |
| Rule | `rules/code-convention.md` | 폴더 구조, 네이밍, import 순서 |
| Rule | `rules/react-component.md` | 컴포넌트 구조, 반응형 기준 |

### 작업 목록

**1-1. Next.js 프로젝트 생성**
```bash
npx create-next-app@latest . --typescript --tailwind --app --src-dir
```

**1-2. 핵심 패키지 설치**
```bash
npm install next-intl framer-motion react-hook-form zod @hookform/resolvers
npm install clsx tailwind-merge
npm install -D @types/node
```

**1-3. 다국어(i18n) 설정**
→ `skills/i18n/SKILL.md` 의 "핵심 설정 파일" 섹션 그대로 따르기:
- `src/i18n.config.ts` 생성
- `src/middleware.ts` 생성
- `src/messages/ko.json`, `src/messages/en.json` 초기 구조 생성

**1-4. 공통 유틸리티**
- `src/lib/utils.ts` — `cn()` 함수 (`code-convention.md` 참조)
- `src/lib/fonts.ts` — Pretendard + Inter 폰트 설정

**1-5. 컬러/디자인 토큰**
`tailwind.config.ts`에 기획안 컬러 시스템 적용:
```
Primary: #1a1a2e / Accent: #4a90d9 / Background: #fafafa / Text: #2d2d2d
```

**1-6. 공통 레이아웃 컴포넌트**
→ Workflow `/new-component` 패턴으로 생성:
- `src/components/layout/Header.tsx` — 네비게이션 + 언어 전환
- `src/components/layout/Footer.tsx` — 연락처, SNS, 저작권
- `src/components/ui/Button.tsx` — Primary / Ghost / Outline variants
- `src/app/[locale]/layout.tsx` — 로케일별 루트 레이아웃

**1-7. 다국어 키 추가**
→ Workflow `/add-i18n` 패턴으로:
- `common.nav` (홈, 서비스, 포트폴리오, 견적 요청)
- `common.cta` (견적 요청하기, 포트폴리오 보기, 카카오톡 상담)
- `common.footer` (저작권 등)

### 완료 기준
- [ ] `npm run dev` 정상 동작
- [ ] `/ko`, `/en` 라우팅 동작
- [ ] 헤더/푸터 한영 전환 동작
- [ ] 모바일/데스크톱 반응형 확인

---

## Phase 2: 랜딩페이지 (Day 4~7)

### 목표
메인 랜딩페이지 6개 섹션 완성. 전환(견적 요청) 흐름 구축.

### 참조 파일
| 종류 | 파일 | 용도 |
|------|------|------|
| **Skill** | **`skills/landing-page/SKILL.md`** | 섹션 구성, 디자인 원칙, 코드 패턴, 파일 구조 전부 |
| Rule | `rules/brand-voice.md` | CTA 문구 패턴, 금지/권장 표현 |
| Rule | `rules/react-component.md` | 애니메이션(Framer Motion), 반응형 기준, 접근성 |
| Workflow | `workflows/new-component.md` | 각 섹션 컴포넌트 생성 절차 |
| Workflow | `workflows/add-i18n.md` | 섹션별 번역 키 추가 |

### 작업 목록 (landing-page SKILL.md의 섹션 순서 그대로)

**2-1. 히어로 섹션** (`HeroSection.tsx`)
- 메인 헤드라인 + 서브카피 + CTA 2개
- Framer Motion fade-in 애니메이션
- 모바일: 텍스트 가독성 우선
- i18n 키: `home.hero.title`, `home.hero.subtitle`, `home.hero.cta_quote`, `home.hero.cta_portfolio`

**2-2. 서비스 하이라이트** (`ServiceHighlight.tsx` + `ServiceCard.tsx`)
- 3컬럼 카드 (웹사이트 / 이커머스 / 마케팅)
- 호버: 그림자 + 2px 상승
- i18n 키: `home.services.*`

**2-3. 포트폴리오 프리뷰** (`PortfolioPreview.tsx`)
- 대표 작업물 3~4개 카드
- 호버: 오버레이 fade-in
- 하단 "전체 포트폴리오 보기" 링크
- i18n 키: `home.portfolio.*`

**2-4. 프로세스 소개** (`ProcessSteps.tsx`)
- 4단계: 상담 → 기획 → 개발 → 런칭
- 데스크톱: 수평 / 모바일: 수직
- i18n 키: `home.process.*`

**2-5. 수치 실적** (`StatsCounter.tsx`)
- 4개 카운터 (스크롤 트리거 애니메이션)
- react-intersection-observer 사용
- i18n 키: `home.stats.*`

**2-6. CTA 섹션** (`CTASection.tsx`)
- 배경 딥 네이비 + 화이트 텍스트
- 견적 요청 버튼 + 카카오톡 상담 버튼
- i18n 키: `home.cta.*`

**2-7. 공유 컴포넌트** (`SectionHeader.tsx`)
- 섹션 제목 + 서브카피 재사용 컴포넌트

### 파일 구조 (landing-page SKILL.md 참조)
```
src/components/landing/
├── HeroSection.tsx
├── ServiceHighlight.tsx
├── ServiceCard.tsx
├── PortfolioPreview.tsx
├── ProcessSteps.tsx
├── StatsCounter.tsx
├── CTASection.tsx
└── shared/SectionHeader.tsx
```

### 완료 기준
- [ ] 6개 섹션 모두 렌더링
- [ ] 모든 텍스트 i18n 키 사용 (하드코딩 0)
- [ ] 한/영 전환 시 모든 텍스트 변경
- [ ] 모바일/태블릿/데스크톱 반응형
- [ ] CTA 버튼 → /contact 연결
- [ ] Lighthouse Performance 90+

---

## Phase 3: 서비스 페이지 (Day 8~10)

### 목표
3개 서비스 상세 페이지 완성 (웹사이트, 이커머스, 마케팅)

### 참조 파일
| 종류 | 파일 | 용도 |
|------|------|------|
| **Skill** | **`skills/service-page/SKILL.md`** | 서비스별 메시지, 페이지 구조, 파일 구조 |
| Skill | `skills/landing-page/SKILL.md` | 디자인 원칙, 컬러 시스템 (일관성) |
| Rule | `rules/brand-voice.md` | 각 서비스 설명 문체 |
| Workflow | `workflows/new-page.md` | 새 페이지 생성 절차 (라우트 + 메타데이터 + i18n) |
| Workflow | `workflows/new-component.md` | 섹션 컴포넌트 생성 |

### 작업 목록

**3-1. 서비스 목록 페이지** (`/services`)
→ Workflow `/new-page` 실행
- 3개 서비스 카드 → 각 상세 페이지 링크

**3-2. 웹사이트 제작 페이지** (`/services/web`)
→ Workflow `/new-page` 실행
- service-page SKILL.md의 공통 구조 7개 섹션 적용
- 핵심 메시지: "비즈니스의 첫인상을 만듭니다"

**3-3. 이커머스 페이지** (`/services/ecommerce`)
→ 같은 패턴
- 핵심 메시지: "팔리는 쇼핑몰을 만듭니다"

**3-4. 마케팅 페이지** (`/services/marketing`)
→ 같은 패턴
- 핵심 메시지: "만든 사이트에 고객을 데려옵니다"

### 각 서비스 페이지 공통 섹션 (service-page SKILL.md)
1. 히어로 (배경 + 제목 + 설명)
2. "이런 분께 추천합니다" (체크리스트)
3. 포함 사항 (아이콘 + 항목 + 설명)
4. 진행 프로세스 (스텝)
5. 관련 포트폴리오 (2~3개) ← Phase 4 후 연결
6. FAQ (아코디언, 최소 3개)
7. CTA (견적 요청 → 서비스 유형 자동 선택)

### 파일 구조 (service-page SKILL.md 참조)
```
src/app/[locale]/services/
├── page.tsx
├── web/page.tsx
├── ecommerce/page.tsx
└── marketing/page.tsx

src/components/services/
├── ServiceHero.tsx
├── TargetAudience.tsx
├── IncludesList.tsx
├── ServiceProcess.tsx
├── RelatedPortfolio.tsx
└── ServiceFAQ.tsx
```

### 완료 기준
- [ ] 3개 서비스 페이지 접근 가능
- [ ] FAQ 아코디언 동작
- [ ] CTA → /contact?type=web 등 쿼리 파라미터 연결
- [ ] 다국어 완전 대응
- [ ] 반응형 확인

---

## Phase 4: 포트폴리오 / 케이스 스터디 (Day 11~14)

### 목표
포트폴리오 목록 + 상세 페이지, 케이스 스터디 데이터 5개 이상

### 참조 파일
| 종류 | 파일 | 용도 |
|------|------|------|
| **Skill** | **`skills/case-study/SKILL.md`** | 데이터 모델, 카테고리별 필수 요소, 상세 페이지 구조, 파일 구조 전부 |
| Rule | `rules/brand-voice.md` | 성과 수치 표현 방식 |
| Rule | `rules/react-component.md` | 카드/갤러리 컴포넌트 패턴 |
| Workflow | `workflows/new-case-study.md` | 케이스 스터디 추가 절차 (데이터 → 이미지 → 다국어 → 확인) |
| Workflow | `workflows/new-page.md` | 목록/상세 페이지 생성 |

### 작업 목록

**4-1. 데이터 구조 세팅**
- `src/data/case-studies/index.ts` — 전체 목록 export
- case-study SKILL.md의 `CaseStudy` interface 그대로 사용
- 더미 데이터 5개 생성 (web 2개, ecommerce 2개, marketing 1개)

**4-2. 목록 페이지** (`/portfolio`)
→ Workflow `/new-page` 실행
- 카테고리 필터 (전체/웹/이커머스/마케팅)
- URL 쿼리 동기화 (`/portfolio?category=web`)
- 그리드: 2컬럼 (모바일 1컬럼)
- 카드: 썸네일 + 뱃지 + 제목 + 태그 + 성과 한 줄

**4-3. 상세 페이지** (`/portfolio/[slug]`)
→ case-study SKILL.md의 "상세 페이지 구조" 9개 섹션 그대로:
1. 헤더 (카테고리 뱃지 + 제목 + 태그 + 대표 이미지)
2. 프로젝트 정보 바 (산업/기간/기술 스택)
3. 개요
4. 문제 정의
5. 해결 과정
6. 성과 (Before → After 카운터 카드)
7. 이미지 갤러리
8. 클라이언트 후기 (선택)
9. CTA ("비슷한 프로젝트를 계획 중이신가요?")

**4-4. 컴포넌트 생성**
→ Workflow `/new-component` 반복:
- `CaseStudyCard.tsx`
- `CaseStudyDetail.tsx`
- `ResultCard.tsx`
- `FilterTabs.tsx`
- `ImageGallery.tsx`

**4-5. 이미지 준비**
- `public/portfolio/{slug}/thumbnail.webp` (1200x630)
- `public/portfolio/{slug}/detail-{n}.webp` (1400x auto)
- 플레이스홀더 이미지로 먼저 세팅

### 파일 구조 (case-study SKILL.md 참조)
```
src/app/[locale]/portfolio/
├── page.tsx
└── [slug]/page.tsx

src/components/portfolio/
├── CaseStudyCard.tsx
├── CaseStudyDetail.tsx
├── ResultCard.tsx
├── FilterTabs.tsx
└── ImageGallery.tsx

src/data/case-studies/
├── index.ts
├── project-a.ts
├── project-b.ts
└── ...
```

### 완료 기준
- [ ] 목록 페이지 필터 동작
- [ ] 상세 페이지 9개 섹션 렌더링
- [ ] 성과 수치 최소 2개/케이스
- [ ] 이미지 최소 3장/케이스
- [ ] 다국어 전체 대응
- [ ] 반응형 확인
- [ ] 하단 CTA → /contact 연결

---

## Phase 5: 견적 요청 + 카카오톡 (Day 15~17)

### 목표
견적 요청 폼, Supabase 연동, 카카오톡 상담 링크

### 참조 파일
| 종류 | 파일 | 용도 |
|------|------|------|
| **Skill** | **`skills/contact-form/SKILL.md`** | ⚠️ 생성 필요 — 아래 "보완 사항" 참조 |
| Rule | `rules/security.md` | 환경변수, 입력 검증, Supabase RLS, 에러 처리 |
| Rule | `rules/api-route.md` | API Route 표준 구조 (Zod 검증 + try-catch) |
| Skill | `skills/seo/SKILL.md` | 메타태그 (contact 페이지용) |
| Workflow | `workflows/new-page.md` | /contact 페이지 생성 |

### 작업 목록

**5-1. contact-form SKILL.md 생성** (누락 파일)
기획안 Section 6 "견적 요청 폼 상세"를 기반으로 Skill 파일 작성:
- 폼 필드 (이름, 이메일, 연락처, 회사명, 유형, 예산, 일정, 설명, 레퍼런스 URL)
- Zod 스키마
- Supabase leads 테이블 구조
- 제출 후 흐름 (저장 → 이메일 알림 → 확인 화면)

**5-2. Supabase 세팅**
- 프로젝트 생성 (이미 있으면 스킵)
- `leads` 테이블 생성
- RLS 설정 (`security.md` 참조): anon INSERT만 허용
- `.env.local`에 키 설정, `.env.example` 유지

**5-3. 견적 요청 페이지** (`/contact`)
→ Workflow `/new-page` 실행
- React Hook Form + Zod 클라이언트 검증
- 서비스 페이지에서 넘어올 때 유형 자동 선택 (`?type=web`)

**5-4. API Route** (`/api/leads`)
→ `rules/api-route.md` 표준 구조 그대로:
- Zod 서버 재검증 (클라이언트 검증 신뢰 X)
- Supabase INSERT
- 에러 핸들링 (상세 에러 클라이언트 노출 금지)
- Honeypot 필드 또는 시간 기반 스팸 체크

**5-5. 이메일 알림**
- Supabase Edge Function 또는 Resend/SendGrid
- 운영자에게 새 리드 알림

**5-6. 카카오톡 연동**
- 오픈채팅 링크 버튼
- CTA 섹션에 카카오톡 상담 버튼 추가

**5-7. 제출 확인 UI**
- 성공 화면: "접수가 완료되었습니다" + 카카오톡 안내
- 에러 화면: 일반 에러 메시지

### 완료 기준
- [ ] 폼 유효성 검증 동작 (클라이언트 + 서버)
- [ ] Supabase에 데이터 저장 확인
- [ ] RLS 적용 확인 (anon SELECT 불가)
- [ ] 이메일 알림 수신
- [ ] 카카오톡 링크 동작
- [ ] 서비스 페이지에서 유형 자동 선택 동작
- [ ] 다국어 대응 (폼 레이블, 에러 메시지, 확인 화면)

---

## Phase 6: SEO + 성능 최적화 (Day 18~19)

### 목표
Lighthouse 90+, 메타태그/OG/구조화 데이터/sitemap 완성

### 참조 파일
| 종류 | 파일 | 용도 |
|------|------|------|
| **Skill** | **`skills/seo/SKILL.md`** | 메타태그, OG, 구조화 데이터, sitemap, 성능 목표 전부 |
| Skill | `skills/i18n/SKILL.md` | 다국어 메타태그, alternate URL |
| Rule | `rules/code-convention.md` | 이미지 최적화 패턴 |

### 작업 목록

**6-1. 페이지별 메타데이터**
→ seo SKILL.md "다국어 메타태그" 패턴 적용:
- 모든 페이지에 `generateMetadata` 함수
- `alternates.languages` 설정 (ko/en)
- 메타 타이틀/설명 i18n 키

**6-2. OG 이미지**
- `public/og/home.png` (1200x630)
- `public/og/services.png`
- `public/og/portfolio.png`
- `public/og/contact.png`

**6-3. 구조화 데이터 (JSON-LD)**
→ seo SKILL.md 참조:
- Organization 스키마 (전체)
- CreativeWork 스키마 (케이스 스터디)

**6-4. sitemap.xml + robots.txt**
→ seo SKILL.md "sitemap (자동 생성)" 코드 그대로:
- `src/app/sitemap.ts`
- `src/app/robots.ts`

**6-5. 성능 최적화**
→ seo SKILL.md "성능 최적화 체크리스트":
- [ ] next/image + WebP + lazy loading
- [ ] next/font + font-display: swap
- [ ] dynamic import (큰 컴포넌트)
- [ ] ISR 또는 static generation

**6-6. 추가 트래킹**
- Google Analytics / GTM 연동
- 개인정보처리방침 페이지 추가

### 완료 기준
- [ ] 모든 페이지 Lighthouse Performance 90+
- [ ] LCP < 2.5s, FID < 100ms, CLS < 0.1
- [ ] OG 이미지 미리보기 정상 (카톡/슬랙 공유 테스트)
- [ ] Google Search Console에 sitemap 제출 가능

---

## Phase 7: 최종 점검 + 배포 (Day 20~21)

### 목표
전체 QA, 버그 수정, Vercel 배포

### 참조 파일
| 종류 | 파일 | 용도 |
|------|------|------|
| **Workflow** | **`workflows/pre-deploy.md`** | 배포 전 9단계 체크리스트 전부 |
| **Workflow** | **`workflows/pr-ready.md`** | PR 생성 절차 |
| Rule | `rules/security.md` | 환경 변수 최종 확인 |

### 작업 목록

**7-1. pre-deploy 워크플로우 실행**
→ `workflows/pre-deploy.md` 9단계 순서대로:
1. Git 상태 확인 (커밋 안 된 변경사항 없음)
2. `npm run lint` — 에러 0개
3. `tsc --noEmit` — 타입 에러 0개
4. `npm run build` — 빌드 성공
5. 다국어 확인 (누락 키 없음, ko/en 모든 페이지 접근)
6. 반응형 확인 (주요 페이지 모바일/데스크톱)
7. Lighthouse 확인 (Performance 90+)
8. 환경 변수 확인 (프로덕션 설정, 시크릿 노출 없음)
9. 결과 보고

**7-2. 크로스 브라우저 테스트**
- Chrome, Safari, Firefox, Edge
- iOS Safari, Android Chrome

**7-3. Vercel 배포**
- Vercel 프로젝트 연결
- 환경 변수 설정
- 프로덕션 배포
- 커스텀 도메인 연결 (있으면)

**7-4. 배포 후 확인**
- 모든 페이지 접근 가능
- 견적 폼 실제 제출 테스트
- 이메일 알림 수신 확인
- OG 이미지 미리보기 확인

### 완료 기준
- [ ] pre-deploy 9단계 전부 통과
- [ ] Vercel 프로덕션 배포 완료
- [ ] 실제 견적 폼 제출 → Supabase 저장 → 이메일 수신 확인
- [ ] 라이브 URL로 OG 미리보기 정상

---

## 📋 보완 사항

### 누락 파일: contact-form SKILL.md

기획안에 `contact-form` Skill이 명시되어 있지만, 현재 파일이 생성되지 않았습니다. Phase 5 시작 전에 아래 내용으로 생성이 필요합니다:

**위치**: `.agent/skills/contact-form/SKILL.md`

**포함해야 할 내용**:
- 기획안 Section 6의 폼 필드 구성
- Zod 스키마 (클라이언트 + 서버)
- Supabase leads 테이블 DDL
- 제출 후 처리 흐름
- 스팸 방지 전략 (Honeypot, 시간 기반)
- 확인 화면 UI
- 다국어 처리 (폼 레이블, 에러 메시지, placeholder)
- 접근성 (label + input 연결, aria 속성)
- CTA 문구 (`brand-voice.md` 참조)

> Antigravity에게: Phase 5 시작 시 이 SKILL.md를 먼저 생성한 후 작업 진행할 것.

---

## 🔁 Phase별 요약 매트릭스

| Phase | 기간 | 핵심 Skill | 핵심 Workflow | 핵심 Rule |
|-------|------|-----------|--------------|-----------|
| **0** | 준비 | — | — | 전체 Rules 확인 |
| **1** | Day 1~3 | `i18n` | `/new-component` | `code-convention` |
| **2** | Day 4~7 | `landing-page` | `/new-component`, `/add-i18n` | `brand-voice`, `react-component` |
| **3** | Day 8~10 | `service-page` | `/new-page`, `/new-component` | `brand-voice` |
| **4** | Day 11~14 | `case-study` | `/new-case-study`, `/new-page` | `brand-voice` |
| **5** | Day 15~17 | `contact-form` (생성필요) | `/new-page` | `security`, `api-route` |
| **6** | Day 18~19 | `seo` | `/add-i18n` | `code-convention` |
| **7** | Day 20~21 | — | `/pre-deploy`, `/pr-ready` | `security` |

---

## 💡 Antigravity 사용 팁

1. **새 페이지를 만들 때**: 항상 `/new-page` 워크플로우부터 시작
2. **새 컴포넌트를 만들 때**: `/new-component` 워크플로우 실행
3. **텍스트를 추가할 때**: `/add-i18n` 으로 ko/en 동시 추가
4. **케이스 스터디 추가**: `/new-case-study` 워크플로우 (9단계)
5. **배포 전**: `/pre-deploy` 워크플로우 필수 실행
6. **PR 생성**: `/pr-ready` 워크플로우
7. **코드 작성 시**: `rules/` 폴더의 5개 Rule은 상시 참조

---

*실행 가이드 버전: v1.0*
*기준 문서: POEMA-PROJECT-PLAN.md v1.0*
*최종 수정일: 2025-02-05*
