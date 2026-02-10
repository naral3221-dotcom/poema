'use client';

import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/landing/shared/SectionHeader';
import { Button } from '@/components/ui/Button';

export function RelatedPortfolio() {
    const t = useTranslations('home.portfolio');

    return (
        <section className="py-20 bg-white border-t border-slate-100">
            <div className="container mx-auto px-4 md:px-6">
                <SectionHeader title={t('title')} align="center" />
                <div className="text-center text-slate-500 py-10 bg-slate-50 rounded-lg">
                    Portfolio Items will be loaded here (Placeholder)
                </div>
                <div className="mt-8 text-center">
                    <Button href="/portfolio" variant="outline">
                        {t('view_all')}
                    </Button>
                </div>
            </div>
        </section>
    );
}
