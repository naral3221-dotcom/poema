'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion, type Transition } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';

function TypingText({ text, delay = 0 }: { text: string; delay?: number }) {
    const [displayed, setDisplayed] = useState('');
    const [started, setStarted] = useState(false);

    useEffect(() => {
        const startTimer = setTimeout(() => setStarted(true), delay);
        return () => clearTimeout(startTimer);
    }, [delay]);

    useEffect(() => {
        if (!started) return;
        if (displayed.length >= text.length) return;

        const timer = setTimeout(() => {
            setDisplayed(text.slice(0, displayed.length + 1));
        }, 50 + Math.random() * 40);

        return () => clearTimeout(timer);
    }, [displayed, text, started]);

    return (
        <span>
            {displayed}
            {displayed.length < text.length && (
                <span className="animate-pulse text-[#00ff88]">|</span>
            )}
        </span>
    );
}

export function DevHero() {
    const t = useTranslations('showcase.developer.hero');
    const prefersReducedMotion = useReducedMotion();

    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease: 'easeOut' } as Transition,
    };

    const animProps = prefersReducedMotion ? {} : fadeIn;

    return (
        <section className="relative min-h-[90vh] flex items-center overflow-hidden">
            {/* Background grid pattern */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(rgba(0,255,136,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.3) 1px, transparent 1px)`,
                    backgroundSize: '60px 60px',
                }}
            />

            {/* Glow effects */}
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#00ff88]/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-[100px]" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="max-w-4xl">
                    {/* Terminal-style header */}
                    <motion.div
                        {...animProps}
                        className="mb-8 inline-flex items-center gap-2 px-4 py-2 bg-[#161b22] border border-[#30363d] rounded-lg font-mono text-sm"
                    >
                        <span className="text-[#00ff88]">{t('terminal_prefix')}</span>
                        <TypingText
                            text={`cat about.txt`}
                            delay={prefersReducedMotion ? 0 : 500}
                        />
                    </motion.div>

                    {/* Greeting */}
                    <motion.p
                        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 } as Transition}
                        className="text-[#8b949e] text-lg sm:text-xl font-mono mb-2"
                    >
                        {t('greeting')}
                    </motion.p>

                    {/* Name */}
                    <motion.h1
                        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.3 } as Transition}
                        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight"
                    >
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00ff88] via-[#00d4ff] to-[#00ff88]">
                            {t('name')}
                        </span>
                    </motion.h1>

                    {/* Role */}
                    <motion.p
                        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 } as Transition}
                        className="mt-4 text-2xl sm:text-3xl md:text-4xl font-bold text-[#e6edf3]"
                    >
                        {t('role')}
                    </motion.p>

                    {/* Tagline */}
                    <motion.p
                        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.7 } as Transition}
                        className="mt-6 text-lg sm:text-xl text-[#8b949e] max-w-2xl leading-relaxed font-mono"
                    >
                        {t('tagline')}
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.9 } as Transition}
                        className="mt-10 flex flex-col sm:flex-row gap-4"
                    >
                        <a
                            href="#projects"
                            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#00ff88] text-[#0d1117] font-bold rounded-lg hover:bg-[#00dd77] transition-colors text-lg"
                        >
                            {t('cta_projects')}
                            <ChevronRight className="w-5 h-5" />
                        </a>
                        <a
                            href="#contact"
                            className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-[#30363d] text-[#e6edf3] font-bold rounded-lg hover:border-[#00ff88] hover:text-[#00ff88] transition-colors text-lg"
                        >
                            {t('cta_contact')}
                        </a>
                    </motion.div>

                    {/* Accent line */}
                    <motion.div
                        initial={prefersReducedMotion ? undefined : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 1, delay: 1.1, ease: 'easeOut' } as Transition}
                        className="mt-16 h-0.5 w-24 bg-gradient-to-r from-[#00ff88] to-transparent rounded-full origin-left"
                    />
                </div>
            </div>
        </section>
    );
}
