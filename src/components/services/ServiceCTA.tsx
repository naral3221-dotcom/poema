'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';

interface ServiceCTAProps {
    type: 'web' | 'ecommerce' | 'marketing';
}

export function ServiceCTA({ type }: ServiceCTAProps) {
    const t = useTranslations('service_details.common');
    const tHome = useTranslations('home.cta');

    return (
        <section className="py-24 bg-primary text-white text-center">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold mb-6">{tHome('title')}</h2>
                <p className="text-slate-300 mb-8 max-w-xl mx-auto">{tHome('description')}</p>
                <Button href={`/contact?type=${type}`} variant="primary" className="bg-blue-600 hover:bg-blue-500 text-white border-0 px-8 py-4 text-lg h-auto">
                    {t('cta_button')}
                </Button>
            </div>
        </section>
    );
}
