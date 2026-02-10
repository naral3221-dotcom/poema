'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';
import { Palette, Globe, Megaphone, Camera, Smartphone, PenTool } from 'lucide-react';

interface Service {
    id: string;
    titleKey: string;
    descKey: string;
    icon: typeof Palette;
    accent: string;
    bgHover: string;
}

const services: Service[] = [
    {
        id: 'branding',
        titleKey: 'branding_title',
        descKey: 'branding_desc',
        icon: Palette,
        accent: 'text-[#FF6B6B]',
        bgHover: 'group-hover:bg-[#FF6B6B]/5',
    },
    {
        id: 'webdesign',
        titleKey: 'webdesign_title',
        descKey: 'webdesign_desc',
        icon: Globe,
        accent: 'text-[#4F46E5]',
        bgHover: 'group-hover:bg-[#4F46E5]/5',
    },
    {
        id: 'marketing',
        titleKey: 'marketing_title',
        descKey: 'marketing_desc',
        icon: Megaphone,
        accent: 'text-emerald-500',
        bgHover: 'group-hover:bg-emerald-500/5',
    },
    {
        id: 'photography',
        titleKey: 'photography_title',
        descKey: 'photography_desc',
        icon: Camera,
        accent: 'text-amber-500',
        bgHover: 'group-hover:bg-amber-500/5',
    },
    {
        id: 'mobile',
        titleKey: 'mobile_title',
        descKey: 'mobile_desc',
        icon: Smartphone,
        accent: 'text-purple-500',
        bgHover: 'group-hover:bg-purple-500/5',
    },
    {
        id: 'illustration',
        titleKey: 'illustration_title',
        descKey: 'illustration_desc',
        icon: PenTool,
        accent: 'text-cyan-500',
        bgHover: 'group-hover:bg-cyan-500/5',
    },
];

export function ServiceShowcase() {
    const t = useTranslations('showcase.agency.services');
    const prefersReducedMotion = useReducedMotion();

    return (
        <section className="py-28 md:py-36 bg-[#fafafa]">
            <div className="container mx-auto px-4 md:px-6">
                {/* Header */}
                <div className="max-w-3xl mb-16 md:mb-20">
                    <motion.p
                        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-sm font-semibold text-[#4F46E5] tracking-widest uppercase mb-3"
                    >
                        {t('label')}
                    </motion.p>
                    <motion.h2
                        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight"
                    >
                        {t('title')}
                    </motion.h2>
                </div>

                {/* Services grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, idx) => {
                        const Icon = service.icon;
                        return (
                            <motion.div
                                key={service.id}
                                initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.08 }}
                                whileHover={{ y: -6 }}
                                className={`group relative p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer ${service.bgHover}`}
                            >
                                {/* Icon */}
                                <div className="mb-6">
                                    <Icon className={`w-8 h-8 ${service.accent}`} />
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold text-slate-900 mb-3">
                                    {t(service.titleKey)}
                                </h3>
                                <p className="text-slate-500 leading-relaxed text-sm">
                                    {t(service.descKey)}
                                </p>

                                {/* Expand arrow on hover */}
                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    whileHover={{ opacity: 1, x: 0 }}
                                    className="absolute top-8 right-8 w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                >
                                    <svg className="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </motion.div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
