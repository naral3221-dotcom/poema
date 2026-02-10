'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion, type Transition } from 'framer-motion';
import { useMemo } from 'react';

// Generate dummy contribution data (52 weeks x 7 days)
function generateContributions(): number[][] {
    const weeks: number[][] = [];
    for (let w = 0; w < 52; w++) {
        const week: number[] = [];
        for (let d = 0; d < 7; d++) {
            const rand = Math.random();
            if (rand < 0.25) week.push(0);
            else if (rand < 0.5) week.push(Math.floor(Math.random() * 3) + 1);
            else if (rand < 0.75) week.push(Math.floor(Math.random() * 5) + 3);
            else week.push(Math.floor(Math.random() * 8) + 5);
        }
        weeks.push(week);
    }
    return weeks;
}

function getColor(count: number): string {
    if (count === 0) return 'bg-[#161b22]';
    if (count <= 2) return 'bg-[#0e4429]';
    if (count <= 4) return 'bg-[#006d32]';
    if (count <= 7) return 'bg-[#26a641]';
    return 'bg-[#39d353]';
}

export function ContributionGrid() {
    const t = useTranslations('showcase.developer.contributions');
    const prefersReducedMotion = useReducedMotion();

    const contributions = useMemo(() => generateContributions(), []);

    const totalCommits = useMemo(
        () => contributions.flat().reduce((sum, c) => sum + c, 0),
        [contributions]
    );

    const stats = [
        { label: t('total_commits'), value: totalCommits.toLocaleString() },
        { label: t('longest_streak'), value: `38 ${t('days')}` },
        { label: t('current_streak'), value: `12 ${t('days')}` },
        { label: t('repositories'), value: '24' },
    ];

    return (
        <section className="py-24 relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section header */}
                <motion.div
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 } as Transition}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#e6edf3] font-mono">
                        <span className="text-[#00ff88]">{'$ '}</span>
                        {t('title')}
                    </h2>
                    <p className="mt-4 text-[#8b949e] text-lg font-mono">{t('subtitle')}</p>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 } as Transition}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
                >
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="p-4 bg-[#161b22] border border-[#30363d] rounded-xl text-center"
                        >
                            <p className="text-2xl sm:text-3xl font-extrabold text-[#00ff88] font-mono">
                                {stat.value}
                            </p>
                            <p className="mt-1 text-sm text-[#8b949e] font-mono">{stat.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Contribution grid */}
                <motion.div
                    initial={prefersReducedMotion ? undefined : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 } as Transition}
                    className="p-6 bg-[#161b22] border border-[#30363d] rounded-xl overflow-x-auto"
                >
                    <div className="flex gap-[3px] min-w-[720px]">
                        {contributions.map((week, wIdx) => (
                            <div key={wIdx} className="flex flex-col gap-[3px]">
                                {week.map((count, dIdx) => (
                                    <div
                                        key={dIdx}
                                        className={`w-[11px] h-[11px] rounded-[2px] ${getColor(count)} border border-[#1b1f23]/50`}
                                        title={`${count} contributions`}
                                    />
                                ))}
                            </div>
                        ))}
                    </div>

                    {/* Legend */}
                    <div className="mt-4 flex items-center justify-end gap-1.5 text-xs text-[#8b949e] font-mono">
                        <span>Less</span>
                        {[0, 2, 4, 7, 10].map((level) => (
                            <div
                                key={level}
                                className={`w-[11px] h-[11px] rounded-[2px] ${getColor(level)} border border-[#1b1f23]/50`}
                            />
                        ))}
                        <span>More</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
