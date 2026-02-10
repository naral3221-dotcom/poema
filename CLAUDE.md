# POEMA - AI Development Guide

## Project Overview

POEMA는 웹 개발, 이커머스, 퍼포먼스 마케팅을 제공하는 디지털 에이전시 웹사이트.
타겟: 1인 창업자, 스타트업(시리즈A), 중소기업 디지털 전환.

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript 5 (strict)
- **Styling**: Tailwind CSS 4 + CSS Variables (`globals.css`)
- **Animation**: Framer Motion 12 + react-intersection-observer
- **i18n**: next-intl 4 (ko/en, default: ko)
- **Forms**: React Hook Form + Zod 4
- **Icons**: Lucide React
- **Utilities**: clsx + tailwind-merge → `cn()` in `src/lib/utils.ts`

## Commands

```bash
npm run dev      # 개발 서버 (http://localhost:3000)
npm run build    # 프로덕션 빌드
npm run start    # 프로덕션 서버
npm run lint     # ESLint 검사
```

## Folder Structure

```
src/
├── app/                    # Next.js App Router
│   ├── [locale]/           # 로케일 라우팅 (ko, en)
│   │   ├── layout.tsx      # 루트 레이아웃 (Header/Footer/i18n Provider)
│   │   ├── page.tsx        # 홈페이지
│   │   ├── services/       # 서비스 페이지
│   │   ├── portfolio/      # 포트폴리오 (케이스 스터디)
│   │   ├── blog/           # 블로그
│   │   └── contact/        # 문의 폼
│   └── api/                # API 라우트
├── components/
│   ├── ui/                 # 원자 컴포넌트 (Button, Skeleton)
│   ├── layout/             # 레이아웃 (Header, Footer, LanguageSwitcher)
│   ├── landing/            # 랜딩 섹션 컴포넌트
│   ├── services/           # 서비스 페이지 컴포넌트
│   ├── portfolio/          # 포트폴리오 컴포넌트
│   ├── blog/               # 블로그 컴포넌트
│   ├── forms/              # 폼 컴포넌트
│   └── seo/                # SEO (JsonLd)
├── data/                   # 정적 데이터 (case-studies, blog)
├── lib/                    # 유틸리티 (cn, fonts, validators)
├── messages/               # i18n 번역 파일 (ko.json, en.json)
├── i18n.config.ts          # 로케일 설정
├── navigation.ts           # 로케일 기반 네비게이션 (Link, redirect, useRouter)
└── middleware.ts            # i18n 미들웨어
```

## Key Patterns

### Import Alias
`@/*` → `./src/*` (tsconfig paths)

### Class Merging
항상 `cn()` 사용: `cn('base-class', conditional && 'extra-class', className)`

### i18n Usage
```tsx
// Client Component
const t = useTranslations('namespace');
t('key')

// Server Component
const t = await getTranslations({ locale, namespace: 'namespace' });
```

### Component Pattern
```tsx
'use client'; // 클라이언트 컴포넌트일 경우만

import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

interface Props {
  className?: string;
}

export function ComponentName({ className }: Props) {
  const t = useTranslations('section');

  return (
    <section className={cn('py-20 px-4', className)}>
      {/* content */}
    </section>
  );
}
```

### Animation Pattern (Framer Motion)
```tsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
```

### Locale-aware Navigation
```tsx
import { Link } from '@/navigation';
<Link href="/services">Services</Link>  // 자동으로 /ko/services 또는 /en/services
```

### Dynamic Import (Below-the-fold)
```tsx
const Component = dynamic(
  () => import('@/components/path').then(mod => mod.Component),
  { loading: () => <SectionSkeleton /> }
);
```

## Color System (CSS Variables)

| Variable       | Value     | Usage          |
|----------------|-----------|----------------|
| `--primary`    | `#1a1a2e` | 네이비 배경/텍스트 |
| `--accent`     | `#4a90d9` | CTA, 링크, 강조   |
| `--background` | `#fafafa` | 페이지 배경       |
| `--foreground` | `#2d2d2d` | 본문 텍스트       |
| `--muted`      | `#f1f5f9` | 비활성 배경       |

Tailwind에서 `bg-primary`, `text-accent` 등으로 사용.

## Conventions

- **Named exports** 사용 (default export는 페이지 컴포넌트만)
- **Server Component** 기본, 상호작용 필요 시만 `'use client'`
- **파일명**: PascalCase (컴포넌트), camelCase (유틸)
- **번역 키**: dot notation (`home.hero.title`)
- **데이터**: `src/data/`에 TypeScript 파일로 관리 (Record<string, string>으로 다국어)
- **폰트**: Inter (variable `--font-inter`, display: swap)

## Don'ts

- `globals.css`에 Tailwind으로 가능한 스타일 추가하지 않기
- 컴포넌트에 하드코딩 텍스트 넣지 않기 → 항상 i18n 사용
- `useEffect` 남용 금지 → Server Component 또는 이벤트 핸들러 우선
- API Route에서 직접 HTML 반환하지 않기
