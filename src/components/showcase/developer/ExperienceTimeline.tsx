'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion, type Transition } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';

const experienceKeys = ['exp1', 'exp2', 'exp3', 'exp4'] as const;

export function ExperienceTimeline() {
    const t = useTranslations('showcase.developer.experience');
    const prefersReducedMotion = useReducedMotion();

    return (
        <section className="py-24 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00ff88]/[0.02] to-transparent" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Section header */}
                <motion.div
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 } as Transition}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#e6edf3] font-mono">
                        <span className="text-[#00ff88]">{'// '}</span>
                        {t('title')}
                    </h2>
                    <p className="mt-4 text-[#8b949e] text-lg font-mono">{t('subtitle')}</p>
                </motion.div>

                {/* Timeline */}
                <div className="relative max-w-4xl mx-auto">
                    {/* Center line */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[#30363d] md:-translate-x-px" />

                    <div className="space-y-12">
                        {experienceKeys.map((key, idx) => {
                            const isLeft = idx % 2 === 0;
                            const isEducation = key === 'exp4';

                            return (
                                <motion.div
                                    key={key}
                                    initial={
                                        prefersReducedMotion
                                            ? undefined
                                            : { opacity: 0, x: isLeft ? -30 : 30 }
                                    }
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: idx * 0.1 } as Transition}
                                    className={`relative flex items-start gap-8 md:gap-0 ${
                                        isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                                    }`}
                                >
                                    {/* Timeline dot */}
                                    <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-[#00ff88] rounded-full md:-translate-x-1.5 translate-y-6 z-10 ring-4 ring-[#0d1117]" />

                                    {/* Content card */}
                                    <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? 'md:pr-0' : 'md:pl-0'}`}>
                                        <div className="p-6 bg-[#161b22] border border-[#30363d] rounded-xl hover:border-[#00ff88]/30 transition-colors">
                                            {/* Period */}
                                            <span className="inline-block px-3 py-1 text-xs font-mono text-[#00ff88] bg-[#00ff88]/10 rounded-full mb-3">
                                                {t(`items.${key}.period`)}
                                            </span>

                                            {/* Icon + Company */}
                                            <div className="flex items-center gap-2 mb-2">
                                                {isEducation ? (
                                                    <GraduationCap className="w-4 h-4 text-[#8b949e]" />
                                                ) : (
                                                    <Briefcase className="w-4 h-4 text-[#8b949e]" />
                                                )}
                                                <span className="text-[#8b949e] text-sm font-mono">
                                                    {t(`items.${key}.company`)}
                                                </span>
                                            </div>

                                            {/* Role */}
                                            <h3 className="text-lg font-bold text-[#e6edf3] mb-2">
                                                {t(`items.${key}.role`)}
                                            </h3>

                                            {/* Description */}
                                            <p className="text-[#8b949e] text-sm leading-relaxed">
                                                {t(`items.${key}.description`)}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Spacer for opposite side */}
                                    <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
