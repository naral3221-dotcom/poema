---
activation: glob
glob: "src/app/api/**/*.ts"
---

# API 라우트 규칙

## 표준 구조
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({
  // 요청 스키마
});

export async function POST(request: NextRequest) {
  try {
    // 1. 입력 파싱 & 검증
    const body = await request.json();
    const result = schema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: result.error.flatten() },
        { status: 400 }
      );
    }

    // 2. 비즈니스 로직
    const data = result.data;
    // ...

    // 3. 성공 응답
    return NextResponse.json({ success: true, data });
  } catch (error) {
    // 4. 에러 핸들링 (상세 에러는 서버 로그만)
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

## 필수 체크리스트
- [ ] Zod로 입력 검증
- [ ] try-catch 에러 핸들링
- [ ] 적절한 HTTP 상태 코드 (200, 400, 401, 500)
- [ ] 상세 에러 클라이언트 노출 금지
- [ ] Supabase 에러 객체 그대로 반환 금지
