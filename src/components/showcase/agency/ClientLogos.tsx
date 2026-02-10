'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';

interface ClientLogo {
    name: string;
    abbr: string;
}

const clients: ClientLogo[] = [
    { name: 'TechCorp', abbr: 'TC' },
    { name: 'DesignLab', abbr: 'DL' },
    { name: 'MediaWave', abbr: 'MW' },
    { name: 'BrandFlow', abbr: 'BF' },
    { name: 'CloudPeak', abbr: 'CP' },
    { name: 'PixelArts', abbr: 'PA' },
    { name: 'NovaStar', abbr: 'NS' },
    { name: 'BlueSky', abbr: 'BS' },
];

export function ClientLogos() {
    const t = useTranslations('showcase.agency.clients');
    const prefersReducedMotion = useReducedMotion();

    const marqueeItems = [...clients, ...clients];

    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 mb-14 text-center">
                <motion.p
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-sm font-semibold text-slate-400 tracking-widest uppercase mb-3"
                >
                    {t('label')}
                </motion.p>
                <motion.h2
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-3xl md:text-4xl font-bold text-slate-900"
                >
                    {t('title')}
                </motion.h2>
            </div>

            {/* Logo marquee */}
            <div className="relative">
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

                <motion.div
                    animate={prefersReducedMotion ? {} : { x: ['0%', '-50%'] }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: 'loop',
                            duration: 25,
                            ease: 'linear',
                        },
                    }}
                    className="flex gap-12 items-center w-max"
                >
                    {marqueeItems.map((client, idx) => (
                        <div
                            key={idx}
                            className="flex-shrink-0 w-40 h-20 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center gap-3 hover:bg-slate-100 transition-colors"
                        >
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center">
                                <span className="text-xs font-bold text-slate-600">{client.abbr}</span>
                            </div>
                            <span className="text-sm font-semibold text-slate-600">{client.name}</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
