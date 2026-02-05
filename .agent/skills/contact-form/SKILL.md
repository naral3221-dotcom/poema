---
name: contact-form
description: |
  POEMA 견적 요청 폼 및 문의 페이지 구현.
  폼 필드 구성, 유효성 검증, Supabase 저장, 이메일 알림 포함.
  카카오톡 오픈채팅 연동도 포함.
  "견적", "문의", "폼", "상담", "카카오톡", "연락" 키워드에 반응.
---

# POEMA 견적 요청 폼 가이드

## 개요
리드 수집을 위한 견적 요청 폼. 사용자 편의성과 충분한 정보 수집의 균형이 핵심.

## 폼 필드

### 필수 필드
| 필드 | 타입 | 검증 |
|------|------|------|
| 이름 | text | 2자 이상 |
| 이메일 | email | 이메일 형식 |
| 연락처 | tel | 한국 전화번호 형식 |
| 프로젝트 유형 | select | 선택 필수 |
| 프로젝트 설명 | textarea | 10자 이상 |

### 선택 필드
| 필드 | 타입 | 옵션 |
|------|------|------|
| 회사/사업자명 | text | 자유 입력 |
| 예상 예산 | select | 500만 미만 / 500~1000만 / 1000~3000만 / 3000만 이상 / 미정 |
| 희망 일정 | select | 1개월 이내 / 1~3개월 / 3개월 이상 / 미정 |
| 레퍼런스 URL | text | URL 형식 |

### 프로젝트 유형 옵션
```typescript
const projectTypes = [
  { value: 'website', label: '웹사이트/랜딩페이지' },
  { value: 'ecommerce', label: '쇼핑몰/이커머스' },
  { value: 'marketing', label: '마케팅 (광고/SEO)' },
  { value: 'other', label: '기타' },
] as const;
```

## Zod 스키마

```typescript
import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().min(2, '이름을 입력해주세요'),
  email: z.string().email('올바른 이메일을 입력해주세요'),
  phone: z.string().regex(/^01[016789]-?\d{3,4}-?\d{4}$/, '올바른 연락처를 입력해주세요'),
  company: z.string().optional(),
  projectType: z.enum(['website', 'ecommerce', 'marketing', 'other']),
  budget: z.enum(['under500', '500to1000', '1000to3000', 'over3000', 'undecided']).optional(),
  timeline: z.enum(['within1month', '1to3months', 'over3months', 'undecided']).optional(),
  description: z.string().min(10, '프로젝트 설명을 10자 이상 입력해주세요'),
  referenceUrl: z.string().url().optional().or(z.literal('')),
});
```

## UX 가이드
- **단계 분리 고려**: 필수 → 선택 2스텝, 또는 한 페이지 스크롤
- **실시간 검증**: 필드 blur 시 즉시 피드백
- **제출 버튼**: 로딩 상태 표시, 중복 제출 방지
- **성공 화면**: "감사합니다" + 예상 응답 시간 안내 + 카카오톡 추가 안내

## 제출 처리 흐름

```
폼 제출
├── 클라이언트: Zod 검증
├── API Route: /api/contact
│   ├── 서버 검증 (재검증)
│   ├── Supabase leads 테이블 INSERT
│   ├── 운영자 이메일 알림 (Resend 또는 Supabase Edge Function)
│   └── 200 응답
└── 클라이언트: 성공 화면 표시
```

## DB 스키마

```sql
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  company TEXT,
  project_type TEXT NOT NULL,
  budget TEXT,
  timeline TEXT,
  description TEXT NOT NULL,
  reference_url TEXT,
  source TEXT DEFAULT 'website',
  status TEXT DEFAULT 'new',
  locale TEXT DEFAULT 'ko',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS: 삽입은 누구나 (anon), 조회는 운영자만
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert leads"
ON leads FOR INSERT TO anon
WITH CHECK (true);
```

## 카카오톡 연동
- 오픈채팅 링크를 별도 버튼으로 배치
- 견적 폼과 병렬: "폼 작성이 번거로우시면 카카오톡으로 편하게 상담하세요"
- 모바일에서 하단 플로팅 버튼 (선택)

```tsx
<a
  href="https://open.kakao.com/o/{채팅방ID}"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 px-6 py-3 bg-[#FEE500] text-[#191919] rounded-lg"
>
  <KakaoIcon />
  카카오톡 상담
</a>
```

## 파일 구조
```
src/
├── app/[locale]/contact/
│   └── page.tsx
├── components/forms/
│   ├── ContactForm.tsx
│   ├── FormField.tsx
│   └── SuccessMessage.tsx
├── app/api/contact/
│   └── route.ts
└── lib/
    └── validators/
        └── contact.ts         # Zod 스키마
```

## 체크리스트
- [ ] 필수/선택 필드 구분 UI 명확
- [ ] 실시간 유효성 검증
- [ ] 서버 사이드 재검증
- [ ] Supabase 저장 확인
- [ ] 이메일 알림 (운영자)
- [ ] 성공/실패 피드백 UI
- [ ] 카카오톡 링크 동작
- [ ] 다국어 대응 (에러 메시지 포함)
- [ ] 스팸 방지 (honeypot 또는 rate limit)

## 참조
@/.agent/rules/security.md
@/.agent/rules/code-convention.md
