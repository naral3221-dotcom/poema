import { CaseStudy } from './types';

/**
 * 이미지 경로 규칙:
 * - thumbnail: /images/portfolio/[slug]/thumbnail.webp  (4:3, 카드용)
 * - hero:      /images/portfolio/[slug]/hero.webp       (16:9, 상세 히어로)
 * - screenshots: /images/portfolio/[slug]/screenshot-1.webp, screenshot-2.webp
 *
 * 실제 이미지 파일을 public/images/portfolio/[slug]/ 에 넣은 후
 * 아래 thumbnail / images 필드에 경로를 채우면 자동 반영됩니다.
 */

export const caseStudies: CaseStudy[] = [
    {
        id: '1',
        slug: 'tech-startup-branding',
        title: { ko: '핀테크 스타트업 리브랜딩', en: 'Fintech Startup Rebranding' },
        category: 'web',
        tags: { ko: ['기업 웹사이트', '반응형', 'Next.js'], en: ['Corporate Web', 'Responsive', 'Next.js'] },
        thumbnail: '', // /images/portfolio/tech-startup-branding/thumbnail.webp
        overview: {
            ko: '기존의 딱딱한 금융 이미지를 탈피하고, MZ세대를 타겟으로 한 친근하고 모던한 브랜드 아이덴티티를 웹사이트에 녹여냈습니다.',
            en: 'We transformed the rigid financial image into a friendly and modern brand identity targeting the MZ generation on the website.'
        },
        challenge: {
            ko: '기존 사이트의 이탈률이 높고, 서비스 이해도가 떨어지는 문제가 있었습니다. 복잡한 금융 용어를 시각적으로 쉽게 풀어내는 것이 핵심 과제였습니다.',
            en: 'The previous site had a high bounce rate and low service understanding. The key challenge was to visually simplify complex financial terms.'
        },
        solution: {
            ko: '스크롤텔링 기법을 도입하여 사용자가 자연스럽게 서비스 흐름을 이해하도록 설계했습니다. 마이크로 인터랙션을 통해 지루함을 없애고 몰입도를 높였습니다.',
            en: 'We introduced scroll-telling to help users naturally understand the service flow. Micro-interactions were added to increase immersion.'
        },
        techStack: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'Vercel'],
        results: [
            { metric: { ko: '페이지 체류 시간', en: 'Avg. Session Duration' }, before: '45s', after: '3m 20s', improvement: '+340%' },
            { metric: { ko: '서비스 가입 전환율', en: 'Sign-up Conversion' }, before: '1.2%', after: '4.8%', improvement: '+300%' },
            { metric: { ko: '이탈률', en: 'Bounce Rate' }, before: '72%', after: '35%', improvement: '-51%' }
        ],
        images: [], // hero.webp, screenshot-1.webp, screenshot-2.webp
        duration: { ko: '4주', en: '4 Weeks' },
        clientIndustry: { ko: '핀테크', en: 'Fintech' },
        testimonial: {
            quote: {
                ko: '리브랜딩 후 투자자 미팅에서 웹사이트를 보여줄 때마다 반응이 확연히 달라졌습니다. 신뢰감 있는 디자인 덕분에 시리즈A 유치에도 큰 도움이 되었습니다.',
                en: 'After the rebrand, investor reactions to our website changed dramatically. The trustworthy design was a huge asset in closing our Series A round.'
            },
            author: { ko: '한승우', en: 'Seungwoo Han' },
            role: { ko: 'PayBridge 대표', en: 'CEO, PayBridge' }
        },
        publishedAt: '2025-01-15'
    },
    {
        id: '2',
        slug: 'fashion-ecommerce',
        title: { ko: '프리미엄 패션 브랜드 자사몰', en: 'Premium Fashion Brand D2C Mall' },
        category: 'ecommerce',
        tags: { ko: ['자사몰 구축', 'Shopify', '글로벌'], en: ['D2C Mall', 'Shopify', 'Global'] },
        thumbnail: '', // /images/portfolio/fashion-ecommerce/thumbnail.webp
        overview: {
            ko: '글로벌 시장 진출을 위한 다국어/다통화 지원 자사몰을 구축했습니다. 브랜드의 감성을 극대화하는 미니멀한 UI를 적용했습니다.',
            en: 'We built a multilingual/multi-currency D2C mall for global expansion, applying a minimal UI to maximize brand sensitivity.'
        },
        challenge: {
            ko: '해외 배송 및 결제 시스템 연동이 복잡하고, 모바일에서의 구매 경험이 매끄럽지 않았습니다.',
            en: 'Complex global shipping and payment integration, and poor mobile purchasing experience were the main issues.'
        },
        solution: {
            ko: 'Shopify Plus를 기반으로 안정적인 글로벌 커머스 환경을 구축하고, 모바일 최적화된 UX로 구매 단계를 3단계로 축소했습니다.',
            en: 'Built on Shopify Plus for a stable global environment and optimized mobile UX by reducing purchase steps to 3.'
        },
        techStack: ['Shopify Plus', 'Liquid', 'React', 'Klaviyo'],
        results: [
            { metric: { ko: '모바일 구매 비중', en: 'Mobile Sales Share' }, before: '30%', after: '75%', improvement: '+150%' },
            { metric: { ko: '해외 매출', en: 'Global Revenue' }, before: '$0', after: '$50k/mo', improvement: 'New' },
            { metric: { ko: '장바구니 이탈률', en: 'Cart Abandonment Rate' }, before: '78%', after: '42%', improvement: '-46%' }
        ],
        images: [], // hero.webp, screenshot-1.webp, screenshot-2.webp
        duration: { ko: '8주', en: '8 Weeks' },
        clientIndustry: { ko: '패션', en: 'Fashion' },
        testimonial: {
            quote: {
                ko: '자사몰 오픈 3개월 만에 해외 주문이 매출의 40%를 차지하게 되었습니다. 글로벌 결제와 배송 연동이 완벽해서 CS 문의도 크게 줄었어요.',
                en: 'Within 3 months of launch, international orders accounted for 40% of revenue. The seamless global payment and shipping integration drastically reduced CS inquiries.'
            },
            author: { ko: '윤지혜', en: 'Jihye Yoon' },
            role: { ko: 'MAISON NOIR 브랜드 디렉터', en: 'Brand Director, MAISON NOIR' }
        },
        publishedAt: '2024-12-10'
    },
    {
        id: '3',
        slug: 'cosmetic-marketing',
        title: { ko: '친환경 화장품 런칭 캠페인', en: 'Eco-friendly Cosmetic Launch Campaign' },
        category: 'marketing',
        tags: { ko: ['퍼포먼스 마케팅', 'SNS 광고', 'ROAS'], en: ['Performance Marketing', 'Social Ads', 'ROAS'] },
        thumbnail: '', // /images/portfolio/cosmetic-marketing/thumbnail.webp
        overview: {
            ko: '신규 친환경 화장품 브랜드의 런칭을 알리고, 초기 충성 고객을 확보하기 위한 풀퍼널 마케팅을 진행했습니다.',
            en: 'Conducted full-funnel marketing to announce the launch of a new eco-friendly cosmetic brand and secure initial loyal customers.'
        },
        challenge: {
            ko: '경쟁이 치열한 뷰티 시장에서 낮은 인지도를 극복하고 즉각적인 매출을 만들어내야 했습니다.',
            en: 'Had to overcome low awareness in the competitive beauty market and generate immediate sales.'
        },
        solution: {
            ko: '진정성 있는 브랜드 스토리를 담은 숏폼 영상을 제작하고, 관심사 타겟팅을 통해 잠재 고객에게 도달했습니다. A/B 테스트 기반의 크리에이티브 최적화로 CPA를 지속적으로 낮췄습니다.',
            en: 'Produced short-form videos with authentic brand stories and reached potential customers through interest targeting. Continuous A/B testing of creatives steadily lowered CPA.'
        },
        techStack: ['Meta Ads', 'Google Ads', 'GA4', 'TikTok Ads'],
        results: [
            { metric: { ko: '광고 수익률(ROAS)', en: 'ROAS' }, before: '-', after: '450%', improvement: '4.5x' },
            { metric: { ko: '신규 고객 획득 비용(CPA)', en: 'CPA' }, before: '₩35,000', after: '₩12,000', improvement: '-66%' },
            { metric: { ko: '브랜드 검색량', en: 'Brand Search Volume' }, before: '월 200회', after: '월 4,800회', improvement: '+2,300%' }
        ],
        images: [], // hero.webp, screenshot-1.webp, screenshot-2.webp
        duration: { ko: '3개월', en: '3 Months' },
        clientIndustry: { ko: '뷰티', en: 'Beauty' },
        testimonial: {
            quote: {
                ko: '런칭 첫 달에 목표 매출의 180%를 달성했습니다. 숏폼 콘텐츠가 바이럴되면서 광고비 대비 효율이 예상을 크게 뛰어넘었어요.',
                en: 'We hit 180% of our target revenue in the first month. The short-form content went viral, and ad efficiency far exceeded expectations.'
            },
            author: { ko: '장하은', en: 'Haeun Jang' },
            role: { ko: 'GreenLeaf 마케팅 팀장', en: 'Marketing Lead, GreenLeaf' }
        },
        publishedAt: '2024-11-20'
    },
    {
        id: '4',
        slug: 'edutech-platform',
        title: { ko: '에듀테크 AI 학습 플랫폼', en: 'EduTech AI Learning Platform' },
        category: 'web',
        tags: { ko: ['웹 플랫폼', 'AI 기반', '반응형'], en: ['Web Platform', 'AI-powered', 'Responsive'] },
        thumbnail: '', // /images/portfolio/edutech-platform/thumbnail.webp
        overview: {
            ko: 'AI 기반 맞춤형 학습 경로를 제공하는 에듀테크 플랫폼을 구축했습니다. 학생 개개인의 학습 패턴을 분석하여 최적의 커리큘럼을 자동으로 추천합니다.',
            en: 'We built an EduTech platform that provides AI-powered personalized learning paths. It analyzes individual learning patterns to automatically recommend optimal curricula.'
        },
        challenge: {
            ko: '기존 이러닝 시스템은 획일화된 콘텐츠 제공으로 학습 이탈률이 높았습니다. 학생마다 다른 수준과 속도를 반영하지 못해 학습 효과가 저하되는 문제가 있었습니다.',
            en: 'The existing e-learning system had high dropout rates due to one-size-fits-all content delivery. It failed to reflect different skill levels and learning paces, reducing effectiveness.'
        },
        solution: {
            ko: 'GPT 기반 학습 도우미와 실시간 대시보드를 통합하여, 학생의 취약 영역을 즉시 파악하고 맞춤 문제를 생성합니다. 실시간 진도 추적으로 강사와 학부모 모두 학습 상황을 한눈에 파악할 수 있도록 설계했습니다.',
            en: 'Integrated a GPT-based learning assistant with a real-time dashboard to instantly identify weak areas and generate personalized exercises. Real-time progress tracking allows both instructors and parents to monitor learning at a glance.'
        },
        techStack: ['Next.js', 'OpenAI API', 'PostgreSQL', 'Redis', 'Tailwind CSS'],
        results: [
            { metric: { ko: '학습 완주율', en: 'Course Completion Rate' }, before: '32%', after: '78%', improvement: '+144%' },
            { metric: { ko: '평균 학습 시간', en: 'Avg. Study Time / Day' }, before: '15분', after: '42분', improvement: '+180%' },
            { metric: { ko: '월간 활성 사용자', en: 'Monthly Active Users' }, before: '1,200명', after: '8,500명', improvement: '+608%' }
        ],
        images: [], // hero.webp, screenshot-1.webp, screenshot-2.webp
        duration: { ko: '10주', en: '10 Weeks' },
        clientIndustry: { ko: '교육', en: 'Education' },
        testimonial: {
            quote: {
                ko: '학생들의 자기주도 학습 시간이 눈에 띄게 늘었습니다. AI 추천 시스템 덕분에 개인별 맞춤 지도가 가능해졌습니다.',
                en: 'Self-directed study time has noticeably increased. The AI recommendation system enabled truly personalized coaching.'
            },
            author: { ko: '김현수', en: 'Hyunsu Kim' },
            role: { ko: 'EduLearn 대표', en: 'CEO, EduLearn' }
        },
        publishedAt: '2025-02-10'
    },
    {
        id: '5',
        slug: 'healthcare-app',
        title: { ko: '비대면 진료 헬스케어 앱', en: 'Telehealth Healthcare App' },
        category: 'web',
        tags: { ko: ['웹앱', '헬스케어', 'PWA'], en: ['Web App', 'Healthcare', 'PWA'] },
        thumbnail: '', // /images/portfolio/healthcare-app/thumbnail.webp
        overview: {
            ko: '환자와 의사를 실시간으로 연결하는 비대면 진료 플랫폼을 설계·개발했습니다. 예약부터 진료, 처방전 발행까지 원스톱으로 처리할 수 있습니다.',
            en: 'Designed and developed a telehealth platform connecting patients and doctors in real-time. From booking to consultation and prescription issuance, everything is handled in one stop.'
        },
        challenge: {
            ko: '의료 데이터의 높은 보안 요구사항과 실시간 화상 진료의 안정성 확보가 핵심 과제였습니다. 또한 고령 사용자도 쉽게 사용할 수 있는 접근성을 보장해야 했습니다.',
            en: 'Key challenges were meeting strict medical data security requirements, ensuring stable real-time video consultations, and guaranteeing accessibility for elderly users.'
        },
        solution: {
            ko: 'HIPAA 수준의 데이터 암호화를 적용하고, WebRTC 기반 저지연 화상 시스템을 구축했습니다. 큰 글씨 모드와 음성 안내 기능으로 시니어 사용자의 접근성을 높였습니다.',
            en: 'Applied HIPAA-level data encryption and built a low-latency WebRTC-based video system. Large-text mode and voice guidance improved accessibility for senior users.'
        },
        techStack: ['React', 'WebRTC', 'Node.js', 'MongoDB', 'AWS'],
        results: [
            { metric: { ko: '환자 대기 시간', en: 'Patient Wait Time' }, before: '평균 40분', after: '평균 5분', improvement: '-87%' },
            { metric: { ko: '진료 만족도', en: 'Consultation Satisfaction' }, before: '3.2/5', after: '4.7/5', improvement: '+47%' },
            { metric: { ko: '월간 진료 건수', en: 'Monthly Consultations' }, before: '200건', after: '3,500건', improvement: '+1,650%' }
        ],
        images: [], // hero.webp, screenshot-1.webp, screenshot-2.webp
        duration: { ko: '12주', en: '12 Weeks' },
        clientIndustry: { ko: '의료/헬스케어', en: 'Healthcare' },
        testimonial: {
            quote: {
                ko: '지방에 거주하는 만성질환 환자분들이 정기 진료를 놓치지 않게 되었습니다. 의료 접근성의 실질적인 개선을 체감하고 있습니다.',
                en: 'Chronic patients in rural areas no longer miss regular check-ups. We are seeing a tangible improvement in healthcare accessibility.'
            },
            author: { ko: '박지영', en: 'Jiyoung Park' },
            role: { ko: 'MediConnect 의료이사', en: 'Medical Director, MediConnect' }
        },
        publishedAt: '2025-03-05'
    },
    {
        id: '6',
        slug: 'restaurant-franchise',
        title: { ko: 'F&B 프랜차이즈 통합 주문 플랫폼', en: 'F&B Franchise Unified Ordering Platform' },
        category: 'ecommerce',
        tags: { ko: ['이커머스', '주문 플랫폼', '프랜차이즈'], en: ['E-commerce', 'Ordering Platform', 'Franchise'] },
        thumbnail: '', // /images/portfolio/restaurant-franchise/thumbnail.webp
        overview: {
            ko: '전국 120개 매장을 보유한 레스토랑 프랜차이즈의 온라인 주문·배달·포장 통합 플랫폼을 구축했습니다. 배달 앱 수수료를 절감하고 자체 고객 데이터를 확보하는 D2C 전략을 실현했습니다.',
            en: 'Built a unified online ordering, delivery, and takeout platform for a restaurant franchise with 120 locations nationwide. Realized a D2C strategy to reduce delivery app fees and secure proprietary customer data.'
        },
        challenge: {
            ko: '배달 앱 의존도가 높아 수수료 부담이 컸고, 매장별 메뉴·가격·재고가 달라 통합 관리가 어려웠습니다. 피크 시간대 주문 폭주에도 안정적으로 대응해야 했습니다.',
            en: 'Heavy reliance on delivery apps led to high commission costs. Varying menus, prices, and inventory across locations made unified management difficult. The system also needed to handle peak-hour order surges reliably.'
        },
        solution: {
            ko: '매장별 메뉴 관리 어드민과 실시간 재고 연동 시스템을 개발했습니다. 피크 시간 대응을 위한 큐 기반 주문 처리와 자동 배차 알고리즘을 도입하여 안정적인 운영을 보장했습니다.',
            en: 'Developed a per-store menu management admin and real-time inventory sync system. Introduced queue-based order processing and an auto-dispatch algorithm for peak-hour stability.'
        },
        techStack: ['Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'Stripe'],
        results: [
            { metric: { ko: '배달 앱 수수료 절감', en: 'Delivery App Fee Savings' }, before: '월 2,400만원', after: '월 600만원', improvement: '-75%' },
            { metric: { ko: '자체 앱 주문 비율', en: 'Direct Order Ratio' }, before: '5%', after: '45%', improvement: '+800%' },
            { metric: { ko: '평균 주문 처리 시간', en: 'Avg. Order Processing Time' }, before: '8분', after: '2분', improvement: '-75%' }
        ],
        images: [], // hero.webp, screenshot-1.webp, screenshot-2.webp
        duration: { ko: '14주', en: '14 Weeks' },
        clientIndustry: { ko: 'F&B / 외식업', en: 'Food & Beverage' },
        testimonial: {
            quote: {
                ko: '배달 앱 수수료가 크게 줄었을 뿐 아니라, 고객 데이터를 직접 분석하여 재주문율을 높이는 마케팅이 가능해졌습니다.',
                en: 'Not only did delivery app fees drop significantly, but having direct access to customer data enabled marketing strategies that boosted reorder rates.'
            },
            author: { ko: '이준호', en: 'Junho Lee' },
            role: { ko: 'TasteVille 운영총괄', en: 'COO, TasteVille' }
        },
        publishedAt: '2025-04-18'
    },
    {
        id: '7',
        slug: 'saas-b2b-dashboard',
        title: { ko: 'B2B SaaS 데이터 분석 대시보드', en: 'B2B SaaS Data Analytics Dashboard' },
        category: 'web',
        tags: { ko: ['SaaS', 'B2B', '데이터 시각화'], en: ['SaaS', 'B2B', 'Data Visualization'] },
        thumbnail: '', // /images/portfolio/saas-b2b-dashboard/thumbnail.webp
        overview: {
            ko: '중소기업 대상 매출·마케팅·고객 데이터를 통합 분석하는 B2B SaaS 대시보드를 설계하고 개발했습니다. 복잡한 데이터를 직관적인 차트와 리포트로 변환하여 의사결정 속도를 높입니다.',
            en: 'Designed and developed a B2B SaaS dashboard that consolidates sales, marketing, and customer data for SMBs. Transforms complex data into intuitive charts and reports to accelerate decision-making.'
        },
        challenge: {
            ko: '클라이언트 기업들은 엑셀 기반 수동 분석에 의존하고 있었으며, 데이터 소스가 분산되어 있어 전체 현황을 파악하기 어려웠습니다. 다양한 규모의 기업에 유연하게 대응할 수 있는 멀티테넌트 구조가 필요했습니다.',
            en: 'Client companies relied on manual Excel-based analysis with scattered data sources, making it hard to get a full picture. A flexible multi-tenant architecture was needed to serve companies of various sizes.'
        },
        solution: {
            ko: 'API 기반 데이터 커넥터로 다양한 외부 서비스(CRM, GA, 광고 플랫폼)를 자동 연동하고, 드래그 앤 드롭 기반 커스텀 대시보드 빌더를 제공했습니다. 멀티테넌트 구조로 기업별 데이터 격리와 권한 관리를 구현했습니다.',
            en: 'Built API-based data connectors to auto-integrate external services (CRM, GA, ad platforms), and provided a drag-and-drop custom dashboard builder. Multi-tenant architecture ensures per-company data isolation and access control.'
        },
        techStack: ['React', 'D3.js', 'Python', 'FastAPI', 'PostgreSQL', 'Docker'],
        results: [
            { metric: { ko: '리포트 작성 시간', en: 'Report Generation Time' }, before: '주 8시간', after: '주 30분', improvement: '-94%' },
            { metric: { ko: '데이터 기반 의사결정률', en: 'Data-driven Decision Rate' }, before: '25%', after: '82%', improvement: '+228%' },
            { metric: { ko: '월간 유료 구독 기업', en: 'Monthly Paying Subscribers' }, before: '0', after: '150개사', improvement: 'New' }
        ],
        images: [], // hero.webp, screenshot-1.webp, screenshot-2.webp
        duration: { ko: '16주', en: '16 Weeks' },
        clientIndustry: { ko: 'SaaS / B2B', en: 'SaaS / B2B' },
        testimonial: {
            quote: {
                ko: '매주 반나절을 보고서 작성에 쓰던 시간이 사라졌습니다. 실시간 대시보드 덕분에 경영진 회의에서 즉각적으로 데이터를 확인할 수 있게 되었습니다.',
                en: 'The half-day we used to spend weekly on report generation is gone. Real-time dashboards let us pull up data instantly during executive meetings.'
            },
            author: { ko: '정민기', en: 'Minki Jung' },
            role: { ko: 'DataFlow 공동창업자', en: 'Co-founder, DataFlow' }
        },
        publishedAt: '2025-05-22'
    },
    {
        id: '8',
        slug: 'real-estate-platform',
        title: { ko: '프롭테크 부동산 마케팅 플랫폼', en: 'PropTech Real Estate Marketing Platform' },
        category: 'marketing',
        tags: { ko: ['퍼포먼스 마케팅', '리드 생성', '부동산'], en: ['Performance Marketing', 'Lead Generation', 'Real Estate'] },
        thumbnail: '', // /images/portfolio/real-estate-platform/thumbnail.webp
        overview: {
            ko: '신규 아파트 분양 마케팅을 위한 통합 디지털 플랫폼을 구축했습니다. 3D 가상 모델하우스와 퍼포먼스 마케팅을 결합하여 온라인에서 분양 상담 리드를 효율적으로 확보합니다.',
            en: 'Built an integrated digital platform for new apartment pre-sale marketing. Combined 3D virtual model houses with performance marketing to efficiently generate consultation leads online.'
        },
        challenge: {
            ko: '오프라인 모델하우스 방문 중심의 기존 마케팅은 지역적 한계가 있었고, 광고비 대비 상담 전환율이 낮았습니다. 타 지역 잠재 고객에게 효과적으로 도달할 수단이 부족했습니다.',
            en: 'Traditional marketing relied on offline model house visits with geographic limitations and low ad-to-consultation conversion rates. There was no effective way to reach potential buyers in other regions.'
        },
        solution: {
            ko: '몰입감 있는 3D 가상 투어를 개발하고, 관심 고객의 행동 데이터를 기반으로 리타겟팅 캠페인을 운영했습니다. 자동화된 리드 스코어링 시스템으로 영업팀에게 우선순위가 높은 상담 리드를 전달했습니다.',
            en: 'Developed immersive 3D virtual tours and ran retargeting campaigns based on prospect behavior data. An automated lead scoring system delivers high-priority consultation leads to the sales team.'
        },
        techStack: ['Three.js', 'Next.js', 'Meta Ads', 'Google Ads', 'HubSpot'],
        results: [
            { metric: { ko: '온라인 상담 신청 수', en: 'Online Consultation Requests' }, before: '월 80건', after: '월 520건', improvement: '+550%' },
            { metric: { ko: '상담 전환 비용(CPL)', en: 'Cost per Lead (CPL)' }, before: '₩85,000', after: '₩22,000', improvement: '-74%' },
            { metric: { ko: '타 지역 고객 비율', en: 'Out-of-region Customer Ratio' }, before: '10%', after: '38%', improvement: '+280%' }
        ],
        images: [], // hero.webp, screenshot-1.webp, screenshot-2.webp
        duration: { ko: '8주', en: '8 Weeks' },
        clientIndustry: { ko: '부동산', en: 'Real Estate' },
        testimonial: {
            quote: {
                ko: '3D 가상 투어 도입 후 타 지역 고객 문의가 급증했습니다. 특히 리드 스코어링 덕분에 영업팀의 상담 효율이 크게 향상되었습니다.',
                en: 'After introducing the 3D virtual tour, inquiries from other regions surged. The lead scoring system especially improved our sales team consultation efficiency.'
            },
            author: { ko: '최서연', en: 'Seoyeon Choi' },
            role: { ko: 'LivingPark 마케팅 이사', en: 'Marketing Director, LivingPark' }
        },
        publishedAt: '2025-06-10'
    }
];
