# src/ - Source Code Guide

## Page Architecture

모든 페이지는 `app/[locale]/` 아래에 위치. Next.js App Router 사용.

### Page Template
```tsx
// Server Component (기본)
import { getTranslations } from 'next-intl/server';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'page_name' });
  return { title: t('meta_title'), description: t('meta_desc') };
}

export default async function PageName() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 섹션 조합 */}
    </div>
  );
}
```

### Client Page Template
```tsx
'use client';
import { useTranslations } from 'next-intl';

export default function PageName() {
  const t = useTranslations('namespace');
  return ( /* ... */ );
}
```

## Component Categories

### ui/ — 원자 컴포넌트
가장 작은 재사용 단위. props로 완전히 제어.
- `Button.tsx` — variant: primary | ghost | outline, href 지원
- `Skeleton.tsx` — 로딩 플레이스홀더
- `SparklesCore.tsx` — 파티클 효과
- `WavyBackground.tsx` — 물결 배경

### layout/ — 레이아웃 컴포넌트
앱 전체에서 한 번 사용.
- `Header.tsx` — 스크롤 감지 sticky, 모바일 메뉴
- `Footer.tsx` — 하단 링크, 저작권
- `LanguageSwitcher.tsx` — ko/en 전환

### landing/ — 홈페이지 섹션
각각 독립적인 섹션. 홈페이지에서 조합.
- `HeroSection/` — 메인 히어로 (애니메이션 타이틀)
- `ServiceHighlight/` — 서비스 3종 카드
- `PortfolioPreview/` — 포트폴리오 프리뷰
- `ProcessSteps/` — 4단계 프로세스
- `StatsCounter/` — 숫자 카운터
- `CTASection/` — CTA 블록
- `shared/SectionHeader.tsx` — 공통 섹션 헤더 (title + subtitle)

### services/ — 서비스 상세 컴포넌트
서비스 페이지에서 조합 사용.
- `ServiceHero` — 타이틀 + 설명 + 그래디언트 배경
- `TargetAudience` — 타겟 목록
- `IncludesList` — 포함 항목
- `ServiceProcess` — 진행 프로세스
- `ServiceFAQ` — FAQ 아코디언
- `RelatedPortfolio` — 관련 포트폴리오
- `ServiceCTA` — 서비스별 CTA

## Data Layer (src/data/)

### Case Studies
```ts
// types.ts
type Category = 'web' | 'ecommerce' | 'marketing';

interface CaseStudy {
  id: string;
  slug: string;
  title: Record<string, string>;       // { ko: '...', en: '...' }
  category: Category;
  tags: Record<string, string[]>;
  overview: Record<string, string>;
  challenge: Record<string, string>;
  solution: Record<string, string>;
  techStack: string[];
  results: { metric: Record<string, string>; before?: string; after: string; improvement?: string; }[];
  images: string[];
  duration: Record<string, string>;
  clientIndustry: Record<string, string>;
  testimonial?: { quote: Record<string, string>; author: Record<string, string>; role: Record<string, string>; };
  publishedAt: string;
}
```

**다국어 데이터 패턴**: 모든 사용자 노출 텍스트는 `Record<string, string>` 타입으로 `{ ko: '...', en: '...' }` 형태.

## i18n (src/messages/)

### 번역 파일 구조 (ko.json / en.json)
```
metadata          → 메타 태그
common.nav        → 네비게이션
common.cta        → CTA 버튼
common.footer     → 푸터
home.hero         → 히어로 섹션
home.services     → 서비스 하이라이트
home.portfolio    → 포트폴리오 프리뷰
home.process      → 프로세스 단계
home.stats        → 통계 카운터
home.cta          → CTA 섹션
service_details.* → 서비스 상세 (web, ecommerce, marketing)
contact.form      → 폼 라벨/플레이스홀더
contact.errors    → 검증 에러 메시지
```

### 배열 데이터 번역 패턴
```json
{
  "faq": [
    { "q": "질문1", "a": "답변1" },
    { "q": "질문2", "a": "답변2" }
  ]
}
```
컴포넌트에서: `[0, 1].map(i => ({ q: t(`faq.${i}.q`), a: t(`faq.${i}.a`) }))`

## Validation (src/lib/validators/)

Zod 스키마로 폼 검증. 클라이언트 + 서버 동일 스키마 사용.
```ts
import { z } from 'zod';
export const contactSchema = z.object({ ... });
export type ContactFormData = z.infer<typeof contactSchema>;
```

## Adding New Features — Quick Reference

### 새 페이지 추가
1. `src/app/[locale]/새페이지/page.tsx` 생성
2. `src/messages/ko.json`에 번역 키 추가
3. `src/messages/en.json`에 번역 키 추가
4. 필요시 `Header.tsx` 네비게이션에 링크 추가

### 새 컴포넌트 추가
1. 해당 카테고리 폴더에 파일 생성 (ui/, landing/, services/ 등)
2. Named export 사용
3. `className` prop 지원
4. 텍스트는 반드시 i18n 사용

### 새 케이스 스터디 추가
1. `src/data/case-studies/dummy.ts`에 데이터 추가
2. `public/portfolio/[slug]/` 에 이미지 배치
3. 모든 텍스트 필드에 ko/en 포함
