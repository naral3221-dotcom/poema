'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { FloatingPaths } from './FloatingPaths';

export function HeroSection() {
    const t = useTranslations('home.hero');
    const prefersReducedMotion = useReducedMotion();

    const title = t('title');
    const words = title.split(' ');

    return (
        <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-white dark:bg-neutral-950">
            {/* Animated Background Paths */}
            <div className="absolute inset-0">
                <FloatingPaths position={1} />
                <FloatingPaths position={-1} />
            </div>

            <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 2 }}
                    className="max-w-4xl mx-auto"
                >
                    {/* Main Headline with Letter Animation */}
                    <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold mb-8 tracking-tighter">
                        {words.map((word, wordIndex) => (
                            <span
                                key={wordIndex}
                                className="inline-block mr-4 last:mr-0"
                            >
                                {word.split('').map((letter, letterIndex) => (
                                    <motion.span
                                        key={`${wordIndex}-${letterIndex}`}
                                        initial={prefersReducedMotion ? {} : { y: 100, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={prefersReducedMotion ? {} : {
                                            delay: wordIndex * 0.1 + letterIndex * 0.03,
                                            type: 'spring',
                                            stiffness: 150,
                                            damping: 25,
                                        }}
                                        className="inline-block text-transparent bg-clip-text
                                        bg-gradient-to-r from-neutral-900 to-neutral-700/80
                                        dark:from-white dark:to-white/80"
                                    >
                                        {letter}
                                    </motion.span>
                                ))}
                            </span>
                        ))}
                    </h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed"
                    >
                        {t('subtitle')}
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.7 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <div
                            className="inline-block group relative bg-gradient-to-b from-black/10 to-white/10
                            dark:from-white/10 dark:to-black/10 p-px rounded-2xl backdrop-blur-lg
                            overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                        >
                            <Button
                                href="/contact"
                                variant="ghost"
                                className="rounded-[1.15rem] px-8 py-6 text-lg font-semibold backdrop-blur-md
                                bg-white/95 hover:bg-white/100 dark:bg-black/95 dark:hover:bg-black/100
                                text-black dark:text-white transition-all duration-300
                                group-hover:-translate-y-0.5 border border-black/10 dark:border-white/10
                                hover:shadow-md dark:hover:shadow-neutral-800/50"
                            >
                                <span className="opacity-90 group-hover:opacity-100 transition-opacity">
                                    {t('cta_quote')}
                                </span>
                                <span
                                    className="ml-3 opacity-70 group-hover:opacity-100 group-hover:translate-x-1.5
                                    transition-all duration-300"
                                >
                                    &rarr;
                                </span>
                            </Button>
                        </div>

                        <Button
                            href="/portfolio"
                            variant="outline"
                            className="rounded-2xl px-8 py-6 text-lg font-semibold
                            bg-transparent hover:bg-slate-100 dark:hover:bg-neutral-800
                            text-slate-700 dark:text-slate-200 transition-all duration-300
                            border border-slate-200 dark:border-neutral-700"
                        >
                            {t('cta_portfolio')}
                        </Button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
