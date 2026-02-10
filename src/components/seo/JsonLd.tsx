import Script from 'next/script';

const BASE_URL = 'https://poema.kr';

// Site configuration - update these values for production
const SITE_CONFIG = {
    name: 'POEMA',
    url: BASE_URL,
    logo: `${BASE_URL}/logo.png`,
    email: 'contact@poema.kr',
    telephone: '+82-10-0000-0000',
    socialProfiles: [
        'https://instagram.com/poema_kr',
        'https://behance.net/poema',
    ],
    address: {
        streetAddress: '',
        addressLocality: 'Seoul',
        addressRegion: '',
        postalCode: '',
        addressCountry: 'KR',
    },
};

interface JsonLdProps {
    type?: 'organization' | 'website' | 'service' | 'localBusiness' | 'portfolio';
    customData?: Record<string, unknown>;
}

export function JsonLd({ type = 'organization', customData }: JsonLdProps) {
    const schemas: Record<string, Record<string, unknown>> = {
        organization: {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: SITE_CONFIG.name,
            url: SITE_CONFIG.url,
            logo: SITE_CONFIG.logo,
            email: SITE_CONFIG.email,
            contactPoint: {
                '@type': 'ContactPoint',
                telephone: SITE_CONFIG.telephone,
                contactType: 'customer service',
                availableLanguage: ['Korean', 'English'],
            },
            sameAs: SITE_CONFIG.socialProfiles,
            ...customData,
        },
        website: {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_CONFIG.name,
            url: SITE_CONFIG.url,
            potentialAction: {
                '@type': 'SearchAction',
                target: `${SITE_CONFIG.url}/search?q={search_term_string}`,
                'query-input': 'required name=search_term_string',
            },
            ...customData,
        },
        service: {
            '@context': 'https://schema.org',
            '@type': 'Service',
            provider: {
                '@type': 'Organization',
                name: SITE_CONFIG.name,
            },
            areaServed: {
                '@type': 'Country',
                name: 'South Korea',
            },
            serviceType: 'Web Development',
            ...customData,
        },
        localBusiness: {
            '@context': 'https://schema.org',
            '@type': 'ProfessionalService',
            name: SITE_CONFIG.name,
            url: SITE_CONFIG.url,
            logo: SITE_CONFIG.logo,
            email: SITE_CONFIG.email,
            telephone: SITE_CONFIG.telephone,
            address: {
                '@type': 'PostalAddress',
                ...SITE_CONFIG.address,
            },
            priceRange: '$$',
            ...customData,
        },
        portfolio: {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: `${SITE_CONFIG.name} Portfolio`,
            url: `${SITE_CONFIG.url}/portfolio`,
            description: 'Web development and design portfolio showcasing projects by POEMA',
            publisher: {
                '@type': 'Organization',
                name: SITE_CONFIG.name,
                url: SITE_CONFIG.url,
                logo: SITE_CONFIG.logo,
            },
            ...customData,
        },
    };

    const schema = schemas[type] || schemas.organization;

    return (
        <Script
            id={`json-ld-${type}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}

// FAQ Schema component for service pages
interface FAQItem {
    question: string;
    answer: string;
}

interface FAQJsonLdProps {
    faqs: FAQItem[];
}

export function FAQJsonLd({ faqs }: FAQJsonLdProps) {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    };

    return (
        <Script
            id="json-ld-faq"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}

// Breadcrumb Schema component
interface BreadcrumbItem {
    name: string;
    url: string;
}

interface BreadcrumbJsonLdProps {
    items: BreadcrumbItem[];
}

export function BreadcrumbJsonLd({ items }: BreadcrumbJsonLdProps) {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: item.url.startsWith('http') ? item.url : `${BASE_URL}${item.url}`,
        })),
    };

    return (
        <Script
            id="json-ld-breadcrumb"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}

// BlogPosting Schema component
interface BlogPostingJsonLdProps {
    title: string;
    description: string;
    slug: string;
    authorName: string;
    publishedAt: string;
    thumbnail?: string;
    locale?: string;
}

export function BlogPostingJsonLd({
    title,
    description,
    slug,
    authorName,
    publishedAt,
    thumbnail,
    locale = 'ko',
}: BlogPostingJsonLdProps) {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: title,
        description: description,
        url: `${BASE_URL}/${locale}/blog/${slug}`,
        image: thumbnail ? `${BASE_URL}${thumbnail}` : SITE_CONFIG.logo,
        datePublished: publishedAt,
        dateModified: publishedAt,
        author: {
            '@type': 'Person',
            name: authorName,
        },
        publisher: {
            '@type': 'Organization',
            name: SITE_CONFIG.name,
            logo: {
                '@type': 'ImageObject',
                url: SITE_CONFIG.logo,
            },
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${BASE_URL}/${locale}/blog/${slug}`,
        },
    };

    return (
        <Script
            id={`json-ld-blog-${slug}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}

// Portfolio Project Schema component
interface PortfolioProjectJsonLdProps {
    name: string;
    description: string;
    url: string;
    image?: string;
    datePublished?: string;
    author?: string;
}

export function PortfolioProjectJsonLd({
    name,
    description,
    url,
    image,
    datePublished,
    author,
}: PortfolioProjectJsonLdProps) {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name,
        description,
        url: url.startsWith('http') ? url : `${BASE_URL}${url}`,
        ...(image && { image: image.startsWith('http') ? image : `${BASE_URL}${image}` }),
        ...(datePublished && { datePublished }),
        creator: {
            '@type': 'Organization',
            name: author || SITE_CONFIG.name,
            url: SITE_CONFIG.url,
        },
        publisher: {
            '@type': 'Organization',
            name: SITE_CONFIG.name,
            url: SITE_CONFIG.url,
        },
    };

    return (
        <Script
            id={`json-ld-portfolio-${name.replace(/\s+/g, '-').toLowerCase()}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}
