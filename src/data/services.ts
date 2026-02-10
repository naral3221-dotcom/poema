import type { Category } from '@/data/case-studies/types';

export interface ServiceConfig {
    slug: string;
    category: Category;
    icon: string;
    counts: {
        targets: number;
        includes: number;
        process: number;
        faq: number;
    };
}

export const SERVICES: Record<string, ServiceConfig> = {
    web: {
        slug: 'web',
        category: 'web',
        icon: 'Globe',
        counts: { targets: 3, includes: 4, process: 4, faq: 3 },
    },
    ecommerce: {
        slug: 'ecommerce',
        category: 'ecommerce',
        icon: 'ShoppingCart',
        counts: { targets: 3, includes: 4, process: 4, faq: 2 },
    },
    marketing: {
        slug: 'marketing',
        category: 'marketing',
        icon: 'BarChart3',
        counts: { targets: 3, includes: 4, process: 4, faq: 2 },
    },
} as const;

export const SERVICE_SLUGS = Object.keys(SERVICES);

export function getServiceConfig(slug: string): ServiceConfig | undefined {
    return SERVICES[slug];
}
