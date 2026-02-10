'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion, type Transition } from 'framer-motion';
import { ExternalLink, Github, Folder } from 'lucide-react';

const projectKeys = ['project1', 'project2', 'project3', 'project4'] as const;

const projectColors = [
    'from-[#00ff88]/20 to-[#00d4ff]/20',
    'from-purple-500/20 to-pink-500/20',
    'from-yellow-500/20 to-orange-500/20',
    'from-blue-500/20 to-cyan-500/20',
];

export function ProjectCards() {
    const t = useTranslations('showcase.developer.projects');
    const prefersReducedMotion = useReducedMotion();

    return (
        <section id="projects" className="py-24 relative">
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
                        <span className="text-[#00ff88]">{'{ '}</span>
                        {t('title')}
                        <span className="text-[#00ff88]">{' }'}</span>
                    </h2>
                    <p className="mt-4 text-[#8b949e] text-lg font-mono">{t('subtitle')}</p>
                </motion.div>

                {/* Project grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projectKeys.map((key, idx) => (
                        <motion.div
                            key={key}
                            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 } as Transition}
                            className="group relative bg-[#161b22] border border-[#30363d] rounded-xl overflow-hidden hover:border-[#00ff88]/40 transition-all duration-300"
                        >
                            {/* Gradient top bar */}
                            <div className={`h-1.5 bg-gradient-to-r ${projectColors[idx]}`} />

                            <div className="p-6 sm:p-8">
                                {/* Icon and title */}
                                <div className="flex items-start justify-between mb-4">
                                    <div className="p-2 bg-[#21262d] rounded-lg">
                                        <Folder className="w-6 h-6 text-[#00ff88]" />
                                    </div>
                                    <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <a
                                            href="#"
                                            className="text-[#8b949e] hover:text-[#00ff88] transition-colors"
                                            aria-label={t('view_code')}
                                        >
                                            <Github className="w-5 h-5" />
                                        </a>
                                        <a
                                            href="#"
                                            className="text-[#8b949e] hover:text-[#00ff88] transition-colors"
                                            aria-label={t('live_demo')}
                                        >
                                            <ExternalLink className="w-5 h-5" />
                                        </a>
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-[#e6edf3] mb-3 group-hover:text-[#00ff88] transition-colors">
                                    {t(`items.${key}.title`)}
                                </h3>

                                <p className="text-[#8b949e] text-sm leading-relaxed mb-6">
                                    {t(`items.${key}.description`)}
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2">
                                    {t(`items.${key}.tags`)
                                        .split(', ')
                                        .map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-3 py-1 text-xs font-mono text-[#00ff88] bg-[#00ff88]/10 border border-[#00ff88]/20 rounded-full"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                </div>
                            </div>

                            {/* Hover overlay links */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex items-end">
                                <div className="p-6 sm:p-8 w-full flex gap-4 pointer-events-auto">
                                    <a
                                        href="#"
                                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#21262d] border border-[#30363d] text-[#e6edf3] text-sm font-mono rounded-lg hover:border-[#00ff88] hover:text-[#00ff88] transition-colors"
                                    >
                                        <Github className="w-4 h-4" />
                                        {t('view_code')}
                                    </a>
                                    <a
                                        href="#"
                                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#00ff88] text-[#0d1117] text-sm font-bold rounded-lg hover:bg-[#00dd77] transition-colors"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                        {t('live_demo')}
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
