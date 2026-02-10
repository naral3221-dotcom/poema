'use client';

import { useRef } from 'react';
import { useTranslations } from 'next-intl';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface Project {
    id: string;
    titleKey: string;
    category: string;
    color: string;
    accent: string;
}

const projects: Project[] = [
    { id: '1', titleKey: 'project1_title', category: 'Branding', color: 'from-[#FF6B6B] to-[#ee5a5a]', accent: '#FF6B6B' },
    { id: '2', titleKey: 'project2_title', category: 'Web Design', color: 'from-[#4F46E5] to-[#6366F1]', accent: '#4F46E5' },
    { id: '3', titleKey: 'project3_title', category: 'Campaign', color: 'from-emerald-500 to-teal-500', accent: '#10B981' },
    { id: '4', titleKey: 'project4_title', category: 'UI/UX', color: 'from-amber-500 to-orange-500', accent: '#F59E0B' },
    { id: '5', titleKey: 'project5_title', category: 'Motion', color: 'from-purple-500 to-pink-500', accent: '#A855F7' },
    { id: '6', titleKey: 'project6_title', category: 'Art Direction', color: 'from-cyan-500 to-blue-500', accent: '#06B6D4' },
];

export function HorizontalGallery() {
    const t = useTranslations('showcase.agency.gallery');
    const prefersReducedMotion = useReducedMotion();
    const containerRef = useRef<HTMLElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    const x = useTransform(scrollYProgress, [0, 1], ['0%', '-60%']);

    return (
        <section id="projects" ref={containerRef} className="relative h-[300vh] bg-white">
            <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
                {/* Section header */}
                <div className="container mx-auto px-4 md:px-6 mb-12">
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

                {/* Horizontal scroll track */}
                <motion.div
                    ref={scrollRef}
                    style={prefersReducedMotion ? {} : { x }}
                    className="flex gap-8 pl-4 md:pl-12"
                >
                    {projects.map((project, idx) => (
                        <motion.div
                            key={project.id}
                            initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.05 }}
                            className="group relative flex-shrink-0 w-[340px] sm:w-[400px] md:w-[480px] aspect-[4/5] rounded-3xl overflow-hidden cursor-pointer"
                        >
                            {/* Gradient background as placeholder */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`} />

                            {/* Overlay on hover */}
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500" />

                            {/* Content */}
                            <div className="relative h-full flex flex-col justify-end p-8">
                                <span className="text-xs font-semibold uppercase tracking-widest text-white/70 mb-2">
                                    {project.category}
                                </span>
                                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                                    {t(project.titleKey)}
                                </h3>
                                <div className="flex items-center gap-2 text-white/80 group-hover:text-white transition-colors">
                                    <span className="text-sm font-medium">{t('view_project')}</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
