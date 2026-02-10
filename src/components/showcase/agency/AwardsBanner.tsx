'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';
import { Award } from 'lucide-react';

interface AwardItem {
    titleKey: string;
    year: string;
}

const awards: AwardItem[] = [
    { titleKey: 'award1', year: '2025' },
    { titleKey: 'award2', year: '2024' },
    { titleKey: 'award3', year: '2024' },
    { titleKey: 'award4', year: '2023' },
    { titleKey: 'award5', year: '2023' },
    { titleKey: 'award6', year: '2022' },
];

export function AwardsBanner() {
    const t = useTranslations('showcase.agency.awards');
    const prefersReducedMotion = useReducedMotion();

    // Duplicate for seamless loop
    const marqueeItems = [...awards, ...awards];

    return (
        <section className="py-20 bg-slate-900 overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 mb-12">
                <motion.h2
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold text-white text-center"
                >
                    {t('title')}
                </motion.h2>
            </div>

            {/* Marquee */}
            <div className="relative">
                {/* Fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-900 to-transparent z-10" />
                <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-900 to-transparent z-10" />

                <motion.div
                    animate={prefersReducedMotion ? {} : { x: ['0%', '-50%'] }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: 'loop',
                            duration: 30,
                            ease: 'linear',
                        },
                    }}
                    className="flex gap-8 w-max"
                >
                    {marqueeItems.map((award, idx) => (
                        <div
                            key={idx}
                            className="flex items-center gap-4 px-8 py-5 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm flex-shrink-0"
                        >
                            <Award className="w-6 h-6 text-[#FF6B6B] flex-shrink-0" />
                            <div>
                                <p className="text-white font-semibold whitespace-nowrap">{t(award.titleKey)}</p>
                                <p className="text-sm text-slate-400">{award.year}</p>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
