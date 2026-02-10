'use client';

import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/landing/shared/SectionHeader';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface TargetAudienceProps {
    targets: string[];
}

export function TargetAudience({ targets }: TargetAudienceProps) {
    const t = useTranslations('service_details.common');

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <SectionHeader title={t('target_title')} align="center" />

                <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
                    {targets.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-slate-50 p-6 rounded-xl border border-slate-100 flex flex-col items-center text-center hover:border-primary/20 transition-colors"
                        >
                            <CheckCircle2 className="w-10 h-10 text-primary mb-4" />
                            <p className="text-slate-700 font-medium leading-relaxed break-keep">
                                {item}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
