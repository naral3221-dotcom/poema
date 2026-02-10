export type Category = 'web' | 'ecommerce' | 'marketing';

export interface CaseStudy {
    id: string;
    slug: string;

    // Basic Info
    title: Record<string, string>; // { ko: '...', en: '...' }
    category: Category;
    tags: Record<string, string[]>;
    thumbnail: string;

    // Content
    overview: Record<string, string>;
    challenge: Record<string, string>;
    solution: Record<string, string>;
    techStack: string[];

    // Results
    results: {
        metric: Record<string, string>;
        before?: string;
        after: string;
        improvement?: string;
    }[];

    // Meta
    images: string[];
    duration: Record<string, string>;
    clientIndustry: Record<string, string>;
    testimonial?: {
        quote: Record<string, string>;
        author: Record<string, string>;
        role: Record<string, string>;
    };

    liveUrl?: string; // 실제 프로젝트 URL (있을 경우)
    publishedAt: string; // ISO Date string
}
