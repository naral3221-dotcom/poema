'use client';

import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/landing/shared/SectionHeader';

interface ServiceProcessProps {
    steps: { step: string; title: string; desc: string }[];
}

export function ServiceProcess({ steps }: ServiceProcessProps) {
    const t = useTranslations('service_details.common');

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <SectionHeader title={t('process_title')} align="center" />

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-10 left-0 w-full h-[2px] bg-slate-100 -z-10" />

                    {steps.map((item, index) => (
                        <div key={index} className="flex flex-col items-center text-center bg-white">
                            <div className="w-20 h-20 rounded-full bg-white border-2 border-slate-100 flex items-center justify-center text-xl font-bold text-slate-300 mb-6 shadow-sm">
                                {item.step}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                            <p className="text-slate-600 text-sm">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
