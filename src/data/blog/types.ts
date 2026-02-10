export type BlogCategory = 'web-dev' | 'marketing' | 'ecommerce' | 'tips';

export interface BlogPost {
    id: string;
    slug: string;
    title: Record<string, string>;
    category: BlogCategory;
    tags: Record<string, string[]>;
    thumbnail: string;
    excerpt: Record<string, string>;
    content: Record<string, string>;
    author: {
        name: string;
        role: Record<string, string>;
    };
    publishedAt: string;
    readingTime: number;
}
