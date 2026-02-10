'use client';

import { useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import { CaseStudy } from '@/data/case-studies';

export function ProjectHeader({ study }: { study: CaseStudy }) {
    const locale = useLocale();
    const lang = locale as 'ko' | 'en';

    return (
        <section className="relative pt-32 pb-20 bg-slate-900 text-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-blue-300 text-sm font-medium mb-6 backdrop-blur-sm border border-white/5"
                    >
                        {study.category.toUpperCase()}
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-bold mb-8 leading-tight selection:bg-blue-500/30"
                    >
                        {study.title[lang]}
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-wrap justify-center gap-2"
                    >
                        {study.tags[lang].map((tag) => (
                            <span key={tag} className="px-3 py-1 bg-white/5 rounded-lg text-slate-300 text-sm backdrop-blur-md">
                                #{tag}
                            </span>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Background Decorative */}
            <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
                <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-blue-600/40 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[20%] w-[400px] h-[400px] bg-purple-600/40 rounded-full blur-[100px]" />
            </div>
        </section>
    );
}
