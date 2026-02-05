---
name: i18n
description: |
  POEMA 다국어(i18n) 구현. 한국어/영어 지원.
  next-intl 기반 번역, 로케일 라우팅, 언어 전환.
  "다국어", "번역", "한국어", "영어", "i18n", "locale",
  "언어 전환", "next-intl" 키워드에 반응.
---

# POEMA 다국어(i18n) 가이드

## 개요
POEMA는 한국어(ko)와 영어(en)를 지원한다.
next-intl 라이브러리를 사용하여 App Router와 통합.

## 기본 설정

### 지원 언어
- **ko** (한국어) — 기본 언어
- **en** (영어)

### URL 패턴
```
/ko           → 한국어 홈
/en           → 영어 홈
/ko/portfolio → 한국어 포트폴리오
/en/portfolio → 영어 포트폴리오
```

## 라우트 구조

```
src/app/
├── [locale]/                  # 로케일 동적 라우트
│   ├── layout.tsx             # 로케일별 레이아웃
│   ├── page.tsx               # 홈
│   ├── services/
│   ├── portfolio/
│   └── contact/
├── layout.tsx                 # 루트 레이아웃
└── not-found.tsx
```

## 핵심 설정 파일

### i18n.config.ts
```typescript
export const locales = ['ko', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ko';
```

### middleware.ts
```typescript
import createMiddleware from 'next-intl/middleware';
import { locales, defaultLocale } from './i18n.config';

export default createMiddleware({
  locales,
  defaultLocale,
  localeDetection: true,  // 브라우저 언어 감지
});

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)']
};
```

## 번역 파일 구조

```
src/messages/
├── ko.json
└── en.json
```

### 네이밍 컨벤션
```json
{
  "페이지명.섹션명.요소명": "번역 텍스트"
}
```

### 예시 (ko.json)
```json
{
  "common": {
    "nav": {
      "home": "홈",
      "services": "서비스",
      "portfolio": "포트폴리오",
      "contact": "견적 요청"
    },
    "cta": {
      "quote": "견적 요청하기",
      "portfolio": "포트폴리오 보기",
      "kakao": "카카오톡 상담"
    },
    "footer": {
      "copyright": "© 2025 POEMA. All rights reserved."
    }
  },
  "home": {
    "hero": {
      "title": "비즈니스를 완성하는\n개발 파트너",
      "subtitle": "웹사이트, 쇼핑몰, 마케팅까지\n프로젝트별 맞춤 솔루션을 제공합니다."
    },
    "services": {
      "title": "서비스",
      "subtitle": "비즈니스 성장에 필요한 디지털 솔루션"
    }
  }
}
```

## 컴포넌트에서 사용

### 서버 컴포넌트
```tsx
import { useTranslations } from 'next-intl';

export default function HeroSection() {
  const t = useTranslations('home.hero');
  return <h1>{t('title')}</h1>;
}
```

### 클라이언트 컴포넌트
```tsx
'use client';
import { useTranslations } from 'next-intl';
```

### 언어 전환 컴포넌트
```tsx
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next-intl/client';

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchTo = locale === 'ko' ? 'en' : 'ko';

  return (
    <button onClick={() => router.replace(pathname, { locale: switchTo })}>
      {switchTo === 'ko' ? '한국어' : 'English'}
    </button>
  );
}
```

## 규칙
1. **하드코딩 금지**: 모든 사용자 노출 텍스트는 번역 키 사용
2. **키 네이밍 일관성**: `페이지.섹션.요소` 패턴
3. **ko.json 먼저**: 한국어 작성 후 영어 번역
4. **동적 콘텐츠**: 케이스 스터디 등 데이터는 locale 필드로 분리

## 체크리스트
- [ ] middleware.ts 로케일 라우팅 동작
- [ ] 브라우저 언어 감지 동작
- [ ] 언어 전환 버튼 동작
- [ ] 모든 페이지 ko/en 접근 가능
- [ ] 누락된 번역 키 없음
- [ ] 메타태그 (title, description) 다국어
- [ ] OG 태그 다국어

## 참조
@/.agent/rules/code-convention.md
