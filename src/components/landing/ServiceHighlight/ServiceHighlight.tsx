'use client';

import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/landing/shared/SectionHeader';
import { ServiceCard } from './ServiceCard';

export function ServiceHighlight() {
    const t = useTranslations('home.services');

    const services = [
        { id: 'web', title: t('web.title'), description: t('web.description') },
        { id: 'ecommerce', title: t('ecommerce.title'), description: t('ecommerce.description') },
        { id: 'marketing', title: t('marketing.title'), description: t('marketing.description') }
    ] as const;

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <SectionHeader
                    title={t('title')}
                    subtitle={t('subtitle')}
                    align="center"
                />

                <div className="mt-12 grid md:grid-cols-3 gap-8">
                    {services.map((service) => (
                        <ServiceCard key={service.id} {...service} />
                    ))}
                </div>
            </div>
        </section>
    );
}
