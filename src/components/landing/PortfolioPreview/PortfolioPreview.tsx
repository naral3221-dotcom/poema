'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/navigation';
import { motion } from 'framer-motion';
import { Globe, ShoppingBag, TrendingUp } from 'lucide-react';
import { SectionHeader } from '@/components/landing/shared/SectionHeader';
import { Button } from '@/components/ui/Button';
import { caseStudies } from '@/data/case-studies';
import { toLocale } from '@/i18n.config';
import { cn } from '@/lib/utils';

const categoryIcons = {
    web: Globe,
    ecommerce: ShoppingBag,
    marketing: TrendingUp,
};

const categoryGradients = {
    web: 'from-cyan-500/30 to-blue-500/30',
    ecommerce: 'from-emerald-500/30 to-teal-500/30',
    marketing: 'from-purple-500/30 to-pink-500/30',
};

const categoryLabels = {
    web: { ko: '웹 개발', en: 'Web Dev' },
    ecommerce: { ko: '이커머스', en: 'E-commerce' },
    marketing: { ko: '마케팅', en: 'Marketing' },
};

function PreviewThumbnail({ src, alt, fallbackIcon: Icon, gradient }: {
    src: string;
    alt: string;
    fallbackIcon: typeof Globe;
    gradient: string;
}) {
    const [hasError, setHasError] = useState(false);

    if (hasError || !src) {
        return (
            <div className={cn('absolute inset-0 bg-gradient-to-br flex items-center justify-center', gradient)}>
                <Icon className="w-12 h-12 text-white/40" />
            </div>
        );
    }

    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={src}
            alt={alt}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={() => setHasError(true)}
        />
    );
}

export function PortfolioPreview() {
    const t = useTranslations('home.portfolio');
    const locale = useLocale();
    const lang = toLocale(locale);

    // 최신 4개 프로젝트 표시
    const featured = caseStudies.slice(0, 4);

    return (
        <section className="py-24 bg-slate-50">
            <div className="container mx-auto px-4 md:px-6">
                <SectionHeader title={t('title')} subtitle={t('subtitle')} />

                <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {featured.map((study, index) => {
                        const Icon = categoryIcons[study.category];
                        const gradient = categoryGradients[study.category];
                        const categoryLabel = categoryLabels[study.category][lang];

                        return (
                            <Link key={study.id} href={`/portfolio/${study.slug}`} className="block group">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="relative aspect-3/4 rounded-xl overflow-hidden cursor-pointer"
                                >
                                    {/* Thumbnail */}
                                    <PreviewThumbnail
                                        src={study.thumbnail}
                                        alt={study.title[lang]}
                                        fallbackIcon={Icon}
                                        gradient={gradient}
                                    />

                                    {/* Default subtle overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                                    {/* Hover overlay */}
                                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                        <span className="text-white/70 text-sm font-medium">
                                            {categoryLabel}
                                        </span>
                                        <h3 className="text-white text-lg font-bold mt-1 line-clamp-2">
                                            {study.title[lang]}
                                        </h3>
                                        {study.results[0]?.improvement && (
                                            <span className="inline-block mt-2 text-sm font-semibold text-cyan-400">
                                                {study.results[0].metric[lang]} {study.results[0].improvement}
                                            </span>
                                        )}
                                    </div>

                                    {/* Bottom info (visible by default on mobile) */}
                                    <div className="absolute bottom-0 left-0 right-0 p-4 group-hover:opacity-0 transition-opacity duration-300">
                                        <h3 className="text-white text-sm font-bold line-clamp-1 drop-shadow-lg">
                                            {study.title[lang]}
                                        </h3>
                                    </div>
                                </motion.div>
                            </Link>
                        );
                    })}
                </div>

                <div className="mt-12 text-center">
                    <Button href="/portfolio" variant="outline" className="px-8">
                        {t('view_all')}
                    </Button>
                </div>
            </div>
        </section>
    );
}
