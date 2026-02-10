import { BlogPost } from './types';

export const blogPosts: BlogPost[] = [
    {
        id: '1',
        slug: 'responsive-web-design-trends-2025',
        title: {
            ko: '2025년 반응형 웹디자인 트렌드 총정리',
            en: 'Complete Guide to Responsive Web Design Trends in 2025'
        },
        category: 'web-dev',
        tags: {
            ko: ['반응형 디자인', 'CSS', '모바일 퍼스트', 'UI/UX'],
            en: ['Responsive Design', 'CSS', 'Mobile First', 'UI/UX']
        },
        thumbnail: '/blog/responsive-design/thumb.jpg',
        excerpt: {
            ko: '모바일 트래픽이 전체의 70%를 넘어선 지금, 반응형 웹디자인은 선택이 아닌 필수입니다. 2025년 주목해야 할 핵심 트렌드를 살펴봅니다.',
            en: 'With mobile traffic exceeding 70% of all web traffic, responsive design is no longer optional. Let\'s explore the key trends to watch in 2025.'
        },
        content: {
            ko: `## 반응형 웹디자인, 왜 여전히 중요한가

2025년 현재, 전 세계 웹 트래픽의 약 72%가 모바일 기기에서 발생하고 있습니다. 이는 단순히 화면 크기에 맞추는 것을 넘어, 사용자의 컨텍스트와 디바이스 특성에 맞는 최적의 경험을 제공해야 한다는 의미입니다.

Google의 모바일 퍼스트 인덱싱이 완전히 정착된 지금, 반응형 디자인은 SEO 성과에도 직접적인 영향을 미칩니다. 모바일에서 제대로 작동하지 않는 사이트는 검색 순위에서 불이익을 받게 됩니다.

## 2025년 핵심 트렌드 5가지

### 1. 컨테이너 쿼리의 본격 활용
미디어 쿼리만으로는 한계가 있습니다. CSS Container Queries를 사용하면 부모 컨테이너의 크기에 따라 컴포넌트 스타일을 유동적으로 변경할 수 있어, 진정한 컴포넌트 기반 반응형 디자인이 가능합니다.

### 2. Fluid Typography와 Spacing
\`clamp()\` 함수를 활용한 유동적 타이포그래피가 표준이 되고 있습니다. 브레이크포인트 없이도 자연스럽게 크기가 변하는 텍스트와 여백을 구현할 수 있습니다.

### 3. 다크모드 대응 필수화
시스템 다크모드 설정을 자동으로 감지하고 대응하는 것이 사용자 기대치가 되었습니다. CSS 커스텀 프로퍼티를 활용한 테마 시스템 구축이 필수입니다.

### 4. 터치와 포인터 기반 인터랙션 분리
\`hover\` 이벤트에만 의존하던 시대는 끝났습니다. \`@media (pointer: coarse)\`와 \`@media (hover: none)\`을 활용해 터치 디바이스에 맞는 인터랙션을 별도로 설계해야 합니다.

### 5. 성능 중심 반응형 이미지
\`<picture>\` 태그와 \`srcset\`을 활용한 반응형 이미지 제공은 기본이고, AVIF/WebP 포맷 자동 전환과 레이지 로딩까지 고려한 성능 최적화가 중요합니다.

## 실무에서 바로 적용하는 방법

이러한 트렌드를 적용할 때 가장 중요한 것은 점진적 향상(Progressive Enhancement) 원칙입니다. 기본적인 콘텐츠 접근성을 보장하면서, 디바이스 능력에 따라 경험을 향상시키는 접근이 필요합니다.

POEMA에서는 모든 프로젝트에 이러한 최신 반응형 디자인 원칙을 적용하고 있습니다. 모바일 퍼스트로 설계하되, 데스크톱에서도 풍부한 경험을 제공하는 것이 저희의 철학입니다.`,
            en: `## Why Responsive Web Design Still Matters

As of 2025, approximately 72% of global web traffic comes from mobile devices. This means we need to go beyond simply adapting to screen sizes and provide optimal experiences tailored to user context and device capabilities.

With Google's mobile-first indexing now fully established, responsive design directly impacts SEO performance. Sites that don't work properly on mobile face penalties in search rankings.

## 5 Key Trends for 2025

### 1. Container Queries Go Mainstream
Media queries alone have limitations. CSS Container Queries allow component styles to change fluidly based on parent container size, enabling truly component-based responsive design.

### 2. Fluid Typography and Spacing
Fluid typography using the \`clamp()\` function is becoming standard. You can implement text and spacing that scales naturally without breakpoints.

### 3. Dark Mode Support is Essential
Automatically detecting and responding to system dark mode settings has become a user expectation. Building theme systems with CSS custom properties is now a must.

### 4. Separating Touch and Pointer Interactions
The era of relying solely on \`hover\` events is over. Using \`@media (pointer: coarse)\` and \`@media (hover: none)\`, you should design separate interactions for touch devices.

### 5. Performance-Focused Responsive Images
Responsive image delivery with \`<picture>\` tags and \`srcset\` is baseline. Performance optimization including automatic AVIF/WebP format switching and lazy loading is what matters now.

## How to Apply in Practice

The most important principle when applying these trends is Progressive Enhancement. You need an approach that guarantees basic content accessibility while enhancing the experience based on device capabilities.

At POEMA, we apply these latest responsive design principles to every project. Our philosophy is to design mobile-first while providing rich experiences on desktop as well.`
        },
        author: {
            name: 'Daniel Kim',
            role: { ko: '프론트엔드 리드 개발자', en: 'Lead Frontend Developer' }
        },
        publishedAt: '2025-05-10',
        readingTime: 8
    },
    {
        id: '2',
        slug: 'seo-optimization-guide-for-business',
        title: {
            ko: '비즈니스를 위한 SEO 최적화 완벽 가이드',
            en: 'The Complete SEO Optimization Guide for Business'
        },
        category: 'marketing',
        tags: {
            ko: ['SEO', '검색엔진최적화', '구글', '콘텐츠 마케팅'],
            en: ['SEO', 'Search Optimization', 'Google', 'Content Marketing']
        },
        thumbnail: '/blog/seo-guide/thumb.jpg',
        excerpt: {
            ko: '검색 결과 1페이지에 노출되는 것만으로 비즈니스가 달라집니다. 기술적 SEO부터 콘텐츠 전략까지, 실무에서 바로 쓸 수 있는 SEO 가이드를 공유합니다.',
            en: 'Being on page 1 of search results can transform your business. From technical SEO to content strategy, here\'s a practical guide you can use right away.'
        },
        content: {
            ko: `## SEO는 왜 가장 효율적인 마케팅 채널인가

유료 광고는 예산이 소진되면 노출이 멈추지만, SEO로 확보한 검색 순위는 지속적인 트래픽을 가져옵니다. 잘 최적화된 페이지 하나가 매달 수천 명의 잠재 고객을 유입시키는 영구 자산이 되는 것입니다.

실제로 B2B 기업의 경우, 의사결정자의 71%가 구매 과정에서 검색 엔진을 가장 먼저 사용한다는 통계가 있습니다. 고객이 당신을 찾고 있을 때, 거기에 있어야 합니다.

## 기술적 SEO: 검색 엔진이 좋아하는 사이트 만들기

### Core Web Vitals 최적화
Google은 사이트 속도와 사용자 경험을 순위 요소로 반영합니다. LCP(Largest Contentful Paint)는 2.5초 이내, CLS(Cumulative Layout Shift)는 0.1 이하를 목표로 해야 합니다.

### 구조화된 데이터(Schema Markup)
FAQ, 제품, 리뷰 등의 구조화된 데이터를 추가하면 리치 스니펫으로 표시되어 클릭률이 크게 올라갑니다. JSON-LD 형식을 사용하는 것이 Google 권장 사항입니다.

### 크롤링과 인덱싱 관리
sitemap.xml과 robots.txt를 올바르게 설정하고, 불필요한 페이지의 인덱싱을 막아 크롤링 예산을 효율적으로 사용해야 합니다. 대규모 사이트일수록 이 부분이 중요합니다.

## 콘텐츠 SEO: 사용자와 검색 엔진을 동시에 만족시키기

키워드 리서치는 SEO의 기본입니다. 검색 볼륨이 높으면서도 경쟁이 적은 롱테일 키워드를 발굴하고, 사용자의 검색 의도에 정확히 부합하는 콘텐츠를 제작해야 합니다.

POEMA에서는 기술적 SEO 설정부터 콘텐츠 전략 수립까지 통합적인 SEO 서비스를 제공합니다. 단순한 순위 향상이 아닌, 실제 비즈니스 성과로 이어지는 SEO를 추구합니다.`,
            en: `## Why SEO is the Most Efficient Marketing Channel

Paid advertising stops generating exposure when your budget runs out, but search rankings achieved through SEO bring continuous traffic. A single well-optimized page becomes a permanent asset that brings thousands of potential customers every month.

In fact, statistics show that 71% of B2B decision-makers use search engines first in their purchasing process. When customers are looking for you, you need to be there.

## Technical SEO: Building Sites That Search Engines Love

### Core Web Vitals Optimization
Google factors site speed and user experience into rankings. You should aim for LCP (Largest Contentful Paint) under 2.5 seconds and CLS (Cumulative Layout Shift) below 0.1.

### Structured Data (Schema Markup)
Adding structured data for FAQs, products, and reviews can display rich snippets that significantly increase click-through rates. Using JSON-LD format is Google's recommendation.

### Crawling and Indexing Management
Properly configure sitemap.xml and robots.txt, and block unnecessary page indexing to use your crawl budget efficiently. This becomes more critical for large-scale sites.

## Content SEO: Satisfying Users and Search Engines Simultaneously

Keyword research is the foundation of SEO. You need to discover long-tail keywords with high search volume but low competition, and create content that precisely matches user search intent.

At POEMA, we provide integrated SEO services from technical setup to content strategy. We pursue SEO that leads to real business results, not just ranking improvements.`
        },
        author: {
            name: 'Jiyoung Park',
            role: { ko: '디지털 마케팅 매니저', en: 'Digital Marketing Manager' }
        },
        publishedAt: '2025-04-22',
        readingTime: 10
    },
    {
        id: '3',
        slug: 'shopify-vs-cafe24-comparison',
        title: {
            ko: 'Shopify vs 카페24, 어떤 플랫폼을 선택해야 할까?',
            en: 'Shopify vs Cafe24: Which Platform Should You Choose?'
        },
        category: 'ecommerce',
        tags: {
            ko: ['Shopify', '카페24', '이커머스', '자사몰'],
            en: ['Shopify', 'Cafe24', 'E-commerce', 'D2C']
        },
        thumbnail: '/blog/shopify-cafe24/thumb.jpg',
        excerpt: {
            ko: '자사몰 구축 시 가장 많이 비교하는 Shopify와 카페24. 비용, 기능, 확장성, 글로벌 대응까지 실무 경험을 바탕으로 솔직하게 비교합니다.',
            en: 'Shopify and Cafe24 are the most compared platforms for building D2C stores. An honest comparison based on real experience covering cost, features, scalability, and global reach.'
        },
        content: {
            ko: `## 자사몰 시대, 플랫폼 선택이 성패를 좌우한다

쿠팡, 네이버 스마트스토어에만 의존하던 시대에서 벗어나, 브랜드만의 자사몰을 구축하는 기업이 빠르게 늘고 있습니다. 수수료 절감, 고객 데이터 확보, 브랜드 경험 통제 등 자사몰의 장점이 명확하기 때문입니다.

하지만 "어떤 플랫폼으로 만들 것인가"라는 질문에서 많은 기업이 고민합니다. 한국 시장에서 가장 많이 비교되는 Shopify와 카페24, 두 플랫폼의 장단점을 실무 경험을 바탕으로 분석합니다.

## 비용 비교: 진짜 비용은 월 요금이 아니다

카페24는 기본 솔루션이 무료입니다. 하지만 유료 디자인 스킨, 추가 기능 모듈, PG 수수료를 합산하면 실제 운영 비용은 상당합니다. Shopify는 월 $39부터 시작하지만, 기본에 포함된 기능이 풍부하고 앱 생태계가 잘 갖춰져 있어 총 비용은 상황에 따라 비슷하거나 오히려 저렴할 수 있습니다.

## 기능 및 확장성

### 카페24의 강점
- 국내 PG사 연동이 간편합니다 (토스페이먼츠, KCP 등)
- 네이버 쇼핑, 쿠팡 등 국내 마켓플레이스 연동이 쉽습니다
- 국내 배송사 연동 및 송장 처리가 자연스럽습니다

### Shopify의 강점
- 해외 결제(PayPal, Stripe 등) 연동이 기본 탑재입니다
- 5,000개 이상의 앱 마켓으로 원하는 기능을 유연하게 추가할 수 있습니다
- 다국어/다통화 지원이 네이티브로 강력합니다
- 테마 시스템이 체계적이고 디자인 퀄리티가 높습니다

## POEMA의 추천

글로벌 진출을 목표로 한다면 Shopify를, 국내 시장에 집중하며 비용을 최소화하고 싶다면 카페24를 추천합니다. 다만 장기적으로는 두 플랫폼 모두 한계가 있을 수 있어, 비즈니스 규모와 방향성에 따른 맞춤 컨설팅을 받아보시길 권합니다.

POEMA에서는 두 플랫폼 모두 풍부한 구축 경험을 보유하고 있으며, 고객사의 상황에 맞는 최적의 솔루션을 제안합니다.`,
            en: `## In the D2C Era, Platform Choice Determines Success

More companies are rapidly moving beyond relying solely on marketplaces like Amazon or local platforms, building their own branded online stores. The advantages of D2C stores are clear: lower fees, customer data ownership, and brand experience control.

But many businesses struggle with the question: "Which platform should we build on?" Let's analyze the pros and cons of Shopify and Cafe24, the two most compared platforms in the Korean market, based on real project experience.

## Cost Comparison: The Real Cost Isn't Just the Monthly Fee

Cafe24's basic solution is free. However, when you add premium design skins, additional modules, and PG fees, the actual operating cost is substantial. Shopify starts at $39/month, but with rich built-in features and a well-established app ecosystem, the total cost can be similar or even lower depending on the situation.

## Features and Scalability

### Cafe24's Strengths
- Easy integration with Korean payment gateways (Toss Payments, KCP, etc.)
- Simple connection to local marketplaces like Naver Shopping and Coupang
- Natural integration with Korean shipping carriers and invoice processing

### Shopify's Strengths
- Global payment options (PayPal, Stripe, etc.) built in
- Over 5,000 apps in the marketplace for flexible feature additions
- Native and powerful multilingual/multi-currency support
- Systematic theme system with high design quality

## POEMA's Recommendation

If you're targeting global expansion, choose Shopify. If you're focused on the Korean market and want to minimize costs, Cafe24 is the way to go. However, both platforms may have limitations long-term, so we recommend consulting based on your business scale and direction.

At POEMA, we have extensive experience building on both platforms and propose optimal solutions tailored to each client's situation.`
        },
        author: {
            name: 'Minsoo Lee',
            role: { ko: '이커머스 컨설턴트', en: 'E-commerce Consultant' }
        },
        publishedAt: '2025-03-15',
        readingTime: 7
    },
    {
        id: '4',
        slug: 'landing-page-conversion-tips',
        title: {
            ko: '랜딩 페이지 전환율을 2배로 높이는 실전 팁',
            en: 'Practical Tips to Double Your Landing Page Conversion Rate'
        },
        category: 'tips',
        tags: {
            ko: ['랜딩 페이지', '전환율', 'CRO', 'A/B 테스트'],
            en: ['Landing Page', 'Conversion Rate', 'CRO', 'A/B Testing']
        },
        thumbnail: '/blog/landing-conversion/thumb.jpg',
        excerpt: {
            ko: '트래픽은 충분한데 전환이 안 된다면, 랜딩 페이지에 문제가 있을 확률이 높습니다. 전환율을 극적으로 개선한 실제 사례와 방법론을 공유합니다.',
            en: 'If you have enough traffic but poor conversions, your landing page is likely the problem. We share real cases and methodologies that dramatically improved conversion rates.'
        },
        content: {
            ko: `## 전환율 1% 차이가 만드는 엄청난 비즈니스 임팩트

월 방문자 10,000명인 사이트에서 전환율이 1%에서 3%로 올라가면, 매달 200명의 추가 고객을 확보하게 됩니다. 유입을 늘리는 것보다 전환율을 개선하는 것이 비용 대비 효과가 훨씬 큽니다.

많은 기업이 광고비를 늘리는 데만 집중하지만, 정작 광고로 유입된 사용자를 제대로 전환시키지 못하는 경우가 빈번합니다. 물 새는 바가지에 물을 붓는 격입니다.

## 검증된 전환율 최적화 기법

### 1. 히어로 섹션 3초 법칙
사용자가 랜딩 페이지에 도달한 후 3초 안에 "여기서 무엇을 얻을 수 있는지"를 명확하게 전달해야 합니다. 헤드라인은 기능이 아닌 혜택(benefit) 중심으로 작성하세요.

### 2. CTA(Call-to-Action) 버튼 최적화
"자세히 보기"보다 "무료 견적 받기", "지금 시작하기"처럼 구체적인 행동을 제시하세요. 버튼 색상은 페이지의 주요 색상과 대비되어야 하며, 접히는 영역(above the fold) 안에 반드시 첫 번째 CTA가 위치해야 합니다.

### 3. 사회적 증거(Social Proof) 배치
고객 후기, 클라이언트 로고, 수치 기반 성과는 신뢰를 구축합니다. 특히 구체적인 숫자가 포함된 후기("매출이 230% 증가했습니다")가 일반적인 칭찬보다 훨씬 효과적입니다.

### 4. 폼 필드 최소화
필수 정보만 요청하세요. 폼 필드를 11개에서 4개로 줄였을 때 전환율이 120% 증가한 사례가 있습니다. 이름과 이메일(또는 전화번호)만으로 충분합니다.

## A/B 테스트로 검증하기

직감이 아닌 데이터로 판단하세요. 헤드라인, CTA 문구, 레이아웃 등 한 번에 하나의 요소만 변경하여 테스트하고, 충분한 샘플이 모일 때까지 기다린 후 결과를 판단해야 합니다.

POEMA에서는 랜딩 페이지 기획부터 A/B 테스트 셋업까지, 전환율 중심의 웹사이트 제작을 지원합니다.`,
            en: `## The Massive Business Impact of a 1% Conversion Difference

If a site with 10,000 monthly visitors sees its conversion rate go from 1% to 3%, that's 200 additional customers every month. Improving conversion rates is far more cost-effective than increasing traffic.

Many companies focus solely on increasing ad spend, but frequently fail to convert the users brought in by those ads. It's like pouring water into a leaky bucket.

## Proven Conversion Rate Optimization Techniques

### 1. The 3-Second Rule for Hero Sections
Within 3 seconds of landing on your page, users must clearly understand "what they can get here." Write headlines focused on benefits, not features.

### 2. CTA (Call-to-Action) Button Optimization
Instead of "Learn More," use specific actions like "Get a Free Quote" or "Start Now." Button colors should contrast with the page's primary colors, and the first CTA must be positioned above the fold.

### 3. Social Proof Placement
Customer testimonials, client logos, and data-driven results build trust. Testimonials with specific numbers ("Revenue increased by 230%") are far more effective than general praise.

### 4. Minimize Form Fields
Only ask for essential information. There are cases where reducing form fields from 11 to 4 increased conversions by 120%. Name and email (or phone number) is enough.

## Validate with A/B Testing

Make decisions based on data, not intuition. Change only one element at a time -- headline, CTA copy, layout -- and wait until you have sufficient sample size before drawing conclusions.

At POEMA, we support conversion-focused website development from landing page planning to A/B test setup.`
        },
        author: {
            name: 'Soyeon Han',
            role: { ko: 'UX 디자이너', en: 'UX Designer' }
        },
        publishedAt: '2025-02-28',
        readingTime: 6
    },
    {
        id: '5',
        slug: 'building-fast-websites-with-nextjs',
        title: {
            ko: 'Next.js로 빠르고 강력한 웹사이트 만들기',
            en: 'Building Fast and Powerful Websites with Next.js'
        },
        category: 'web-dev',
        tags: {
            ko: ['Next.js', 'React', '웹 성능', 'SSR'],
            en: ['Next.js', 'React', 'Web Performance', 'SSR']
        },
        thumbnail: '/blog/nextjs-fast/thumb.jpg',
        excerpt: {
            ko: 'Next.js는 왜 현대 웹 개발의 표준이 되었을까요? SSR, SSG, ISR을 활용한 성능 최적화부터 실전 프로젝트 적용까지 상세히 다룹니다.',
            en: 'Why has Next.js become the standard for modern web development? From performance optimization with SSR, SSG, and ISR to real-world project implementation.'
        },
        content: {
            ko: `## Next.js가 선택이 아닌 표준이 된 이유

React만으로 웹사이트를 만들던 시대는 지났습니다. SEO, 초기 로딩 성능, 개발자 경험(DX) 모든 면에서 Next.js가 압도적인 이점을 제공하기 때문입니다. 실제로 Fortune 500 기업의 상당수가 Next.js를 채택하고 있습니다.

Next.js의 가장 큰 장점은 렌더링 전략의 유연성입니다. 페이지별로 SSR(Server-Side Rendering), SSG(Static Site Generation), ISR(Incremental Static Regeneration)을 선택적으로 적용할 수 있어, 각 페이지의 특성에 맞는 최적의 전략을 세울 수 있습니다.

## 핵심 성능 최적화 전략

### App Router와 서버 컴포넌트 활용
Next.js 13 이후 도입된 App Router와 React Server Components를 활용하면, 클라이언트로 전송되는 JavaScript 번들 크기를 획기적으로 줄일 수 있습니다. 데이터 페칭이 서버에서 이루어지므로 워터폴 현상도 방지됩니다.

### 이미지 최적화
Next.js의 \`<Image>\` 컴포넌트는 자동으로 WebP/AVIF 변환, 적절한 크기 조절, 레이지 로딩을 처리합니다. 이것만으로도 LCP 점수가 크게 개선됩니다.

### 폰트 최적화
\`next/font\`를 사용하면 Google Fonts를 빌드 타임에 미리 로드하고 레이아웃 시프트를 방지할 수 있습니다. CLS 점수 개선에 직접적인 효과가 있습니다.

### 라우트 기반 코드 스플리팅
App Router는 자동으로 라우트별 코드 스플리팅을 수행합니다. 사용자가 방문하는 페이지에 필요한 코드만 로드되므로, 초기 로딩 시간이 최소화됩니다.

## 실전 적용 사례

POEMA에서 진행한 최근 프로젝트에서는 기존 React SPA를 Next.js로 마이그레이션하여 LCP를 4.2초에서 1.1초로 단축하고, First Input Delay를 200ms에서 50ms로 개선했습니다. 검색 유입도 마이그레이션 후 3개월 만에 180% 증가했습니다.

빠른 웹사이트는 단순히 기술적 성과가 아닙니다. 사용자 경험의 향상이자, 비즈니스 성과의 향상입니다.`,
            en: `## Why Next.js Has Become the Standard, Not Just an Option

The era of building websites with React alone is over. Next.js provides overwhelming advantages in SEO, initial loading performance, and developer experience (DX). In fact, a significant number of Fortune 500 companies have adopted Next.js.

The greatest advantage of Next.js is rendering strategy flexibility. You can selectively apply SSR (Server-Side Rendering), SSG (Static Site Generation), and ISR (Incremental Static Regeneration) per page, allowing optimal strategies for each page's characteristics.

## Core Performance Optimization Strategies

### Leveraging App Router and Server Components
Using App Router and React Server Components introduced in Next.js 13+, you can dramatically reduce the JavaScript bundle size sent to clients. Data fetching happens on the server, preventing waterfall issues.

### Image Optimization
Next.js's \`<Image>\` component automatically handles WebP/AVIF conversion, proper sizing, and lazy loading. This alone significantly improves LCP scores.

### Font Optimization
Using \`next/font\`, you can preload Google Fonts at build time and prevent layout shifts. This has a direct effect on improving CLS scores.

### Route-Based Code Splitting
App Router automatically performs route-based code splitting. Only the code needed for the page the user visits is loaded, minimizing initial load time.

## Real-World Application

In a recent POEMA project, we migrated an existing React SPA to Next.js, reducing LCP from 4.2 seconds to 1.1 seconds and improving First Input Delay from 200ms to 50ms. Search traffic also increased by 180% within 3 months after migration.

A fast website isn't just a technical achievement. It's an improvement in user experience and business performance.`
        },
        author: {
            name: 'Daniel Kim',
            role: { ko: '프론트엔드 리드 개발자', en: 'Lead Frontend Developer' }
        },
        publishedAt: '2025-02-10',
        readingTime: 9
    },
    {
        id: '6',
        slug: 'sns-marketing-strategy-2025',
        title: {
            ko: '2025년 SNS 마케팅 전략: 플랫폼별 공략법',
            en: 'SNS Marketing Strategy 2025: Platform-Specific Tactics'
        },
        category: 'marketing',
        tags: {
            ko: ['SNS 마케팅', '인스타그램', '틱톡', '콘텐츠 전략'],
            en: ['Social Media Marketing', 'Instagram', 'TikTok', 'Content Strategy']
        },
        thumbnail: '/blog/sns-marketing/thumb.jpg',
        excerpt: {
            ko: '인스타그램, 틱톡, 유튜브 쇼츠까지. 각 플랫폼의 알고리즘 특성을 이해하고 맞춤형 콘텐츠 전략으로 SNS 마케팅 성과를 극대화하세요.',
            en: 'From Instagram to TikTok and YouTube Shorts. Understand each platform\'s algorithm and maximize your social media marketing results with tailored content strategies.'
        },
        content: {
            ko: `## SNS 마케팅, 왜 아직도 해야 하는가

"SNS 마케팅은 효과가 떨어졌다"는 말을 종종 듣습니다. 하지만 이는 정확하지 않습니다. 오래된 방식의 SNS 마케팅이 효과가 떨어진 것이지, SNS 자체의 영향력은 오히려 커지고 있습니다.

2025년 기준 한국인의 일평균 SNS 사용 시간은 2시간 15분입니다. 고객이 하루에 2시간 이상 머무는 채널을 무시할 수는 없습니다. 문제는 "할 것인가"가 아니라 "어떻게 할 것인가"입니다.

## 플랫폼별 알고리즘 이해와 전략

### 인스타그램: 릴스 중심 전략
인스타그램은 릴스(Reels)에 압도적인 리치를 부여하고 있습니다. 피드 포스트 대비 릴스의 도달률이 3~5배 높습니다. 15~30초 길이의 짧고 임팩트 있는 영상으로 브랜드 인지도를 빠르게 확산시킬 수 있습니다. 캐러셀(슬라이드) 포스트도 여전히 높은 저장률을 보여주므로, 교육적 콘텐츠에 적극 활용하세요.

### 틱톡: 트렌드 탑승과 진정성
틱톡의 알고리즘은 팔로워 수보다 콘텐츠의 질을 우선합니다. 소규모 계정도 바이럴될 수 있는 유일한 플랫폼입니다. 핵심은 트렌드 사운드와 포맷을 빠르게 차용하되, 브랜드만의 색깔을 입히는 것입니다. 과도하게 세련된 영상보다 날것의 진정성 있는 콘텐츠가 더 높은 반응을 얻습니다.

### 유튜브 쇼츠: 검색 유입과 장기 자산
유튜브 쇼츠의 강점은 Google 검색과 연계된다는 점입니다. 쇼츠로 유입된 사용자를 긴 형식의 유튜브 영상이나 웹사이트로 전환시키는 퍼널 전략이 효과적입니다.

## 콘텐츠 기획 프레임워크

성공적인 SNS 콘텐츠는 세 가지 유형의 균형으로 이루어집니다: 교육 콘텐츠(40%), 엔터테인먼트 콘텐츠(30%), 프로모션 콘텐츠(30%). 이 비율을 유지하면서 꾸준히 발행하는 것이 알고리즘에 유리합니다.

POEMA에서는 SNS 콘텐츠 기획부터 제작, 광고 운영까지 통합 소셜 마케팅 서비스를 제공합니다. 데이터 기반으로 전략을 수립하고, 매월 성과 리포트와 함께 개선점을 도출합니다.`,
            en: `## Why You Still Need SNS Marketing

We often hear that "SNS marketing has lost its effectiveness." But this isn't accurate. It's the old-fashioned approach to SNS marketing that has lost effectiveness -- the influence of social media itself has only grown.

As of 2025, the average Korean spends 2 hours and 15 minutes per day on social media. You can't ignore a channel where customers spend over 2 hours daily. The question isn't "whether to do it" but "how to do it."

## Understanding Platform Algorithms and Strategies

### Instagram: Reels-First Strategy
Instagram gives overwhelming reach to Reels. Reels have 3-5x higher reach compared to feed posts. Short, impactful videos of 15-30 seconds can rapidly spread brand awareness. Carousel (slide) posts still show high save rates, so actively use them for educational content.

### TikTok: Trend Surfing and Authenticity
TikTok's algorithm prioritizes content quality over follower count. It's the only platform where small accounts can go viral. The key is to quickly adopt trending sounds and formats while adding your brand's unique flavor. Raw, authentic content gets higher engagement than overly polished videos.

### YouTube Shorts: Search Traffic and Long-Term Assets
YouTube Shorts' strength is its integration with Google Search. A funnel strategy that converts Shorts viewers to long-form YouTube videos or websites is highly effective.

## Content Planning Framework

Successful SNS content is built on a balance of three types: educational content (40%), entertainment content (30%), and promotional content (30%). Consistently publishing while maintaining this ratio is favorable for algorithms.

At POEMA, we provide integrated social marketing services from SNS content planning and production to ad management. We establish data-driven strategies and derive improvements with monthly performance reports.`
        },
        author: {
            name: 'Jiyoung Park',
            role: { ko: '디지털 마케팅 매니저', en: 'Digital Marketing Manager' }
        },
        publishedAt: '2025-01-20',
        readingTime: 8
    },
    {
        id: '7',
        slug: 'portfolio-website-complete-guide-2025',
        title: {
            ko: '포트폴리오 사이트 제작 완벽 가이드 2025',
            en: 'The Complete Guide to Building a Portfolio Website in 2025'
        },
        category: 'web-dev',
        tags: {
            ko: ['포트폴리오', '웹사이트 제작', '개인 브랜딩', '프리랜서'],
            en: ['Portfolio', 'Website Development', 'Personal Branding', 'Freelancer']
        },
        thumbnail: '/blog/portfolio-guide/thumb.jpg',
        excerpt: {
            ko: '포트폴리오 사이트는 단순한 작업물 모음이 아닙니다. 클라이언트를 설득하고 기회를 만드는 비즈니스 도구입니다. 2025년에 맞는 포트폴리오 제작 전략을 소개합니다.',
            en: 'A portfolio site is more than a collection of work. It is a business tool that persuades clients and creates opportunities. Here is the definitive 2025 portfolio strategy.'
        },
        content: {
            ko: `## 포트폴리오 사이트, 왜 지금 다시 주목받는가

2025년 현재, 프리랜서와 에이전시 시장은 그 어느 때보다 치열합니다. 클라이언트는 프로젝트를 의뢰하기 전에 반드시 포트폴리오를 확인하며, 첫인상이 계약 성사를 좌우합니다. 단순히 작업물을 나열하는 것이 아니라, 전문성과 신뢰를 전달하는 전략적 도구로서 포트폴리오 사이트를 설계해야 합니다.

Notion이나 Behance 같은 플랫폼도 좋지만, 독립적인 포트폴리오 사이트를 갖추면 브랜드 인지도와 검색엔진 노출에서 확연한 차이가 납니다. 실제로 자체 도메인을 가진 포트폴리오는 플랫폼 의존형 대비 검색 유입이 평균 3배 이상 높습니다.

## 포트폴리오 사이트 필수 구성 요소

### 1. 임팩트 있는 히어로 섹션
방문자가 사이트에 도착한 순간 "이 사람(팀)이 무엇을 잘하는지"를 즉시 파악할 수 있어야 합니다. 직관적인 타이틀, 핵심 역량 키워드, 대표 프로젝트 비주얼을 히어로 영역에 배치하세요. 3초 안에 첫인상이 결정됩니다.

### 2. 케이스 스터디 중심의 프로젝트 전시
완성된 결과물 스크린샷만 보여주는 시대는 지났습니다. 클라이언트가 알고 싶은 것은 과정입니다. 각 프로젝트에 대해 다음을 포함하세요:
- **프로젝트 배경**: 클라이언트의 과제와 목표
- **접근 방식**: 문제를 어떻게 분석하고 해결했는지
- **결과와 성과**: 구체적인 수치(전환율 향상, 트래픽 증가 등)
- **사용 기술**: 기술 스택과 도구

### 3. 자기소개와 팀 소개
사람들은 서비스가 아니라 사람에게 일을 맡깁니다. 경력, 전문 분야, 작업 철학을 진정성 있게 전달하세요. 프로필 사진을 포함하면 신뢰도가 35% 향상된다는 연구 결과도 있습니다.

### 4. 명확한 CTA(Call-to-Action)
포트폴리오를 둘러본 방문자가 다음 행동을 할 수 있도록 문의 폼, 이메일 링크, 캘린더 예약 버튼 등을 눈에 띄게 배치하세요. 모든 페이지에 CTA가 존재해야 합니다.

### 5. 클라이언트 후기와 사회적 증거
실제 클라이언트의 추천사, 협업 기업 로고, 수상 이력 등은 강력한 신뢰 요소입니다. 가능하다면 구체적인 성과 수치가 포함된 후기를 배치하세요.

## 기술 스택 선택 가이드

### Next.js + Vercel 조합 (추천)
React 기반으로 빠르고 SEO 친화적인 사이트를 만들 수 있습니다. SSG(Static Site Generation)를 활용하면 빌드 시 HTML이 생성되어 로딩 속도가 매우 빠르고, Vercel에 무료로 배포할 수 있습니다. 개발자 포트폴리오에 가장 적합합니다.

### WordPress + Elementor
코딩 없이도 시각적으로 뛰어난 사이트를 만들 수 있습니다. 디자이너나 비개발 직군에게 적합하며, 다양한 테마와 플러그인 생태계가 강점입니다.

### Webflow
코드와 디자인의 중간 지점으로, 인터랙티브한 애니메이션과 CMS 기능을 노코드로 구현할 수 있습니다. 에이전시급 포트폴리오에 적합합니다.

## SEO와 성능 최적화

포트폴리오도 검색에 노출되어야 합니다. 다음 사항을 반드시 적용하세요:
- 각 프로젝트 페이지에 고유한 메타 타이틀과 디스크립션 작성
- 이미지에 alt 태그와 WebP 포맷 적용
- Core Web Vitals(LCP, FID, CLS) 기준 충족
- 구조화된 데이터(JSON-LD)로 검색 결과 강화
- Open Graph 태그로 소셜 미디어 공유 최적화

## POEMA의 포트폴리오 제작 서비스

POEMA는 프리랜서부터 에이전시까지, 다양한 규모의 포트폴리오 사이트를 제작해 왔습니다. 단순한 템플릿 적용이 아닌, 비즈니스 전략에 맞는 맞춤형 포트폴리오를 설계합니다. 기획부터 디자인, 개발, SEO 설정까지 원스톱으로 진행하며, 완성 후에도 지속적인 관리를 지원합니다.`,
            en: `## Why Portfolio Websites Are Getting More Attention Than Ever

In 2025, the freelancer and agency market is more competitive than ever. Clients always check portfolios before commissioning a project, and the first impression determines whether a deal closes. A portfolio site must be designed as a strategic tool that conveys expertise and trust, not just a list of past work.

Platforms like Notion or Behance are fine, but having an independent portfolio site makes a clear difference in brand recognition and search engine visibility. In fact, portfolios with their own domain see an average of three times more search traffic compared to platform-dependent alternatives.

## Essential Components of a Portfolio Site

### 1. Impactful Hero Section
The moment a visitor arrives, they should immediately understand what you or your team excels at. Place an intuitive title, core competency keywords, and flagship project visuals in the hero area. The first impression is made within three seconds.

### 2. Case Study-Driven Project Showcase
The era of showing only finished screenshots is over. What clients want to see is the process. For each project, include the following:
- **Project Background**: The client's challenge and goals
- **Approach**: How you analyzed and solved the problem
- **Results and Impact**: Concrete metrics such as conversion rate improvement or traffic growth
- **Tech Stack**: Technologies and tools used

### 3. About You and Your Team
People hire people, not services. Communicate your experience, specialization, and work philosophy authentically. Research shows that including a profile photo increases trust by 35%.

### 4. Clear CTA (Call-to-Action)
Make it easy for visitors to take the next step with a contact form, email link, or calendar booking button placed prominently. Every page should have a CTA.

### 5. Client Testimonials and Social Proof
Real client endorsements, partner company logos, and awards are powerful trust signals. If possible, include testimonials with specific performance metrics.

## Tech Stack Selection Guide

### Next.js + Vercel (Recommended)
Build fast, SEO-friendly sites with React. Using SSG (Static Site Generation), HTML is generated at build time for blazing-fast load speeds, and you can deploy for free on Vercel. This is the best choice for developer portfolios.

### WordPress + Elementor
Create visually stunning sites without coding. Suited for designers and non-developer professionals, with a diverse theme and plugin ecosystem.

### Webflow
A middle ground between code and design. Webflow allows interactive animations and CMS functionality in a no-code environment, ideal for agency-level portfolios.

## SEO and Performance Optimization

Your portfolio needs to appear in search results. Make sure to implement the following:
- Write unique meta titles and descriptions for each project page
- Apply alt tags and WebP format to images
- Meet Core Web Vitals standards (LCP, FID, CLS)
- Enhance search results with structured data (JSON-LD)
- Optimize social media sharing with Open Graph tags

## POEMA's Portfolio Creation Service

POEMA has built portfolio sites of all scales, from freelancers to agencies. Rather than simply applying templates, we design custom portfolios aligned with your business strategy. We handle everything from planning and design to development and SEO setup in a one-stop process, with ongoing maintenance support after launch.`
        },
        author: {
            name: 'Daniel Kim',
            role: { ko: '프론트엔드 리드 개발자', en: 'Lead Frontend Developer' }
        },
        publishedAt: '2025-06-15',
        readingTime: 10
    },
    {
        id: '8',
        slug: 'nextjs-seo-optimization-techniques',
        title: {
            ko: 'Next.js SEO 최적화 실전 테크닉',
            en: 'Practical Next.js SEO Optimization Techniques'
        },
        category: 'web-dev',
        tags: {
            ko: ['Next.js', 'SEO', '메타데이터', '구조화 데이터', '성능 최적화'],
            en: ['Next.js', 'SEO', 'Metadata', 'Structured Data', 'Performance']
        },
        thumbnail: '/blog/nextjs-seo/thumb.jpg',
        excerpt: {
            ko: 'Next.js의 강력한 SEO 기능을 제대로 활용하고 계신가요? App Router 기반의 메타데이터 관리부터 구조화 데이터, 사이트맵 자동화까지 실전에서 바로 쓰는 테크닉을 공유합니다.',
            en: 'Are you fully leveraging Next.js SEO capabilities? From App Router metadata management to structured data and sitemap automation, here are practical techniques you can use right away.'
        },
        content: {
            ko: `## Next.js가 SEO에 강력한 이유

전통적인 React SPA(Single Page Application)의 가장 큰 약점은 SEO였습니다. 클라이언트 사이드에서만 렌더링되기 때문에 검색 엔진 크롤러가 콘텐츠를 제대로 인식하지 못하는 문제가 있었습니다. Next.js는 서버 사이드 렌더링(SSR)과 정적 생성(SSG)을 기본 지원하여 이 문제를 근본적으로 해결합니다.

Next.js 13 이후 도입된 App Router는 SEO를 위한 기능을 더욱 체계적으로 제공합니다. 파일 기반 메타데이터, 자동 사이트맵 생성, robots.txt 관리까지 프레임워크 레벨에서 SEO를 지원하는 것은 Next.js만의 강점입니다.

## 메타데이터 최적화 실전

### generateMetadata를 활용한 동적 메타데이터

App Router에서는 각 페이지별로 \`generateMetadata\` 함수를 통해 동적으로 메타데이터를 생성할 수 있습니다. 블로그 포스트나 제품 페이지처럼 콘텐츠가 동적인 경우에 필수적입니다.

\`\`\`typescript
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost(params.slug);
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.thumbnail],
    },
  };
}
\`\`\`

핵심 포인트는 다음과 같습니다:
- **타이틀은 60자 이내로** 작성하여 검색 결과에서 잘리지 않도록 합니다
- **디스크립션은 155자 이내로** 핵심 키워드를 자연스럽게 포함합니다
- **Open Graph 이미지는 1200x630px** 비율로 제작하여 소셜 공유 시 최적화합니다

### 다국어 사이트의 메타데이터 관리

한국어와 영어를 동시에 지원하는 사이트에서는 \`alternates\`를 통해 hreflang 태그를 올바르게 설정해야 합니다. 이는 검색 엔진이 각 언어 버전을 정확히 이해하고 해당 언어 사용자에게 올바른 페이지를 제공하는 데 핵심적입니다.

## 구조화 데이터(JSON-LD) 구현

구조화 데이터를 추가하면 검색 결과에서 리치 스니펫으로 표시되어 클릭률(CTR)이 크게 향상됩니다. Next.js에서는 서버 컴포넌트에서 \`<script>\` 태그를 통해 쉽게 구현할 수 있습니다.

### 블로그 포스트 스키마

블로그 포스트에는 Article 또는 BlogPosting 스키마를 적용합니다. 작성자, 발행일, 수정일, 이미지 등의 정보를 포함하면 Google에서 풍부한 검색 결과를 보여줍니다.

### 서비스/비즈니스 스키마

서비스 페이지에는 Service 스키마를, 회사 소개에는 Organization 스키마를 적용합니다. LocalBusiness 스키마를 추가하면 지역 검색에서도 노출이 강화됩니다.

## 사이트맵과 robots.txt 자동화

### 동적 사이트맵 생성

Next.js App Router에서는 \`sitemap.ts\` 파일을 통해 동적으로 사이트맵을 생성할 수 있습니다. 블로그 포스트가 추가될 때마다 자동으로 사이트맵에 반영되므로, 수동 관리가 필요 없습니다.

사이트맵에서 주의할 점은 다음과 같습니다:
- 모든 공개 페이지를 포함하되, 검색에 노출되지 않아야 할 페이지는 제외
- \`lastModified\`를 실제 수정일로 설정하여 크롤러에게 정확한 정보 제공
- \`changeFrequency\`와 \`priority\`를 페이지 특성에 맞게 설정

### robots.txt 최적화

API 라우트나 관리자 페이지 등 크롤링이 불필요한 경로는 robots.txt에서 차단합니다. 사이트맵 URL도 명시적으로 포함하여 크롤러가 쉽게 찾을 수 있도록 합니다.

## Core Web Vitals 최적화

Google은 Core Web Vitals를 랭킹 시그널로 사용합니다. Next.js에서 이를 최적화하는 방법은 다음과 같습니다:

- **LCP 개선**: \`next/image\`의 \`priority\` 속성으로 히어로 이미지 우선 로드
- **CLS 방지**: \`next/font\`로 웹 폰트 FOUT 제거, 이미지에 width/height 명시
- **INP 개선**: 서버 컴포넌트 활용으로 클라이언트 JavaScript 최소화

## 실전 체크리스트

프로젝트에 SEO를 적용할 때 다음 체크리스트를 확인하세요:
1. 모든 페이지에 고유한 title과 description이 설정되어 있는가
2. Open Graph와 Twitter Card 메타태그가 포함되어 있는가
3. 구조화 데이터가 올바른 형식으로 추가되어 있는가
4. 사이트맵이 모든 공개 URL을 포함하고 있는가
5. 이미지에 alt 태그가 적절히 작성되어 있는가
6. Core Web Vitals 점수가 Good 범위에 있는가
7. 다국어 사이트의 hreflang 태그가 올바른가

POEMA에서는 Next.js 기반 프로젝트에 이러한 SEO 최적화를 기본으로 적용합니다. 기술적 SEO 설정에서부터 콘텐츠 전략까지, 검색 유입을 극대화하는 웹사이트를 만들어 드립니다.`,
            en: `## Why Next.js Is Powerful for SEO

The biggest weakness of traditional React SPAs (Single Page Applications) was SEO. Since rendering only happened on the client side, search engine crawlers often failed to properly recognize content. Next.js fundamentally solves this problem with built-in server-side rendering (SSR) and static generation (SSG).

The App Router, introduced after Next.js 13, provides even more systematic SEO support. File-based metadata, automatic sitemap generation, and robots.txt management at the framework level are unique strengths of Next.js.

## Metadata Optimization in Practice

### Dynamic Metadata with generateMetadata

In the App Router, you can dynamically generate metadata for each page through the \`generateMetadata\` function. This is essential for pages with dynamic content like blog posts or product pages.

\`\`\`typescript
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost(params.slug);
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.thumbnail],
    },
  };
}
\`\`\`

Key points to remember:
- **Keep titles under 60 characters** so they are not cut off in search results
- **Keep descriptions under 155 characters** and naturally include core keywords
- **Use 1200x630px images for Open Graph** to optimize social sharing

### Metadata Management for Multilingual Sites

For sites supporting both Korean and English, you must correctly configure hreflang tags through \`alternates\`. This is critical for search engines to understand each language version and serve the correct page to the right audience.

## Implementing Structured Data (JSON-LD)

Adding structured data displays rich snippets in search results, significantly improving click-through rates (CTR). In Next.js, this can be easily implemented via \`<script>\` tags in server components.

### Blog Post Schema

Apply Article or BlogPosting schema to blog posts. Including author, publication date, modification date, and image information helps Google display rich search results.

### Service and Business Schema

Apply Service schema to service pages and Organization schema to about pages. Adding LocalBusiness schema strengthens visibility in local search results.

## Sitemap and robots.txt Automation

### Dynamic Sitemap Generation

In Next.js App Router, you can dynamically generate sitemaps via a \`sitemap.ts\` file. New blog posts are automatically reflected in the sitemap, eliminating the need for manual updates.

Key considerations for sitemaps:
- Include all public pages but exclude pages that should not appear in search
- Set \`lastModified\` to actual modification dates for accurate crawler information
- Configure \`changeFrequency\` and \`priority\` according to page characteristics

### robots.txt Optimization

Block unnecessary paths like API routes and admin pages in robots.txt. Explicitly include the sitemap URL so crawlers can find it easily.

## Core Web Vitals Optimization

Google uses Core Web Vitals as a ranking signal. Here is how to optimize them in Next.js:

- **Improve LCP**: Use the \`priority\` attribute on \`next/image\` for hero images
- **Prevent CLS**: Use \`next/font\` to eliminate web font FOUT and specify width/height on images
- **Improve INP**: Minimize client-side JavaScript by leveraging server components

## Practical Checklist

When applying SEO to your project, verify the following:
1. Every page has a unique title and description
2. Open Graph and Twitter Card meta tags are included
3. Structured data is added in the correct format
4. The sitemap includes all public URLs
5. Images have properly written alt tags
6. Core Web Vitals scores are in the Good range
7. Multilingual hreflang tags are correct

At POEMA, we apply these SEO optimizations as standard on all Next.js projects. From technical SEO setup to content strategy, we build websites that maximize search traffic.`
        },
        author: {
            name: 'Daniel Kim',
            role: { ko: '프론트엔드 리드 개발자', en: 'Lead Frontend Developer' }
        },
        publishedAt: '2025-06-02',
        readingTime: 12
    },
    {
        id: '9',
        slug: 'web-design-portfolio-trends-2025',
        title: {
            ko: '2025 웹 디자인 포트폴리오 트렌드',
            en: '2025 Web Design Portfolio Trends'
        },
        category: 'tips',
        tags: {
            ko: ['웹 디자인', '포트폴리오 트렌드', 'UI 디자인', '인터랙션'],
            en: ['Web Design', 'Portfolio Trends', 'UI Design', 'Interaction']
        },
        thumbnail: '/blog/design-trends/thumb.jpg',
        excerpt: {
            ko: '2025년 웹 디자인 포트폴리오는 어떻게 변하고 있을까요? 미니멀리즘의 진화부터 인터랙티브 스토리텔링까지, 주목해야 할 핵심 트렌드를 정리했습니다.',
            en: 'How are web design portfolios evolving in 2025? From the evolution of minimalism to interactive storytelling, here are the key trends you need to know.'
        },
        content: {
            ko: `## 포트폴리오 디자인, 왜 트렌드를 알아야 하는가

웹 디자이너에게 포트폴리오 사이트는 곧 명함이자 첫인상입니다. 아무리 뛰어난 실력을 갖추고 있어도, 포트폴리오 사이트 자체가 시대에 뒤떨어져 보인다면 클라이언트에게 신뢰를 주기 어렵습니다. 포트폴리오 디자인 트렌드를 파악하는 것은 단순한 유행 따라가기가 아니라, 전문성을 증명하는 방법입니다.

2025년의 웹 디자인 포트폴리오 트렌드는 기술적 발전과 사용자 기대치의 변화를 동시에 반영하고 있습니다. 단순히 예쁜 사이트를 넘어, 몰입감 있고 기억에 남는 경험을 제공하는 것이 핵심입니다.

## 2025년 핵심 트렌드

### 1. 벤토 그리드(Bento Grid) 레이아웃

Apple의 발표자료에서 영감을 받은 벤토 그리드 레이아웃이 포트폴리오에서 대세가 되고 있습니다. 다양한 크기의 카드를 격자 형태로 배치하여 프로젝트, 스킬, 자기소개 등의 정보를 한눈에 보여주는 방식입니다.

벤토 그리드의 장점은 정보의 계층 구조를 시각적으로 명확하게 전달한다는 것입니다. 중요한 프로젝트는 큰 카드로, 부가 정보는 작은 카드로 배치하여 자연스러운 시선 흐름을 유도합니다. CSS Grid의 \`grid-template-areas\`를 활용하면 반응형 대응도 유연하게 할 수 있습니다.

### 2. 스크롤 기반 스토리텔링

단순히 프로젝트를 나열하는 대신, 스크롤에 따라 이야기가 전개되는 내러티브 구조가 인기를 끌고 있습니다. 스크롤 트리거 애니메이션, 패럴랙스 효과, 프로그레시브 디스클로저를 활용하여 방문자의 참여를 유도합니다.

GSAP(GreenSock)이나 Framer Motion 같은 애니메이션 라이브러리와 Intersection Observer API를 조합하면, 성능 저하 없이 부드러운 스크롤 경험을 구현할 수 있습니다. 과도한 애니메이션은 오히려 역효과를 내므로, 콘텐츠를 보조하는 수준으로 절제하는 것이 중요합니다.

### 3. 다크모드 기본 디자인

다크모드가 단순한 옵션을 넘어 기본 디자인으로 자리잡고 있습니다. 특히 디자이너와 개발자 포트폴리오에서는 다크 배경이 작업물의 색감과 디테일을 더 돋보이게 만들기 때문에 선호됩니다.

다크모드 디자인 시 주의할 점은 순수 검정(#000000)을 피하는 것입니다. 약간의 색조가 가미된 다크 톤(예: #0A0A0F, #1A1A2E)을 사용하면 눈의 피로가 줄고 세련된 느낌을 줄 수 있습니다. 라이트모드 토글도 반드시 제공하여 사용자 선택권을 보장하세요.

### 4. 마이크로 인터랙션과 커서 효과

마우스 커서를 커스텀하거나, 호버 시 카드가 3D로 기울어지는 효과, 마그네틱 버튼 등 섬세한 인터랙션이 포트폴리오의 품질을 높입니다. 이러한 디테일은 "이 사람은 UX를 정말 신경 쓴다"는 인상을 줍니다.

단, 접근성을 반드시 고려해야 합니다. \`prefers-reduced-motion\` 미디어 쿼리를 활용하여 모션 민감 사용자에게는 애니메이션을 줄이거나 비활성화해야 합니다.

### 5. 가변 폰트와 타이포그래피 중심 디자인

이미지보다 타이포그래피를 중심에 둔 디자인이 부상하고 있습니다. 가변 폰트(Variable Fonts)를 활용하면 하나의 폰트 파일로 다양한 굵기와 스타일을 표현할 수 있어, 성능과 표현력을 동시에 확보할 수 있습니다.

대형 타이포그래피를 히어로 영역에 사용하고, 프로젝트 이미지와 대비를 이루는 레이아웃이 시선을 끕니다. 한국어 폰트의 경우 Pretendard, SUIT 등 웹 최적화된 폰트를 활용하면 로딩 성능도 확보할 수 있습니다.

## 트렌드를 적용할 때의 원칙

트렌드를 무분별하게 적용하는 것은 위험합니다. 다음 원칙을 기억하세요:

1. **콘텐츠 우선**: 트렌디한 효과가 콘텐츠를 가리면 안 됩니다
2. **성능 유지**: 화려한 애니메이션이 로딩 속도를 해치면 본말이 전도됩니다
3. **접근성 보장**: 모든 사용자가 콘텐츠에 접근할 수 있어야 합니다
4. **일관성 유지**: 여러 트렌드를 섞기보다 한두 가지에 집중하세요

## POEMA와 함께하는 트렌디한 포트폴리오

POEMA는 최신 디자인 트렌드와 검증된 UX 원칙을 결합하여 차별화된 포트폴리오를 만들어 드립니다. 단순히 보기 좋은 것을 넘어, 실제로 클라이언트를 확보하는 포트폴리오를 함께 만들어 보세요.`,
            en: `## Why You Need to Know Portfolio Design Trends

For a web designer, a portfolio site is both a business card and a first impression. No matter how skilled you are, if your portfolio site looks outdated, it is hard to earn client trust. Understanding portfolio design trends is not about chasing fads -- it is about demonstrating professionalism.

The 2025 web design portfolio trends reflect both technological advances and changing user expectations. Going beyond simply beautiful sites, the focus is on providing immersive and memorable experiences.

## Key Trends for 2025

### 1. Bento Grid Layout

Inspired by Apple's keynote presentations, the bento grid layout is becoming the go-to for portfolios. It arranges cards of various sizes in a grid format to present projects, skills, and personal information at a glance.

The advantage of bento grids is that they visually communicate information hierarchy. Large cards for important projects and small cards for supplementary information create a natural visual flow. Using CSS Grid's \`grid-template-areas\` also allows flexible responsive adaptation.

### 2. Scroll-Based Storytelling

Instead of simply listing projects, narrative structures that unfold as users scroll are gaining popularity. Scroll-triggered animations, parallax effects, and progressive disclosure keep visitors engaged.

Combining animation libraries like GSAP (GreenSock) or Framer Motion with the Intersection Observer API delivers smooth scroll experiences without performance degradation. Excessive animation can backfire, so restraint is key -- animations should support the content, not overshadow it.

### 3. Dark Mode as Default

Dark mode has moved beyond being a simple option to becoming the default design choice. Dark backgrounds are particularly favored in designer and developer portfolios because they make the colors and details of work samples stand out more.

When designing in dark mode, avoid pure black (#000000). Using slightly tinted dark tones (e.g., #0A0A0F, #1A1A2E) reduces eye strain and gives a more refined feel. Always provide a light mode toggle to respect user preference.

### 4. Micro-Interactions and Cursor Effects

Custom mouse cursors, 3D tilt effects on card hover, magnetic buttons, and other subtle interactions elevate portfolio quality. These details convey the message that you truly care about UX.

However, accessibility must always be considered. Use the \`prefers-reduced-motion\` media query to reduce or disable animations for motion-sensitive users.

### 5. Variable Fonts and Typography-Centric Design

Typography-centered design is on the rise over image-heavy approaches. Variable Fonts allow a single font file to express various weights and styles, achieving both performance and expressiveness.

Using large typography in the hero area creates striking layouts when contrasted with project images. For Korean text, web-optimized fonts like Pretendard and SUIT ensure good loading performance.

## Principles for Applying Trends

Applying trends indiscriminately is risky. Remember these principles:

1. **Content First**: Trendy effects should never obscure content
2. **Maintain Performance**: Flashy animations that harm loading speed defeat the purpose
3. **Ensure Accessibility**: All users must be able to access content
4. **Stay Consistent**: Focus on one or two trends rather than mixing many

## Build a Trendy Portfolio with POEMA

POEMA combines the latest design trends with proven UX principles to create differentiated portfolios. Go beyond something that just looks good -- build a portfolio that actually wins clients.`
        },
        author: {
            name: 'Soyeon Han',
            role: { ko: 'UX 디자이너', en: 'UX Designer' }
        },
        publishedAt: '2025-05-25',
        readingTime: 9
    },
    {
        id: '10',
        slug: 'writing-effective-ux-case-studies',
        title: {
            ko: 'UX 케이스 스터디 효과적으로 작성하는 법',
            en: 'How to Write Effective UX Case Studies'
        },
        category: 'tips',
        tags: {
            ko: ['UX', '케이스 스터디', '포트폴리오', '프레젠테이션'],
            en: ['UX', 'Case Study', 'Portfolio', 'Presentation']
        },
        thumbnail: '/blog/ux-case-study/thumb.jpg',
        excerpt: {
            ko: '뛰어난 작업을 했더라도 케이스 스터디로 제대로 정리하지 못하면 클라이언트에게 전달되지 않습니다. 설득력 있는 UX 케이스 스터디 작성법을 단계별로 알려드립니다.',
            en: 'Even great work goes unnoticed if it is not properly documented as a case study. Learn step by step how to write persuasive UX case studies that win clients.'
        },
        content: {
            ko: `## 왜 케이스 스터디가 중요한가

포트폴리오에서 가장 중요한 콘텐츠는 케이스 스터디입니다. 단순한 스크린샷이나 목업 이미지는 "무엇을 만들었는가"만 보여주지만, 케이스 스터디는 "왜, 어떻게 만들었는가"를 보여줍니다. 클라이언트가 궁금해하는 것은 결과물이 아니라 문제 해결 능력입니다.

Google, Meta, Netflix 등 글로벌 기업의 채용 담당자들도 이력서보다 케이스 스터디를 더 중요하게 본다고 합니다. 잘 작성된 하나의 케이스 스터디가 수십 개의 스크린샷보다 강력한 이유입니다.

## 효과적인 케이스 스터디 구조

### 1단계: 프로젝트 개요 (Overview)

독자가 빠르게 맥락을 파악할 수 있도록 핵심 정보를 먼저 제시합니다:
- **프로젝트명과 클라이언트**: 어떤 프로젝트인지 한눈에 파악
- **나의 역할**: UX 디자인, UI 디자인, 리서치 등 구체적 역할
- **기간과 팀 구성**: 프로젝트 스케일을 짐작할 수 있는 정보
- **핵심 성과**: 가장 임팩트 있는 결과를 숫자로 제시 (예: 전환율 40% 향상)

이 섹션은 클라이언트가 30초 만에 읽고 "더 보고 싶다"고 느끼게 만드는 것이 목표입니다.

### 2단계: 문제 정의 (Problem Statement)

프로젝트가 시작된 배경과 해결해야 할 핵심 문제를 명확하게 서술합니다. 좋은 문제 정의는 다음을 포함합니다:
- **비즈니스 과제**: 클라이언트가 직면한 비즈니스적 어려움
- **사용자 문제**: 실제 사용자가 겪고 있는 불편함이나 니즈
- **제약 조건**: 예산, 기간, 기술적 한계 등 현실적 제약

문제 정의가 구체적일수록 이후의 해결 과정이 더 설득력 있게 느껴집니다. "사용자 경험을 개선하라"는 막연한 요구가 아니라, "모바일 결제 완료율이 데스크톱 대비 40% 낮은 문제를 해결하라"처럼 구체적으로 작성하세요.

### 3단계: 리서치와 발견 (Research & Discovery)

문제를 이해하기 위해 어떤 리서치를 수행했는지 보여줍니다:
- **사용자 인터뷰**: 실제 사용자의 목소리와 행동 패턴
- **데이터 분석**: 기존 제품의 사용 데이터, 이탈률, 히트맵 등
- **경쟁사 분석**: 유사 서비스의 강점과 약점 파악
- **페르소나 도출**: 리서치 결과를 종합한 핵심 사용자 유형

리서치 과정의 사진, 어피니티 다이어그램, 인사이트 정리 등 시각 자료를 함께 보여주면 신뢰감이 높아집니다. 단, NDA(비밀유지계약)를 위반하지 않는 범위에서 공유해야 합니다.

### 4단계: 디자인 프로세스 (Design Process)

여기가 케이스 스터디의 핵심입니다. 문제를 어떻게 해결해 나갔는지를 단계적으로 보여줍니다:
- **아이데이션**: 브레인스토밍, 스케치, 와이어프레임
- **프로토타이핑**: 저해상도에서 고해상도로 발전하는 과정
- **사용성 테스트**: 프로토타입을 실제 사용자에게 테스트한 결과
- **반복(Iteration)**: 테스트 결과를 반영하여 개선한 과정

"처음부터 완벽하게 만들었다"가 아니라 "시행착오를 거쳐 점진적으로 개선했다"는 스토리가 훨씬 설득력 있습니다.

### 5단계: 최종 결과물과 성과 (Results & Impact)

최종 디자인을 보여주면서, 구체적인 성과 지표를 함께 제시합니다:
- 전환율, 이탈률, 작업 완료 시간 등의 정량적 데이터
- 사용자 만족도 조사 결과나 피드백
- 클라이언트의 추천사나 후속 프로젝트 의뢰 여부

"예쁘게 만들었다"가 아니라 "비즈니스 문제를 해결했다"는 것을 증명하는 것이 핵심입니다.

### 6단계: 배운 점과 회고 (Reflection)

프로젝트를 통해 배운 점, 다시 한다면 다르게 할 부분, 개인적으로 성장한 점 등을 솔직하게 작성합니다. 이 섹션은 겸손함과 성장 가능성을 보여줘 클라이언트에게 좋은 인상을 줍니다.

## 케이스 스터디 작성 팁

### 글쓰기 팁
- 전문 용어보다 쉬운 말로 설명하세요. 클라이언트는 디자이너가 아닙니다
- 수동태 대신 능동태를 사용하세요: "테스트가 진행되었다" 대신 "5명의 사용자를 대상으로 테스트를 진행했다"
- 구체적인 숫자를 사용하세요: "많은 개선" 대신 "전환율 40% 향상"

### 비주얼 팁
- Before/After 비교를 적극 활용하세요
- 와이어프레임부터 최종 UI까지의 변화 과정을 보여주세요
- 실제 디바이스 목업에 배치하여 현실감을 높이세요
- 다이어그램, 플로우 차트 등으로 프로세스를 시각화하세요

## POEMA의 포트폴리오 컨설팅

POEMA는 케이스 스터디 구성부터 포트폴리오 사이트 제작까지 원스톱으로 지원합니다. 여러분의 뛰어난 작업물을 가장 효과적으로 보여줄 수 있는 포트폴리오를 함께 만들어 보세요.`,
            en: `## Why Case Studies Matter

The most important content in a portfolio is the case study. Simple screenshots or mockup images only show what you built, while a case study shows why and how you built it. What clients are really curious about is not the deliverable but your problem-solving ability.

Recruiters at global companies like Google, Meta, and Netflix reportedly value case studies more than resumes. This is why one well-written case study is more powerful than dozens of screenshots.

## Effective Case Study Structure

### Step 1: Project Overview

Present key information upfront so the reader can quickly grasp the context:
- **Project Name and Client**: Quick identification of the project
- **Your Role**: Specific responsibilities such as UX design, UI design, or research
- **Duration and Team Composition**: Information to gauge project scale
- **Key Results**: The most impactful outcomes presented as numbers (e.g., 40% increase in conversion rate)

The goal of this section is to make the client read it in 30 seconds and think "I want to see more."

### Step 2: Problem Statement

Clearly describe the background of the project and the core problem to solve. A good problem statement includes:
- **Business Challenge**: The business difficulties the client faces
- **User Problem**: Actual frustrations or needs experienced by users
- **Constraints**: Realistic limitations such as budget, timeline, and technical constraints

The more specific the problem statement, the more convincing the solution process becomes. Instead of a vague request like "improve the user experience," write something like "solve the problem of mobile checkout completion rate being 40% lower than desktop."

### Step 3: Research and Discovery

Show what research you conducted to understand the problem:
- **User Interviews**: Real user voices and behavior patterns
- **Data Analysis**: Usage data, bounce rates, and heatmaps from existing products
- **Competitive Analysis**: Strengths and weaknesses of similar services
- **Persona Development**: Core user types synthesized from research

Including visual materials like research photos, affinity diagrams, and insight summaries increases credibility. Be careful to share only within NDA boundaries.

### Step 4: Design Process

This is the core of the case study. Show step by step how you solved the problem:
- **Ideation**: Brainstorming, sketching, wireframing
- **Prototyping**: Progression from low-fidelity to high-fidelity
- **Usability Testing**: Results from testing prototypes with real users
- **Iteration**: How you improved based on test results

The story of "we gradually improved through trial and error" is far more convincing than "we got it perfect from the start."

### Step 5: Final Results and Impact

Present the final design alongside concrete performance metrics:
- Quantitative data such as conversion rates, bounce rates, and task completion times
- User satisfaction survey results or feedback
- Client testimonials or subsequent project commissions

The key is to prove that you "solved a business problem," not that you "made something pretty."

### Step 6: Reflection

Honestly share what you learned from the project, what you would do differently next time, and how you grew personally. This section demonstrates humility and growth potential, leaving a positive impression on clients.

## Case Study Writing Tips

### Writing Tips
- Explain in plain language rather than jargon. Clients are not designers
- Use active voice instead of passive: "5 users were tested" becomes "we tested with 5 users"
- Use specific numbers: "significant improvement" becomes "40% increase in conversion rate"

### Visual Tips
- Actively use before and after comparisons
- Show the evolution from wireframe to final UI
- Place designs in real device mockups for realism
- Visualize processes with diagrams and flow charts

## POEMA's Portfolio Consulting

POEMA provides one-stop support from case study composition to portfolio site development. Let us help you create a portfolio that most effectively showcases your outstanding work.`
        },
        author: {
            name: 'Soyeon Han',
            role: { ko: 'UX 디자이너', en: 'UX Designer' }
        },
        publishedAt: '2025-05-15',
        readingTime: 11
    }
];
