'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion, type Transition } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Server, Cloud } from 'lucide-react';

interface Skill {
    key: string;
    level: number;
}

const skillCategories: { category: string; icon: typeof Code2; skills: Skill[] }[] = [
    {
        category: 'frontend',
        icon: Code2,
        skills: [
            { key: 'react', level: 95 },
            { key: 'nextjs', level: 90 },
            { key: 'typescript', level: 92 },
            { key: 'tailwind', level: 88 },
        ],
    },
    {
        category: 'backend',
        icon: Server,
        skills: [
            { key: 'nodejs', level: 88 },
            { key: 'python', level: 82 },
            { key: 'postgresql', level: 85 },
            { key: 'graphql', level: 78 },
        ],
    },
    {
        category: 'devops',
        icon: Cloud,
        skills: [
            { key: 'docker', level: 80 },
            { key: 'aws', level: 75 },
            { key: 'github_actions', level: 85 },
            { key: 'kubernetes', level: 65 },
        ],
    },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
    const prefersReducedMotion = useReducedMotion();
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

    return (
        <div ref={ref} className="space-y-2">
            <div className="flex justify-between items-center font-mono text-sm">
                <span className="text-[#e6edf3]">{name}</span>
                <span className="text-[#00ff88]">{level}%</span>
            </div>
            <div className="h-2 bg-[#21262d] rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${level}%` } : { width: 0 }}
                    transition={
                        prefersReducedMotion
                            ? { duration: 0 }
                            : ({ duration: 1, delay, ease: 'easeOut' } as Transition)
                    }
                    className="h-full rounded-full bg-gradient-to-r from-[#00ff88] to-[#00d4ff]"
                />
            </div>
        </div>
    );
}

export function SkillsSection() {
    const t = useTranslations('showcase.developer.skills');
    const prefersReducedMotion = useReducedMotion();

    const stagger = {
        animate: { transition: { staggerChildren: 0.15 } },
    };

    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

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
                        <span className="text-[#00ff88]">{'< '}</span>
                        {t('title')}
                        <span className="text-[#00ff88]">{' />'}</span>
                    </h2>
                    <p className="mt-4 text-[#8b949e] text-lg font-mono">{t('subtitle')}</p>
                </motion.div>

                {/* Skills grid */}
                <motion.div
                    variants={stagger}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {skillCategories.map((cat, catIdx) => {
                        const Icon = cat.icon;
                        return (
                            <motion.div
                                key={cat.category}
                                variants={prefersReducedMotion ? {} : fadeInUp}
                                className="p-6 bg-[#161b22] border border-[#30363d] rounded-xl hover:border-[#00ff88]/30 transition-colors"
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2 bg-[#00ff88]/10 rounded-lg">
                                        <Icon className="w-5 h-5 text-[#00ff88]" />
                                    </div>
                                    <h3 className="text-lg font-bold text-[#e6edf3] font-mono">
                                        {t(cat.category)}
                                    </h3>
                                </div>
                                <div className="space-y-4">
                                    {cat.skills.map((skill, idx) => (
                                        <SkillBar
                                            key={skill.key}
                                            name={t(`items.${skill.key}`)}
                                            level={skill.level}
                                            delay={catIdx * 0.2 + idx * 0.1}
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
