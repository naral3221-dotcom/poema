---
name: case-study
description: |
  POEMA 포트폴리오 케이스 스터디 작성 및 페이지 구현.
  프로젝트 개요, 문제 정의, 해결 과정, 성과 수치, 시각 자료를 포함.
  카테고리: 웹사이트(web), 이커머스(ecommerce), 마케팅(marketing).
  "케이스 스터디", "포트폴리오", "프로젝트 소개", "실적", "작업물" 키워드에 반응.
---

# POEMA 케이스 스터디 가이드

## 개요
POEMA 포트폴리오 섹션의 케이스 스터디를 작성하고 구현하는 가이드.
"이 팀에 맡기면 이런 결과가 나온다"는 확신을 주는 것이 목표.

## 데이터 모델

```typescript
interface CaseStudy {
  id: string;
  slug: string;

  // 기본 정보
  title: string;
  category: 'web' | 'ecommerce' | 'marketing';
  tags: string[];
  thumbnail: string;        // 대표 이미지 (1200x630)
  
  // 내용 (다국어 키 사용)
  overview: string;          // 프로젝트 개요 (2~3문장)
  challenge: string;         // 문제/과제
  solution: string;          // 해결 방법
  techStack: string[];       // 사용 기술
  
  // 성과 (최소 2개 이상)
  results: {
    metric: string;
    before?: string;
    after: string;
    improvement?: string;
  }[];
  
  // 부가
  images: string[];          // 상세 이미지 (최소 3장)
  duration: string;          // "4주", "2개월"
  clientIndustry: string;    // "이커머스", "F&B", "교육"
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  
  publishedAt: Date;
}
```

## 카테고리별 필수 요소

### 웹사이트 (web)
- **필수 성과**: Lighthouse 점수, 로딩 속도, 모바일 최적화율
- **시각 자료**: 반응형 목업 (데스크톱 + 모바일 나란히)
- **기술 강조**: 사용한 프레임워크, 특수 기능

### 이커머스 (ecommerce)
- **필수 성과**: 매출 증가율, 전환율, 객단가, 이탈률 감소
- **시각 자료**: 쇼핑몰 UI (상품 목록 + 결제 화면)
- **기술 강조**: 결제 시스템, 재고 관리, 플랫폼

### 마케팅 (marketing)
- **필수 성과**: ROAS, CPA, CTR, 노출 수, 전환 수
- **시각 자료**: 광고 성과 차트, Before/After 비교
- **기술 강조**: 채널, 타겟팅 전략, 크리에이티브

## 케이스 스터디 상세 페이지 구조

```
1. 헤더
   ├── 카테고리 뱃지 (web / ecommerce / marketing)
   ├── 제목
   ├── 태그 목록
   └── 대표 이미지 (풀폭)

2. 프로젝트 정보 바
   ├── 산업
   ├── 기간
   └── 기술 스택 아이콘

3. 개요 (Overview)
   └── 2~3문장 요약

4. 문제 정의 (Challenge)
   └── 클라이언트의 Pain Point, 프로젝트 목표

5. 해결 과정 (Solution)
   └── 접근 방식, 핵심 전략, 개발 과정

6. 성과 (Results)
   ├── 카운터 카드 (Before → After)
   └── 차트 시각화 (선택)

7. 이미지 갤러리
   └── 스크린샷 3장 이상

8. 클라이언트 후기 (선택)
   └── 인용문 + 이름 + 직함

9. CTA
   └── "비슷한 프로젝트를 계획 중이신가요?" + 견적 요청 버튼
```

## 목록 페이지

### 필터
- 전체 / 웹사이트 / 이커머스 / 마케팅
- URL 쿼리로 상태 관리 (`/portfolio?category=web`)

### 카드 레이아웃
- 그리드: 2컬럼 (모바일 1컬럼)
- 카드 구성: 썸네일 + 카테고리 뱃지 + 제목 + 태그 + 성과 한 줄
- 호버: 이미지 scale 1.05 + 오버레이

```tsx
<div className="grid md:grid-cols-2 gap-8">
  {filteredStudies.map(study => (
    <CaseStudyCard key={study.id} {...study} />
  ))}
</div>
```

## 파일 구조
```
src/
├── app/[locale]/portfolio/
│   ├── page.tsx               # 목록 페이지
│   └── [slug]/page.tsx        # 상세 페이지
├── components/portfolio/
│   ├── CaseStudyCard.tsx      # 목록 카드
│   ├── CaseStudyDetail.tsx    # 상세 레이아웃
│   ├── ResultCard.tsx         # 성과 카드
│   ├── FilterTabs.tsx         # 카테고리 필터
│   └── ImageGallery.tsx       # 이미지 갤러리
└── data/
    └── case-studies/
        ├── index.ts           # 전체 목록 export
        ├── project-a.ts
        ├── project-b.ts
        └── ...
```

## 이미지 규격
| 용도 | 크기 | 포맷 |
|------|------|------|
| 썸네일 | 1200 x 630 | WebP |
| 상세 이미지 | 1400 x auto | WebP |
| OG 이미지 | 1200 x 630 | PNG |

## 다국어 처리
- 케이스 스터디 텍스트 콘텐츠는 `messages/ko.json`, `messages/en.json`에 키로 관리
- 또는 데이터 파일에서 locale별 필드 분리

## SEO
- 각 케이스 스터디에 고유 메타 타이틀/설명
- OG 이미지 자동 생성 또는 수동 지정
- 구조화 데이터 (Article 또는 CreativeWork)

## 체크리스트
- [ ] 성과 수치 최소 2개 포함
- [ ] 이미지 최소 3장
- [ ] 모든 텍스트 다국어 대응
- [ ] 썸네일 WebP 최적화
- [ ] 상세 페이지 하단 CTA
- [ ] 카테고리 필터 URL 동기화

## 참조
@/.agent/rules/brand-voice.md
@/.agent/rules/code-convention.md
