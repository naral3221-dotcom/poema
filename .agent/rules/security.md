---
activation: always-on
---

# POEMA 보안 규칙

## 환경 변수
- 코드에 API 키, 시크릿 직접 입력 절대 금지
- `.env.local`은 Git 커밋 금지 (`.gitignore` 확인)
- `.env.example` 유지 (값 없이 키만)
- 서버 전용 변수: `NEXT_PUBLIC_` 접두사 없이
- 클라이언트 노출 가능 변수만: `NEXT_PUBLIC_` 접두사

```typescript
// ❌ 절대 금지
const KEY = 'sk-1234567890';

// ✅ 올바른 방법
const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
```

## Supabase RLS
- 모든 테이블에 Row Level Security 활성화
- 기본: 전부 차단, 필요한 것만 허용
- leads 테이블: anon INSERT만 허용, SELECT는 운영자만

## 입력 검증
- 클라이언트: React Hook Form + Zod
- 서버: API Route에서 Zod로 재검증 (클라이언트 검증 신뢰 X)
- sanitize: HTML 태그 제거

```typescript
// API Route 검증 패턴
export async function POST(request: Request) {
  const body = await request.json();
  const result = schema.safeParse(body);
  if (!result.success) {
    return Response.json({ error: 'Invalid input' }, { status: 400 });
  }
  // 안전한 데이터: result.data
}
```

## 에러 처리
- 상세 에러 메시지 클라이언트 노출 금지
- 사용자에게는 일반 메시지, 서버에는 상세 로깅
- Supabase 에러 객체 그대로 반환 금지

## API 보안
- Rate limiting 고려 (견적 폼 스팸 방지)
- Honeypot 필드 또는 시간 기반 스팸 체크
- CORS 설정 확인
