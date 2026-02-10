'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion, useScroll, useTransform, type Transition } from 'framer-motion';
import { useMemo, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

export function AgencyHero() {
    const t = useTranslations('showcase.agency.hero');
    const prefersReducedMotion = useReducedMotion();
    const sectionRef = useRef<HTMLElement>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end start'],
    });

    const titleY = useTransform(scrollYProgress, [0, 1], [0, 120]);
    const subtitleY = useTransform(scrollYProgress, [0, 1], [0, 60]);
    const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

    const shapes = useMemo(
        () =>
            Array.from({ length: 6 }, (_, i) => ({
                id: i,
                width: 60 + (i * 37) % 140,
                height: 60 + (i * 53) % 140,
                left: `${(i * 19 + 5) % 90}%`,
                top: `${(i * 23 + 10) % 80}%`,
                duration: 6 + (i % 4) * 2,
                delay: i * 0.5,
                rotate: i * 30,
            })),
        [],
    );

    const fadeIn = (delay: number) =>
        prefersReducedMotion
            ? {}
            : {
                  initial: { opacity: 0, y: 40 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.9, delay, ease: 'easeOut' } as Transition,
              };

    return (
        <section
            ref={sectionRef}
            className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#fafafa]"
        >
            {/* Background gradient */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-50/60 via-white to-coral-50/40" />
                <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[60%] bg-gradient-to-bl from-[#FF6B6B]/10 to-transparent rounded-full blur-3xl" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[50%] bg-gradient-to-tr from-[#4F46E5]/8 to-transparent rounded-full blur-3xl" />
            </div>

            {/* Floating shapes */}
            <div className="absolute inset-0 pointer-events-none -z-5">
                {shapes.map((s) => (
                    <motion.div
                        key={s.id}
                        className="absolute rounded-2xl border border-indigo-200/30"
                        style={{
                            width: s.width,
                            height: s.height,
                            left: s.left,
                            top: s.top,
                        }}
                        animate={
                            prefersReducedMotion
                                ? {}
                                : {
                                      rotate: [s.rotate, s.rotate + 360],
                                      y: [0, -20, 0],
                                      opacity: [0.15, 0.3, 0.15],
                                  }
                        }
                        transition={{
                            duration: s.duration,
                            repeat: Infinity,
                            delay: s.delay,
                            ease: 'linear',
                        }}
                    />
                ))}
            </div>

            <motion.div
                style={prefersReducedMotion ? {} : { opacity }}
                className="container mx-auto px-4 md:px-6 text-center relative z-10"
            >
                {/* Tagline badge */}
                <motion.div
                    {...fadeIn(0)}
                    className="inline-flex items-center gap-2 px-5 py-2 mb-8 bg-white/80 backdrop-blur-sm rounded-full border border-slate-200/60 shadow-sm"
                >
                    <span className="w-2 h-2 rounded-full bg-[#FF6B6B] animate-pulse" />
                    <span className="text-sm font-medium text-slate-700">
                        {t('badge')}
                    </span>
                </motion.div>

                {/* Main title */}
                <motion.h1
                    {...fadeIn(0.15)}
                    style={prefersReducedMotion ? {} : { y: titleY }}
                    className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold leading-[1.0] tracking-tight"
                >
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4F46E5] via-slate-900 to-[#FF6B6B]">
                        {t('title')}
                    </span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    {...fadeIn(0.3)}
                    style={prefersReducedMotion ? {} : { y: subtitleY }}
                    className="mt-8 text-lg sm:text-xl md:text-2xl text-slate-500 max-w-2xl mx-auto leading-relaxed whitespace-pre-line"
                >
                    {t('subtitle')}
                </motion.p>

                {/* CTA */}
                <motion.div {...fadeIn(0.45)} className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                        href="#projects"
                        className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-[#4F46E5] rounded-full shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/35 hover:bg-[#4338CA] transition-all"
                    >
                        {t('cta_projects')}
                    </a>
                    <a
                        href="#contact"
                        className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-slate-700 bg-white border border-slate-200 rounded-full hover:bg-slate-50 transition-all"
                    >
                        {t('cta_contact')}
                    </a>
                </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                animate={prefersReducedMotion ? {} : { y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <ChevronDown className="w-8 h-8 text-slate-400" />
            </motion.div>
        </section>
    );
}
