# 📊 POEMA 구현 진행 현황

> **프로젝트**: POEMA — 비즈니스를 완성하는 개발 파트너
> **시작일**: 2025-02-05
> **기준 문서**: POEMA-PROJECT-PLAN.md v1.0, POEMA-EXECUTION-GUIDE.md v1.0
> **규칙**: 이 파일은 `.agent/rules/progress-tracking.md`에 의해 자동 업데이트됨

---

## 📍 현재 상태

| 항목 | 값 |
|------|-----|
| **현재 Phase** | Phase 0 (사전 준비) |
| **전체 진행률** | 0 / 7 Phases |
| **마지막 업데이트** | — |
| **다음 할 일** | .agent/ 폴더 배치 + Git 초기 커밋 |
| **블로커** | 없음 |

---

## Phase 0: 사전 준비

- [ ] `.agent/skills/` 폴더 생성 및 6개 Skill 배치
  - [ ] `landing-page/SKILL.md`
  - [ ] `case-study/SKILL.md`
  - [ ] `service-page/SKILL.md`
  - [ ] `contact-form/SKILL.md` ⚠️ 신규 작성 필요
  - [ ] `i18n/SKILL.md`
  - [ ] `seo/SKILL.md`
- [ ] `.agent/rules/` 폴더 생성 및 6개 Rule 배치
  - [ ] `brand-voice.md`
  - [ ] `code-convention.md`
  - [ ] `security.md`
  - [ ] `react-component.md`
  - [ ] `api-route.md`
  - [ ] `progress-tracking.md` (이 파일의 자동 업데이트 규칙)
- [ ] `.agent/workflows/` 폴더 생성 및 6개 Workflow 배치
  - [ ] `new-page.md`
  - [ ] `new-component.md`
  - [ ] `new-case-study.md`
  - [ ] `pre-deploy.md`
  - [ ] `pr-ready.md`
  - [ ] `add-i18n.md`
- [ ] `IMPLEMENTATION.md` 프로젝트 루트에 배치
- [ ] Git 초기 커밋 및 push

---

## Phase 1: 프로젝트 초기화 + 기본 레이아웃 (Day 1~3)

> 참조: `skills/i18n/SKILL.md`, `rules/code-convention.md`, `rules/react-component.md`

### 프로젝트 세팅
- [ ] Next.js 프로젝트 생성 (App Router + TypeScript + Tailwind)
- [ ] 핵심 패키지 설치 (next-intl, framer-motion, react-hook-form, zod 등)
- [ ] `src/lib/utils.ts` — cn() 유틸 함수
- [ ] `src/lib/fonts.ts` — Pretendard + Inter 폰트 설정
- [ ] `tailwind.config.ts` — POEMA 컬러 시스템 적용

### 다국어 설정
- [ ] `src/i18n.config.ts` 생성
- [ ] `src/middleware.ts` 생성
- [ ] `src/messages/ko.json` 초기 구조
- [ ] `src/messages/en.json` 초기 구조
- [ ] `/ko`, `/en` 라우팅 동작 확인

### 공통 레이아웃
- [ ] `src/components/layout/Header.tsx` (네비게이션 + 언어 전환)
- [ ] `src/components/layout/Footer.tsx` (연락처, SNS, 저작권)
- [ ] `src/components/ui/Button.tsx` (Primary / Ghost / Outline)
- [ ] `src/app/[locale]/layout.tsx` (로케일 루트 레이아웃)

### 다국어 키
- [ ] `common.nav` 키 (홈, 서비스, 포트폴리오, 견적 요청)
- [ ] `common.cta` 키 (견적 요청하기, 포트폴리오 보기, 카카오톡 상담)
- [ ] `common.footer` 키 (저작권 등)

### Phase 1 완료 기준
- [ ] `npm run dev` 정상 동작
- [ ] 한/영 라우팅 동작
- [ ] 헤더/푸터 한영 전환 동작
- [ ] 모바일/데스크톱 반응형 확인

---

## Phase 2: 랜딩페이지 (Day 4~7)

> 참조: `skills/landing-page/SKILL.md`, `rules/brand-voice.md`, `rules/react-component.md`

### 섹션 컴포넌트
- [ ] `src/components/landing/HeroSection.tsx`
- [ ] `src/components/landing/ServiceHighlight.tsx` + `ServiceCard.tsx`
- [ ] `src/components/landing/PortfolioPreview.tsx`
- [ ] `src/components/landing/ProcessSteps.tsx`
- [ ] `src/components/landing/StatsCounter.tsx`
- [ ] `src/components/landing/CTASection.tsx`
- [ ] `src/components/landing/shared/SectionHeader.tsx`

### 홈 페이지
- [ ] `src/app/[locale]/page.tsx` — 6개 섹션 조합

### 다국어 키
- [ ] `home.hero.*` 키
- [ ] `home.services.*` 키
- [ ] `home.portfolio.*` 키
- [ ] `home.process.*` 키
- [ ] `home.stats.*` 키
- [ ] `home.cta.*` 키

### Phase 2 완료 기준
- [ ] 6개 섹션 모두 렌더링
- [ ] 모든 텍스트 i18n 키 사용 (하드코딩 0)
- [ ] 한/영 전환 시 모든 텍스트 변경
- [ ] 모바일/태블릿/데스크톱 반응형
- [ ] CTA → /contact 연결
- [ ] Lighthouse Performance 90+

---

## Phase 3: 서비스 페이지 (Day 8~10)

> 참조: `skills/service-page/SKILL.md`, `rules/brand-voice.md`, `workflows/new-page.md`

### 페이지
- [ ] `src/app/[locale]/services/page.tsx` — 서비스 목록
- [ ] `src/app/[locale]/services/web/page.tsx` — 웹사이트 제작
- [ ] `src/app/[locale]/services/ecommerce/page.tsx` — 이커머스
- [ ] `src/app/[locale]/services/marketing/page.tsx` — 마케팅

### 컴포넌트
- [ ] `src/components/services/ServiceHero.tsx`
- [ ] `src/components/services/TargetAudience.tsx`
- [ ] `src/components/services/IncludesList.tsx`
- [ ] `src/components/services/ServiceProcess.tsx`
- [ ] `src/components/services/RelatedPortfolio.tsx`
- [ ] `src/components/services/ServiceFAQ.tsx`

### 다국어 키
- [ ] `services.web.*` 키
- [ ] `services.ecommerce.*` 키
- [ ] `services.marketing.*` 키
- [ ] FAQ 콘텐츠 (서비스별 최소 3개)

### Phase 3 완료 기준
- [ ] 3개 서비스 페이지 접근 가능
- [ ] FAQ 아코디언 동작
- [ ] CTA → /contact?type={서비스} 쿼리 연결
- [ ] 다국어 완전 대응
- [ ] 반응형 확인

---

## Phase 4: 포트폴리오 / 케이스 스터디 (Day 11~14)

> 참조: `skills/case-study/SKILL.md`, `workflows/new-case-study.md`, `workflows/new-page.md`

### 데이터
- [ ] `src/data/case-studies/index.ts` — 전체 목록 export
- [ ] CaseStudy interface 정의
- [ ] 더미 데이터 5개 생성
  - [ ] web 카테고리 #1
  - [ ] web 카테고리 #2
  - [ ] ecommerce 카테고리 #1
  - [ ] ecommerce 카테고리 #2
  - [ ] marketing 카테고리 #1

### 페이지
- [ ] `src/app/[locale]/portfolio/page.tsx` — 목록 (필터 포함)
- [ ] `src/app/[locale]/portfolio/[slug]/page.tsx` — 상세

### 컴포넌트
- [ ] `src/components/portfolio/CaseStudyCard.tsx`
- [ ] `src/components/portfolio/CaseStudyDetail.tsx`
- [ ] `src/components/portfolio/ResultCard.tsx`
- [ ] `src/components/portfolio/FilterTabs.tsx`
- [ ] `src/components/portfolio/ImageGallery.tsx`

### 이미지
- [ ] 플레이스홀더 이미지 세팅 (`public/portfolio/`)
- [ ] 썸네일 (1200x630 WebP) × 5
- [ ] 상세 이미지 (1400x auto WebP) × 15+

### 다국어 키
- [ ] 포트폴리오 목록 UI 키
- [ ] 필터 라벨 키
- [ ] 케이스 스터디 콘텐츠 (한/영 각 5개)

### Phase 4 완료 기준
- [ ] 목록 필터 동작 (URL 쿼리 동기화)
- [ ] 상세 페이지 9개 섹션 렌더링
- [ ] 성과 수치 최소 2개/케이스
- [ ] 이미지 최소 3장/케이스
- [ ] 다국어 전체 대응
- [ ] 하단 CTA → /contact 연결

---

## Phase 5: 견적 요청 + 카카오톡 (Day 15~17)

> 참조: `skills/contact-form/SKILL.md` (생성 필요), `rules/security.md`, `rules/api-route.md`

### 사전 작업
- [ ] `contact-form/SKILL.md` 생성

### Supabase
- [ ] Supabase 프로젝트 생성/연결
- [ ] `leads` 테이블 생성
- [ ] RLS 설정 (anon INSERT만 허용)
- [ ] `.env.local` 키 설정
- [ ] `.env.example` 유지 (값 없이 키만)

### 페이지 & API
- [ ] `src/app/[locale]/contact/page.tsx` — 견적 요청 폼
- [ ] `src/app/api/leads/route.ts` — API Route (Zod 검증)
- [ ] React Hook Form + Zod 클라이언트 검증
- [ ] 서비스 페이지에서 유형 자동 선택 (`?type=web`)
- [ ] Honeypot / 스팸 방지

### 이메일 & 카카오톡
- [ ] 이메일 알림 설정 (Resend / SendGrid / Supabase Edge Function)
- [ ] 카카오톡 오픈채팅 링크 연동

### UI
- [ ] 제출 성공 화면
- [ ] 에러 처리 화면
- [ ] 폼 로딩 상태

### 다국어 키
- [ ] 폼 레이블 (한/영)
- [ ] 에러 메시지 (한/영)
- [ ] placeholder 텍스트 (한/영)
- [ ] 확인 화면 텍스트 (한/영)

### Phase 5 완료 기준
- [ ] 폼 유효성 검증 동작 (클라이언트 + 서버)
- [ ] Supabase 데이터 저장 확인
- [ ] RLS 확인 (anon SELECT 불가)
- [ ] 이메일 알림 수신
- [ ] 카카오톡 링크 동작
- [ ] 서비스 → 견적 유형 자동 선택 동작
- [ ] 다국어 대응

---

## Phase 6: SEO + 성능 최적화 (Day 18~19)

> 참조: `skills/seo/SKILL.md`, `skills/i18n/SKILL.md`

### 메타데이터
- [ ] 모든 페이지 `generateMetadata` 함수 적용
- [ ] `alternates.languages` 설정 (ko/en)
- [ ] 메타 타이틀/설명 i18n 키 (metadata 네임스페이스)

### OG 이미지
- [ ] `public/og/home.png` (1200x630)
- [ ] `public/og/services.png`
- [ ] `public/og/portfolio.png`
- [ ] `public/og/contact.png`

### 구조화 데이터
- [ ] Organization JSON-LD (전체)
- [ ] CreativeWork JSON-LD (케이스 스터디)

### sitemap & robots
- [ ] `src/app/sitemap.ts`
- [ ] `src/app/robots.ts`

### 성능
- [ ] next/image + WebP + lazy loading
- [ ] next/font + font-display: swap
- [ ] dynamic import (큰 컴포넌트)
- [ ] ISR / static generation 적용

### 추가
- [ ] Google Analytics / GTM 연동
- [ ] 개인정보처리방침 페이지

### Phase 6 완료 기준
- [ ] 모든 페이지 Lighthouse Performance 90+
- [ ] LCP < 2.5s, FID < 100ms, CLS < 0.1
- [ ] OG 미리보기 정상 (카톡/슬랙 공유)
- [ ] sitemap.xml 접근 가능

---

## Phase 7: 최종 점검 + 배포 (Day 20~21)

> 참조: `workflows/pre-deploy.md`, `workflows/pr-ready.md`, `rules/security.md`

### pre-deploy 체크리스트
- [ ] Git 상태 클린 (커밋 안 된 변경사항 없음)
- [ ] `npm run lint` — 에러 0개
- [ ] `tsc --noEmit` — 타입 에러 0개
- [ ] `npm run build` — 빌드 성공
- [ ] 다국어 누락 키 없음
- [ ] ko/en 모든 페이지 접근 확인
- [ ] 반응형 확인 (주요 페이지)
- [ ] Lighthouse Performance 90+
- [ ] 환경 변수 프로덕션 설정 완료
- [ ] 시크릿 노출 없음

### 크로스 브라우저
- [ ] Chrome
- [ ] Safari
- [ ] Firefox
- [ ] Edge
- [ ] iOS Safari
- [ ] Android Chrome

### 배포
- [ ] Vercel 프로젝트 연결
- [ ] 환경 변수 설정
- [ ] 프로덕션 배포
- [ ] 커스텀 도메인 연결 (있으면)

### 배포 후 확인
- [ ] 모든 페이지 접근 가능
- [ ] 견적 폼 실제 제출 테스트
- [ ] 이메일 알림 수신
- [ ] OG 미리보기 정상

### Phase 7 완료 기준
- [ ] pre-deploy 전체 통과
- [ ] Vercel 프로덕션 배포 완료
- [ ] 실제 폼 → Supabase → 이메일 흐름 확인
- [ ] 라이브 URL OG 미리보기 정상

---

## 📝 변경 로그

> 최신 기록이 상단에 위치합니다. **이 섹션은 삭제/수정하지 마세요.**

<!-- 
### [YYYY-MM-DD HH:MM]
- **Phase**: Phase N
- **작업**: 수행한 작업 요약
- **변경 파일**: 
  - `경로/파일명` (신규/수정/삭제)
- **상태**: ✅ 완료 / ⚠️ 부분 완료 / ❌ 실패
- **비고**: 특이사항이나 다음 작업 메모
-->

_아직 기록된 변경사항이 없습니다._

---

*이 파일은 `.agent/rules/progress-tracking.md` 규칙에 의해 자동 업데이트됩니다.*
