'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { WavyBackground } from '@/components/ui/WavyBackground';

interface PortfolioHeroProps {
    title: string;
    subtitle?: string;
    projectCount: number;
    categoryCount: number;
    className?: string;
}

const stats = (projectCount: number, categoryCount: number) => [
    { value: `${projectCount}+`, label: 'Projects' },
    { value: `${categoryCount}`, label: 'Categories' },
    { value: '100%', label: 'Satisfaction' },
];

export function PortfolioHero({
    title,
    subtitle,
    projectCount,
    categoryCount,
    className,
}: PortfolioHeroProps) {
    const statItems = stats(projectCount, categoryCount);

    return (
        <section className={cn('relative w-full', className)}>
            <WavyBackground
                containerClassName="min-h-[70vh] pt-24"
                className="w-full max-w-4xl mx-auto px-6"
                colors={["#38bdf8", "#818cf8", "#c084fc", "#e879f9", "#22d3ee"]}
                waveWidth={50}
                backgroundFill="#0f172a"
                blur={10}
                speed="slow"
                waveOpacity={0.5}
            >
                <div className="text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6"
                    >
                        {title}
                    </motion.h1>

                    {subtitle && (
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-12 leading-relaxed"
                        >
                            {subtitle}
                        </motion.p>
                    )}

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex items-center justify-center gap-8 md:gap-16"
                    >
                        {statItems.map((stat, idx) => (
                            <div key={idx} className="text-center">
                                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                                    {stat.value}
                                </div>
                                <div className="text-sm md:text-base text-slate-400 mt-1">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </WavyBackground>
        </section>
    );
}
