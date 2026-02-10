'use client';

import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/landing/shared/SectionHeader';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageSquare, FileText, Code2, Rocket, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ProcessSteps() {
    const t = useTranslations('home.process');
    const prefersReducedMotion = useReducedMotion();

    const steps = [
        { id: 1, key: 'step1', number: '01', icon: MessageSquare, duration: '1~2일' },
        { id: 2, key: 'step2', number: '02', icon: FileText, duration: '3~5일' },
        { id: 3, key: 'step3', number: '03', icon: Code2, duration: '2~4주' },
        { id: 4, key: 'step4', number: '04', icon: Rocket, duration: '1주' },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <section className="py-24 bg-gradient-to-b from-white to-slate-50">
            <div className="container mx-auto px-4 md:px-6">
                <SectionHeader
                    title={t('title')}
                    subtitle={t('subtitle')}
                    align="center"
                />

                {/* Desktop Layout */}
                <motion.div
                    variants={prefersReducedMotion ? {} : containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="mt-16 hidden md:grid md:grid-cols-4 gap-6 relative"
                >
                    {/* Animated Progress Line */}
                    <div className="absolute top-10 left-[12.5%] right-[12.5%] h-[3px] bg-slate-100 z-0">
                        <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-primary via-accent to-primary origin-left"
                        />
                    </div>

                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        const isLast = index === steps.length - 1;

                        return (
                            <motion.div
                                key={step.id}
                                variants={prefersReducedMotion ? {} : itemVariants}
                                className="relative z-10 flex flex-col items-center text-center group"
                            >
                                {/* Step Circle */}
                                <div className="relative mb-6">
                                    <motion.div
                                        whileHover={{ scale: 1.1 }}
                                        className={cn(
                                            "w-20 h-20 rounded-full bg-white border-2 flex items-center justify-center transition-all duration-300",
                                            "group-hover:border-primary group-hover:shadow-lg group-hover:shadow-primary/20",
                                            "border-slate-200"
                                        )}
                                    >
                                        <Icon className="w-8 h-8 text-slate-400 group-hover:text-primary transition-colors" />
                                    </motion.div>

                                    {/* Step Number Badge */}
                                    <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shadow-md">
                                        {step.number}
                                    </div>

                                    {/* Completed Check (for visual progression feel) */}
                                    {!isLast && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.5 + index * 0.2 }}
                                            className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center"
                                        >
                                            <Check className="w-3 h-3 text-white" />
                                        </motion.div>
                                    )}
                                </div>

                                {/* Content */}
                                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                                    {t(`${step.key}`)}
                                </h3>
                                <p className="text-slate-600 text-sm leading-relaxed mb-3">
                                    {t(`${step.key}_desc`)}
                                </p>

                                {/* Duration Badge */}
                                <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-xs font-medium text-slate-600">
                                    ~{step.duration}
                                </span>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Mobile Layout - Vertical Timeline */}
                <div className="mt-12 md:hidden relative">
                    {/* Vertical Line */}
                    <div className="absolute left-8 top-0 bottom-0 w-[2px] bg-slate-200">
                        <motion.div
                            initial={{ scaleY: 0 }}
                            whileInView={{ scaleY: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5 }}
                            className="w-full h-full bg-gradient-to-b from-primary to-accent origin-top"
                        />
                    </div>

                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <motion.div
                                key={step.id}
                                initial={prefersReducedMotion ? {} : { opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                className="relative pl-20 pb-10 last:pb-0"
                            >
                                {/* Circle */}
                                <div className="absolute left-0 w-16 h-16 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center">
                                    <Icon className="w-6 h-6 text-primary" />
                                    <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                                        {step.number}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
                                    <h3 className="text-base font-bold text-slate-900 mb-1">
                                        {t(`${step.key}`)}
                                    </h3>
                                    <p className="text-slate-600 text-sm mb-2">
                                        {t(`${step.key}_desc`)}
                                    </p>
                                    <span className="text-xs text-slate-400">~{step.duration}</span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
