---
name: service-page
description: |
  POEMA 서비스 소개 페이지 제작. 웹사이트 제작, 이커머스 구축,
  마케팅 서비스를 각각 상세하게 소개하는 페이지.
  "서비스", "소개", "웹사이트 제작", "쇼핑몰", "이커머스",
  "마케팅", "광고" 키워드에 반응.
---

# POEMA 서비스 페이지 가이드

## 개요
POEMA가 제공하는 서비스를 상세히 소개하는 페이지 가이드.
각 서비스의 가치 → 포함 항목 → 프로세스 → CTA 흐름.

## 서비스 목록

### 1. 웹사이트/랜딩페이지 제작 (/services/web)
- **핵심 메시지**: "비즈니스의 첫인상을 만듭니다"
- **포함 항목**: 기획, 디자인, 개발, 반응형, SEO 기본 설정
- **기술**: Next.js, Tailwind, Framer Motion, Vercel
- **적합 대상**: 회사 소개, 서비스 랜딩, 이벤트 페이지

### 2. 쇼핑몰/이커머스 구축 (/services/ecommerce)
- **핵심 메시지**: "팔리는 쇼핑몰을 만듭니다"
- **포함 항목**: 상품 관리, 결제, 배송, 회원, 관리자 페이지
- **플랫폼**: Shopify, 카페24, 자체 구축
- **적합 대상**: 온라인 판매 시작, 기존 쇼핑몰 리뉴얼

### 3. 마케팅 (/services/marketing)
- **핵심 메시지**: "만든 사이트에 고객을 데려옵니다"
- **포함 항목**: Google Ads, Meta Ads, SEO 최적화
- **강조**: 개발팀이 직접 하는 마케팅 = 기술 이해도 높은 최적화
- **적합 대상**: 사이트 런칭 후 유입 필요, 광고 성과 개선

## 페이지 구조 (각 서비스 공통)

```
1. 히어로 (배경 + 제목 + 설명)
2. 이런 분께 추천합니다 (체크리스트)
3. 포함 사항 (아이콘 + 항목 + 설명)
4. 진행 프로세스 (스텝)
5. 관련 포트폴리오 (2~3개)
6. FAQ (아코디언)
7. CTA (견적 요청)
```

## 파일 구조
```
src/
├── app/[locale]/services/
│   ├── page.tsx               # 서비스 목록
│   ├── web/page.tsx           # 웹사이트 제작
│   ├── ecommerce/page.tsx     # 이커머스
│   └── marketing/page.tsx     # 마케팅
└── components/services/
    ├── ServiceHero.tsx
    ├── TargetAudience.tsx
    ├── IncludesList.tsx
    ├── ServiceProcess.tsx
    ├── RelatedPortfolio.tsx
    └── ServiceFAQ.tsx
```

## 체크리스트
- [ ] 각 서비스별 차별화된 메시지
- [ ] 관련 포트폴리오 연결
- [ ] FAQ 최소 3개
- [ ] CTA에서 견적 폼으로 연결 (서비스 유형 자동 선택)
- [ ] 다국어 대응

## 참조
@/.agent/skills/landing-page/SKILL.md
@/.agent/rules/brand-voice.md
