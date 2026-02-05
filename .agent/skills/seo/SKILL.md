---
name: seo
description: |
  POEMA SEO 최적화. 메타태그, OG 이미지, 구조화 데이터,
  sitemap, robots.txt, 성능 최적화 포함.
  "SEO", "메타", "검색", "OG", "사이트맵", "성능",
  "Lighthouse", "검색 엔진" 키워드에 반응.
---

# POEMA SEO 최적화 가이드

## 개요
POEMA의 구글/네이버 검색 노출을 최적화하기 위한 가이드.
기술적 SEO + 콘텐츠 SEO + 성능 최적화를 다룬다.

## 메타태그 기본

### 페이지별 메타데이터
```typescript
// app/[locale]/page.tsx
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'POEMA | 비즈니스를 완성하는 개발 파트너',
  description: '웹사이트, 쇼핑몰, 마케팅까지. 프로젝트별 맞춤 개발 솔루션.',
  openGraph: {
    title: 'POEMA',
    description: '비즈니스를 완성하는 개발 파트너',
    images: ['/og/home.png'],
    locale: 'ko_KR',
    type: 'website',
  },
};
```

### 다국어 메타태그
```typescript
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = params;
  const t = await getTranslations({ locale, namespace: 'metadata' });

  return {
    title: t('home.title'),
    description: t('home.description'),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ko: '/ko',
        en: '/en',
      },
    },
  };
}
```

## OG 이미지
- 사이즈: 1200 x 630
- 포맷: PNG
- 위치: `public/og/`
- 페이지별 별도 이미지 권장

## 구조화 데이터 (JSON-LD)

### Organization
```typescript
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'POEMA',
  url: 'https://poema.kr',
  logo: 'https://poema.kr/logo.png',
  sameAs: [/* SNS URLs */],
};
```

### 케이스 스터디
```typescript
const caseStudySchema = {
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: study.title,
  description: study.overview,
  image: study.thumbnail,
};
```

## sitemap.xml / robots.txt

### sitemap (자동 생성)
```typescript
// app/sitemap.ts
export default function sitemap() {
  const baseUrl = 'https://poema.kr';
  const locales = ['ko', 'en'];
  const pages = ['', '/services', '/portfolio', '/contact'];
  
  return locales.flatMap(locale =>
    pages.map(page => ({
      url: `${baseUrl}/${locale}${page}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: page === '' ? 1 : 0.8,
    }))
  );
}
```

## 성능 목표
- Lighthouse Performance: **90+**
- LCP: < 2.5s
- FID: < 100ms
- CLS: < 0.1

## 성능 최적화 체크리스트
- [ ] 이미지: next/image + WebP + lazy loading
- [ ] 폰트: next/font + font-display: swap
- [ ] 번들: dynamic import (큰 컴포넌트)
- [ ] 캐싱: ISR 또는 static generation 활용

## 참조
@/.agent/rules/code-convention.md
