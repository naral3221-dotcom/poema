---
name: new-component
description: POEMA 새 React 컴포넌트 생성
---

# 새 컴포넌트 생성

## 사용법
```
/new-component "ComponentName" 도메인명
```

## Steps

### Step 1: 정보 확인
- 컴포넌트 이름 (PascalCase)
- 도메인 (landing, portfolio, services, forms, ui, layout, shared)
- 용도/역할

### Step 2: 파일 생성
```
src/components/{도메인}/{ComponentName}.tsx
```
단순 컴포넌트는 파일 하나. 복잡하면 폴더로:
```
src/components/{도메인}/{ComponentName}/
├── {ComponentName}.tsx
├── types.ts (필요시)
└── hooks.ts (필요시)
```

### Step 3: 기본 구조 작성
@/.agent/rules/react-component.md 준수.
@/.agent/rules/code-convention.md 네이밍 규칙 준수.

```tsx
import { useTranslations } from 'next-intl';

interface {ComponentName}Props {
  // props
}

export function {ComponentName}({ }: {ComponentName}Props) {
  const t = useTranslations('{도메인}.{컴포넌트}');

  return (
    <div>
      {/* 구현 */}
    </div>
  );
}
```

### Step 4: 다국어 키 추가
사용자 노출 텍스트가 있으면 ko.json, en.json에 키 추가.

### Step 5: 동작 확인
브라우저에서 렌더링 확인. 반응형 체크.

## 완료 후
- 컴포넌트 파일 생성됨
- 다국어 키 추가됨 (해당시)
