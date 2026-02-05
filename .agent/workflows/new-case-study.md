---
name: new-case-study
description: POEMA 포트폴리오에 새 케이스 스터디 추가
---

# 새 케이스 스터디 추가

## Steps

### Step 1: 프로젝트 정보 수집
필요한 정보:
- 프로젝트명 (한/영)
- 카테고리 (web / ecommerce / marketing)
- 클라이언트 산업 (예: F&B, 패션, 교육)
- 기간
- 사용 기술/도구
- slug (URL용, 영문 소문자-하이픈)

### Step 2: 성과 데이터 정리
최소 2개 이상 정량적 성과:
```
- 지표명: Before → After (개선율)
- 예: 전환율: 2.1% → 4.8% (+128%)
```

### Step 3: 스토리 구성
@/.agent/skills/case-study/SKILL.md 참조하여:
1. 개요 (Overview) - 2~3문장
2. 문제 정의 (Challenge) - Pain Point
3. 해결 과정 (Solution) - 접근 방식
4. 성과 (Results) - 수치

각각 한국어 + 영어로 작성.

### Step 4: 이미지 준비
- 썸네일 (1200x630) → `public/portfolio/{slug}/thumbnail.webp`
- 상세 이미지 3장+ → `public/portfolio/{slug}/detail-{n}.webp`

### Step 5: 데이터 파일 생성
`src/data/case-studies/{slug}.ts` 생성.
@/.agent/skills/case-study/SKILL.md의 데이터 모델 참조.

### Step 6: 목록에 등록
`src/data/case-studies/index.ts`에 import 및 배열 추가.

### Step 7: 다국어 키 추가
`messages/ko.json`, `messages/en.json`에 해당 케이스 텍스트 추가.

### Step 8: 확인
브라우저에서:
- [ ] 목록 페이지에 카드 노출
- [ ] 필터링 동작
- [ ] 상세 페이지 렌더링
- [ ] 한/영 전환 동작
- [ ] 반응형 확인

### Step 9: SEO
- [ ] 메타 타이틀/설명
- [ ] OG 이미지

## 완료 후
- 케이스 스터디 추가됨
- 목록/상세 페이지 동작 확인

## 관련 Workflows
- `/new-component` - 새 컴포넌트 필요시
