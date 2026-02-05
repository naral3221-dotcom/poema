---
name: new-page
description: POEMA에 새 페이지 추가 (라우트 + 컴포넌트 + 다국어)
---

# 새 페이지 생성

## 사전 조건
- Next.js 프로젝트 초기화 완료
- next-intl 설정 완료

## Steps

### Step 1: 페이지 정보 수집
사용자에게 확인:
- 페이지 라우트 경로 (예: `/services/web`)
- 페이지 제목 (한국어 + 영어)
- 주요 섹션 목록

### Step 2: 라우트 폴더 생성
```
src/app/[locale]/{라우트경로}/
├── page.tsx
└── loading.tsx (필요시)
```

### Step 3: 다국어 키 추가
`src/messages/ko.json`과 `src/messages/en.json`에 해당 페이지 번역 키 추가.
키 패턴: `{페이지명}.{섹션}.{요소}`

### Step 4: 페이지 컴포넌트 작성
- 메타데이터 (generateMetadata) 설정
- 다국어 메타 타이틀/설명
- useTranslations으로 텍스트 처리
- @/.agent/rules/code-convention.md 규칙 준수

### Step 5: 섹션 컴포넌트 생성
`src/components/{도메인}/` 폴더에 섹션 컴포넌트 생성.
관련 Skill이 있으면 참조. (@/.agent/skills/)

### Step 6: 네비게이션 업데이트
헤더/푸터 네비게이션에 새 페이지 링크 추가.
다국어 라벨 확인.

### Step 7: 반응형 확인
브라우저에서 확인:
- 모바일 (375px)
- 태블릿 (768px)
- 데스크톱 (1280px)

### Step 8: SEO 체크
- [ ] 메타 타이틀 (한/영)
- [ ] 메타 설명 (한/영)
- [ ] OG 이미지 (있으면)

## 완료 후
- 페이지 라우트 생성됨
- 다국어 키 추가됨
- 네비게이션 업데이트됨
