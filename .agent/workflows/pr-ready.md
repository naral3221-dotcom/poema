---
name: pr-ready
description: PR 생성 준비 및 GitHub PR 생성
---

# PR 준비

## Steps

### Step 1: 코드 품질
```bash
npm run lint
tsc --noEmit
```
모두 통과.

### Step 2: 변경사항 분석
Git diff 분석하여 변경사항 요약.

### Step 3: PR 제목
```
[Type] 간단한 설명

Type: Feature, Fix, Refactor, Docs, Style, Chore
```

### Step 4: PR 본문
```markdown
## 변경 사항
- 

## 스크린샷 (UI 변경 시)


## 체크리스트
- [ ] 린트 통과
- [ ] 타입 체크 통과
- [ ] 다국어 키 추가/수정 (해당시)
- [ ] 반응형 확인
```

### Step 5: 커밋 & 푸시
```bash
git add .
git commit -m "commit message"
git push origin {브랜치}
```

### Step 6: PR 생성
GitHub MCP 사용 (가능시) 또는 수동 안내.

## 완료 후
- PR URL 공유
