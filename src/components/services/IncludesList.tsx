'use client';

import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/landing/shared/SectionHeader';
import { Check } from 'lucide-react';

interface IncludesListProps {
    items: { title: string; desc: string }[];
}

export function IncludesList({ items }: IncludesListProps) {
    const t = useTranslations('service_details.common');

    return (
        <section className="py-20 bg-slate-50">
            <div className="container mx-auto px-4 md:px-6">
                <SectionHeader title={t('includes_title')} align="left" />

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {items.map((item, index) => (
                        <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                                <Check className="w-4 h-4 text-blue-600" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                            <p className="text-slate-600 text-sm">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
