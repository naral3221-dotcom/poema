---
name: landing-page
description: |
  POEMA 랜딩페이지 섹션 제작. 히어로 배너, 서비스 하이라이트,
  포트폴리오 프리뷰, 프로세스 소개, 수치 실적, CTA 섹션 등을 만들 때 사용.
  "랜딩", "홈페이지", "메인", "히어로", "섹션", "배너", "CTA",
  "프로세스", "실적", "숫자" 키워드에 반응.
---

# POEMA 랜딩페이지 제작 가이드

## 개요
POEMA 메인 랜딩페이지의 각 섹션을 제작하기 위한 가이드.
전환(견적 요청)을 목표로 신뢰 구축 → 실력 증명 → 행동 유도 흐름을 따른다.

## 디자인 원칙
- **모던/미니멀**: 넉넉한 여백, 깔끔한 레이아웃
- **시각적 위계**: 헤드라인 → 서브카피 → 본문 순 명확하게
- **절제된 애니메이션**: Framer Motion fade-in, slide-up 정도
- **mobile-first**: 375px 기준으로 시작

## 컬러 시스템
```
Primary: #1a1a2e (딥 네이비)
Accent: #4a90d9 (소프트 블루)
Background: #fafafa (라이트 그레이)
Text: #2d2d2d (다크 그레이)
Muted: #6b7280 (그레이)
```

## 섹션 구성 (순서대로)

### 1. 히어로 섹션
- **목표**: 3초 안에 "개발 전문 스튜디오"임을 전달
- **구성**: 메인 헤드라인 + 서브카피 + CTA 버튼 2개 (견적 요청, 포트폴리오 보기)
- **CTA**: Primary(견적 요청) + Ghost(포트폴리오)
- **비주얼**: 추상적 코드/디자인 그래픽 또는 대표 작업물 목업

```tsx
<section className="relative min-h-[90vh] flex items-center">
  <div className="container mx-auto px-6">
    <div className="max-w-2xl">
      <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
        {t('hero.title')}
      </h1>
      <p className="mt-6 text-lg text-gray-600 leading-relaxed">
        {t('hero.subtitle')}
      </p>
      <div className="mt-10 flex flex-col sm:flex-row gap-4">
        <Button variant="primary" href="/contact">{t('hero.cta_quote')}</Button>
        <Button variant="ghost" href="/portfolio">{t('hero.cta_portfolio')}</Button>
      </div>
    </div>
  </div>
</section>
```

### 2. 서비스 하이라이트
- **목표**: 핵심 서비스 3가지를 간결하게 소개
- **구성**: 3컬럼 카드 (아이콘 + 제목 + 설명 + 화살표 링크)
- **카드**: 웹사이트 제작 / 이커머스 구축 / 마케팅
- **호버**: 미세한 그림자 + 위로 2px 이동

```tsx
<section className="py-24 bg-white">
  <div className="container mx-auto px-6">
    <SectionHeader title={t('services.title')} subtitle={t('services.subtitle')} />
    <div className="mt-16 grid md:grid-cols-3 gap-8">
      {services.map(service => (
        <ServiceCard key={service.id} {...service} />
      ))}
    </div>
  </div>
</section>
```

### 3. 포트폴리오 프리뷰
- **목표**: 대표 작업물 3~4개로 실력 증명
- **구성**: 2x2 또는 1x4 그리드, 이미지 + 오버레이 (제목, 카테고리)
- **호버**: 오버레이 fade-in + 제목 노출
- **하단**: "전체 포트폴리오 보기" 링크

### 4. 프로세스 소개
- **목표**: "이렇게 진행됩니다"로 불안감 해소
- **구성**: 4단계 수평 스텝 (모바일에서는 수직)
- **단계**: 상담 → 기획 → 개발 → 런칭

```
Step 1: 무료 상담    — 프로젝트 요구사항 파악
Step 2: 기획 & 견적  — 맞춤 제안서 및 견적 제공
Step 3: 개발         — 주간 진행 공유, 피드백 반영
Step 4: 런칭 & 지원  — 배포 후 안정화 지원
```

### 5. 수치 실적
- **목표**: 구체적인 숫자로 신뢰 강화
- **구성**: 4개 카운터 (스크롤 트리거 애니메이션)
- **예시**: 완료 프로젝트 50+ / 평균 만족도 4.9 / 재계약률 80% / 평균 개발 기간 4주

### 6. CTA 섹션
- **목표**: 최종 전환 유도
- **구성**: 배경 딥 네이비 + 화이트 텍스트 + CTA 버튼
- **카피**: "프로젝트, 함께 시작할까요?" + 견적 요청 버튼 + 카카오톡 상담 버튼

## 기술 스택
- Next.js 14+ App Router
- Tailwind CSS
- Framer Motion (애니메이션)
- next-intl (다국어)
- react-intersection-observer (스크롤 트리거)

## 파일 구조
```
src/components/landing/
├── HeroSection/
│   └── HeroSection.tsx
├── ServiceHighlight/
│   ├── ServiceHighlight.tsx
│   └── ServiceCard.tsx
├── PortfolioPreview/
│   └── PortfolioPreview.tsx
├── ProcessSteps/
│   └── ProcessSteps.tsx
├── StatsCounter/
│   └── StatsCounter.tsx
├── CTASection/
│   └── CTASection.tsx
└── shared/
    └── SectionHeader.tsx
```

## 반응형 기준
- 모바일 (< 640px): 단일 컬럼, 패딩 px-4
- 태블릿 (640~1024px): 2컬럼 그리드
- 데스크톱 (> 1024px): 풀 레이아웃, max-w-6xl 컨테이너

## 체크리스트
- [ ] 모든 텍스트 다국어 키로 처리 (하드코딩 X)
- [ ] CTA 버튼이 화면당 최소 1개
- [ ] Lighthouse Performance 90+
- [ ] 모바일에서 히어로 텍스트 가독성 확인
- [ ] 이미지 WebP + lazy loading
- [ ] 애니메이션 prefers-reduced-motion 대응

## 참조
@/.agent/rules/brand-voice.md
@/.agent/rules/code-convention.md
