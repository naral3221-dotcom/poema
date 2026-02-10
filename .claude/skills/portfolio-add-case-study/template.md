# Case Study Data Template

Use this template when creating new case study entries in `src/data/case-studies/dummy.ts`.

```typescript
{
  id: 'unique-id',          // UUID-like or sequential
  slug: 'project-slug',     // URL-safe, lowercase, hyphens
  title: {
    ko: '프로젝트 제목',
    en: 'Project Title',
  },
  category: 'web',          // 'web' | 'ecommerce' | 'marketing'
  tags: {
    ko: ['태그1', '태그2', '태그3'],
    en: ['Tag 1', 'Tag 2', 'Tag 3'],
  },
  thumbnail: '/images/portfolio/project-slug/thumbnail.webp',
  overview: {
    ko: '프로젝트 개요 (2-3문장). 결과부터 먼저 언급하고, 배경을 설명합니다.',
    en: 'Project overview (2-3 sentences). Lead with the result, then provide context.',
  },
  challenge: {
    ko: '구체적인 비즈니스 과제. 수치를 포함하여 설명합니다.',
    en: 'Specific business challenge. Include concrete numbers.',
  },
  solution: {
    ko: 'POEMA의 접근 방식과 핵심 의사결정을 설명합니다.',
    en: 'Describe POEMA\'s approach and key technical decisions.',
  },
  techStack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  results: [
    {
      metric: { ko: '전환율', en: 'Conversion Rate' },
      before: '2.1%',
      after: '5.8%',
      improvement: '+176%',
    },
    {
      metric: { ko: '페이지 로딩 속도', en: 'Page Load Time' },
      before: '4.2s',
      after: '1.1s',
      improvement: '-74%',
    },
    {
      metric: { ko: '월 매출', en: 'Monthly Revenue' },
      before: '₩50M',
      after: '₩120M',
      improvement: '+140%',
    },
  ],
  images: [
    '/images/portfolio/project-slug/hero.webp',
    '/images/portfolio/project-slug/screenshot-1.webp',
    '/images/portfolio/project-slug/screenshot-2.webp',
  ],
  duration: {
    ko: '8주',
    en: '8 Weeks',
  },
  clientIndustry: {
    ko: '업종',
    en: 'Industry',
  },
  testimonial: {
    quote: {
      ko: '클라이언트 후기 인용문. 구체적인 칭찬과 비즈니스 성과를 포함합니다.',
      en: 'Client testimonial quote. Include specific praise and business outcome.',
    },
    author: {
      ko: '홍길동',
      en: 'John Doe',
    },
    role: {
      ko: 'CEO, 회사명',
      en: 'CEO, Company Name',
    },
  },
  liveUrl: 'https://example.com',
  publishedAt: '2024-06-15',
}
```

## Field Guidelines

### Required Fields (Never Leave Empty)
- `id`, `slug`, `title`, `category`, `tags`, `overview`
- `challenge`, `solution`, `techStack`, `results`
- `duration`, `clientIndustry`, `publishedAt`

### Optional Fields
- `thumbnail` - Path to webp image (can be empty string if no image)
- `images` - Array of image paths (can be empty array)
- `testimonial` - Client quote (can be omitted)
- `liveUrl` - Live project URL (can be omitted)

### Naming Conventions
- `slug`: lowercase, hyphens only, max 50 chars
- `id`: match slug or use unique identifier
- `publishedAt`: ISO 8601 date (YYYY-MM-DD)

### Content Quality
- `overview`: 2-3 sentences, lead with result
- `challenge`: Specific pain points with numbers
- `solution`: POEMA's unique approach
- `results`: 3-5 metrics with before/after
- `testimonial.quote`: 2-3 sentences, authentic voice
- `tags`: 3-5 relevant keywords per language
