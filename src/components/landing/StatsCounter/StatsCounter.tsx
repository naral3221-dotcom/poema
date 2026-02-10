'use client';

import { memo, useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useInView } from 'react-intersection-observer';
import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Star, UserCheck, Clock, LucideIcon } from 'lucide-react';

interface CounterProps {
    end: number;
    suffix?: string;
    duration?: number;
    decimals?: number;
}

const Counter = memo(function Counter({ end, suffix = '', duration = 1500, decimals = 0 }: CounterProps) {
    const [count, setCount] = useState(0);
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.3,
    });

    useEffect(() => {
        if (inView) {
            let start = 0;
            const increment = end / (duration / 16);
            const decimalFactor = Math.pow(10, decimals);

            const timer = setInterval(() => {
                start += increment;
                if (start >= end) {
                    setCount(end);
                    clearInterval(timer);
                } else {
                    setCount(Math.round(start * decimalFactor) / decimalFactor);
                }
            }, 16);

            return () => clearInterval(timer);
        }
    }, [inView, end, duration, decimals]);

    return (
        <span ref={ref}>
            {decimals > 0 ? count.toFixed(decimals) : count}
            {suffix}
        </span>
    );
});

interface StatItemProps {
    icon: LucideIcon;
    value: number;
    suffix: string;
    label: string;
    description?: string;
    progressPercent?: number;
    decimals?: number;
    index: number;
}

const StatItem = memo(function StatItem({
    icon: Icon,
    value,
    suffix,
    label,
    description,
    progressPercent,
    decimals = 0,
    index,
}: StatItemProps) {
    const prefersReducedMotion = useReducedMotion();
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

    return (
        <motion.div
            ref={ref}
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="text-center group"
        >
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-white/10 mb-4 group-hover:bg-white/20 transition-colors">
                <Icon className="w-7 h-7 text-accent" />
            </div>

            {/* Value */}
            <div className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-2">
                <Counter end={value} suffix={suffix} decimals={decimals} />
            </div>

            {/* Label */}
            <div className="text-slate-300 font-medium mb-3">{label}</div>

            {/* Progress Bar */}
            {progressPercent !== undefined && (
                <div className="w-full max-w-[120px] mx-auto h-1.5 bg-white/20 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${progressPercent}%` } : {}}
                        transition={{ duration: 1.5, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-accent to-blue-400 rounded-full"
                    />
                </div>
            )}

            {/* Description */}
            {description && (
                <div className="mt-2 text-xs text-slate-400">{description}</div>
            )}
        </motion.div>
    );
});

export const StatsCounter = memo(function StatsCounter() {
    const t = useTranslations('home.stats');

    const stats = [
        {
            icon: Briefcase,
            value: 50,
            suffix: '+',
            label: t('projects'),
            progressPercent: 85,
            description: '다양한 산업군 경험',
        },
        {
            icon: Star,
            value: 4.9,
            suffix: '',
            label: t('satisfaction'),
            decimals: 1,
            progressPercent: 98,
            description: '5점 만점',
        },
        {
            icon: UserCheck,
            value: 80,
            suffix: '%',
            label: t('retention'),
            progressPercent: 80,
            description: '업계 평균 대비 +30%',
        },
        {
            icon: Clock,
            value: 4,
            suffix: '',
            label: t('duration'),
            progressPercent: 70,
            description: '주 평균',
        },
    ];

    return (
        <section className="py-24 bg-gradient-to-br from-primary via-slate-900 to-primary relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                    backgroundSize: '40px 40px',
                }} />
            </div>

            {/* Gradient Orbs */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                    {stats.map((stat, index) => (
                        <StatItem key={index} {...stat} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
});
