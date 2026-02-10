import { MetadataRoute } from 'next';
import { caseStudies } from '@/data/case-studies';
import { blogPosts } from '@/data/blog';

const BASE_URL = 'https://poema.kr';

export default function sitemap(): MetadataRoute.Sitemap {
    const locales = ['ko', 'en'];
    const routes = [
        '',
        '/services',
        '/services/web',
        '/services/ecommerce',
        '/services/marketing',
        '/portfolio',
        '/blog',
        '/contact',
        '/showcase/developer',
        '/showcase/agency'
    ];

    const sitemapEntries: MetadataRoute.Sitemap = [];

    // Static Routes
    routes.forEach(route => {
        locales.forEach(locale => {
            sitemapEntries.push({
                url: `${BASE_URL}/${locale}${route}`,
                lastModified: new Date(),
                changeFrequency: 'weekly',
                priority: route === '' ? 1.0 : 0.8,
            });
        });
    });

    // Dynamic Portfolio Routes
    caseStudies.forEach(study => {
        locales.forEach(locale => {
            sitemapEntries.push({
                url: `${BASE_URL}/${locale}/portfolio/${study.slug}`,
                lastModified: new Date(study.publishedAt),
                changeFrequency: 'monthly',
                priority: 0.6,
            });
        });
    });

    // Dynamic Blog Routes
    blogPosts.forEach(post => {
        locales.forEach(locale => {
            sitemapEntries.push({
                url: `${BASE_URL}/${locale}/blog/${post.slug}`,
                lastModified: new Date(post.publishedAt),
                changeFrequency: 'weekly',
                priority: 0.7,
            });
        });
    });

    return sitemapEntries;
}
