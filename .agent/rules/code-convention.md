---
activation: always-on
---

# POEMA 코딩 컨벤션

## 파일/폴더 구조

### 컴포넌트
```
src/components/{도메인}/{ComponentName}/
└── {ComponentName}.tsx
```
단일 파일이면 폴더 없이 `{ComponentName}.tsx`로.

### 페이지
```
src/app/[locale]/(routes)/{route}/
├── page.tsx
├── layout.tsx (필요시)
└── loading.tsx (필요시)
```

### API
```
src/app/api/{resource}/route.ts
```

## 네이밍

| 대상 | 규칙 | 예시 |
|------|------|------|
| 컴포넌트 | PascalCase | `HeroSection`, `CaseStudyCard` |
| 함수 | camelCase, 동사 시작 | `getUserData`, `handleSubmit` |
| 훅 | use + PascalCase | `useAuth`, `useMediaQuery` |
| 상수 | SCREAMING_SNAKE | `MAX_RETRY`, `API_URL` |
| 타입/인터페이스 | PascalCase | `CaseStudy`, `ContactFormData` |
| 파일 (컴포넌트) | PascalCase | `HeroSection.tsx` |
| 파일 (유틸) | camelCase | `formatDate.ts` |

## TypeScript
- `interface` > `type` (확장 가능한 경우)
- 유니온/인터섹션은 `type`
- Props는 컴포넌트 파일 상단에 정의
- 공용 타입만 `src/types/`에
- `any` 사용 금지

## Import 순서
1. React / Next.js
2. 외부 라이브러리
3. 내부 모듈 (`@/`)
4. 상대 경로 (`./`)
5. 타입 (`type` imports)

## Tailwind 클래스 순서
1. Layout (flex, grid, position)
2. Sizing (w-, h-, max-w-)
3. Spacing (p-, m-, gap-)
4. Typography (text-, font-, leading-)
5. Visual (bg-, border-, shadow-, rounded-)
6. Interactive (hover:, focus:, transition-)

복잡한 조합은 `cn()` 유틸 사용:
```typescript
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

## 컴포넌트 구조
```tsx
// 1. Imports
import { useState } from 'react';
import { useTranslations } from 'next-intl';

// 2. Types
interface Props {
  title: string;
}

// 3. Component
export function ComponentName({ title }: Props) {
  // 3.1 Hooks
  const t = useTranslations();
  const [state, setState] = useState();

  // 3.2 Handlers
  const handleClick = () => {};

  // 3.3 Return
  return <div>{title}</div>;
}
```

## 금지 사항
- 익명 `export default` ❌ → Named export ✅
- 인라인 스타일 ❌ → Tailwind ✅
- `any` 타입 ❌
- 컴포넌트 내부에 컴포넌트 정의 ❌
- console.log 커밋 ❌
- 하드코딩 텍스트 ❌ → i18n 키 ✅
