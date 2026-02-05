---
activation: glob
glob: "src/components/**/*.tsx"
---

# React 컴포넌트 규칙

## 구조 순서
1. Imports
2. Types (interface/type)
3. Component (named export)
   - Hooks (useState, useTranslations 등)
   - Derived state / useMemo
   - Handlers
   - useEffect (최소화)
   - Return (JSX)

## 필수 사항
- Named export 사용 (`export function X`, `export default` 아닌)
- Props interface 필수 (빈 props여도)
- 모든 사용자 노출 텍스트는 `useTranslations()` 사용
- Tailwind만 사용 (인라인 스타일 금지)

## 애니메이션 (Framer Motion)
- 기본: `fade-in` (opacity 0→1)
- 스크롤: `slide-up` (y: 20→0 + opacity)
- `prefers-reduced-motion` 존중
- 과도한 애니메이션 금지 (모던/미니멀 톤 유지)

```tsx
import { motion } from 'framer-motion';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};
```

## 반응형 기준
- 모바일: 기본 (Tailwind 접두사 없음)
- 태블릿: `md:` (768px)
- 데스크톱: `lg:` (1024px)
- 와이드: `xl:` (1280px)

## 접근성
- 클릭 요소: `button` 또는 `a` 태그 사용
- 이미지: `alt` 필수
- 인터랙티브 요소: `aria-label` 필요시 추가
