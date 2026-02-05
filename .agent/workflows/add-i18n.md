---
name: add-i18n
description: 새 다국어 번역 키 추가
---

# 다국어 키 추가

## 사용법
```
/add-i18n "페이지나 기능 설명"
```

## Steps

### Step 1: 키 구조 결정
키 패턴: `{페이지}.{섹션}.{요소}`
```
home.hero.title
services.web.description
portfolio.filter.all
```

### Step 2: 한국어 작성
`src/messages/ko.json`에 한국어 텍스트 추가.
@/.agent/rules/brand-voice.md 톤앤매너 준수.

### Step 3: 영어 번역
`src/messages/en.json`에 영어 텍스트 추가.
한국어와 동일한 톤 유지. 기술 용어는 번역 X.

### Step 4: 컴포넌트 적용
관련 컴포넌트에서 `useTranslations()`로 키 사용.

### Step 5: 확인
- [ ] ko/en 모두 텍스트 표시
- [ ] 레이아웃 깨짐 없음 (영어가 더 길 수 있음)

## 완료 후
- ko.json, en.json 업데이트됨
- 컴포넌트에 번역 적용됨
