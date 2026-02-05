---
name: pre-deploy
description: POEMA 배포 전 필수 체크리스트
---

# 배포 전 체크

## Steps

### Step 1: Git 상태
```bash
git status
```
커밋되지 않은 변경사항 없어야 함.

### Step 2: 린트
```bash
npm run lint
```
에러 0개.

### Step 3: 타입 체크
```bash
tsc --noEmit
```
타입 에러 0개.

### Step 4: 빌드 테스트
```bash
npm run build
```
빌드 성공 + 경고 검토.

### Step 5: 다국어 확인
- [ ] 누락된 번역 키 없음
- [ ] ko/en 모든 페이지 접근 가능

### Step 6: 반응형 확인
브라우저에서 주요 페이지 모바일/데스크톱 확인.

### Step 7: Lighthouse
주요 페이지 Performance 90+ 확인.

### Step 8: 환경 변수
- [ ] 프로덕션 환경 변수 설정 완료
- [ ] 시크릿 노출 없음

### Step 9: 결과 보고
사용자에게 체크 결과 요약.

## 완료 후
모든 체크 통과 시 배포 가능.

## 관련 Workflows
- `/pr-ready` - PR 생성
