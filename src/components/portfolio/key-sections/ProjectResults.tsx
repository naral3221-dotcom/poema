'use client';

import { useLocale } from 'next-intl';
import { CaseStudy } from '@/data/case-studies';
import { motion } from 'framer-motion';

export function ProjectResults({ study }: { study: CaseStudy }) {
    const locale = useLocale();
    const lang = locale as 'ko' | 'en';

    return (
        <section className="py-20 bg-primary text-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold">Key Results</h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">
                    {study.results.map((result, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 text-center"
                        >
                            <div className="text-sm text-blue-300 font-medium uppercase tracking-wider mb-2">
                                {result.metric[lang]}
                            </div>
                            <div className="text-4xl font-bold text-white mb-2">
                                {result.after}
                            </div>
                            {result.improvement && (
                                <div className="inline-block px-2 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded">
                                    {result.improvement}
                                </div>
                            )}
                            {result.before && (
                                <div className="mt-4 text-xs text-slate-400">
                                    Previously: {result.before}
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
