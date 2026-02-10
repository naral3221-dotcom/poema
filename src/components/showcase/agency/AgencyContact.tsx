'use client';

import { useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Mail, Phone } from 'lucide-react';

export function AgencyContact() {
    const t = useTranslations('showcase.agency.contact');
    const prefersReducedMotion = useReducedMotion();

    const particles = useMemo(
        () =>
            Array.from({ length: 15 }, (_, i) => ({
                id: i,
                left: `${(i * 19 + 7) % 100}%`,
                top: `${(i * 29 + 11) % 100}%`,
                duration: 4 + (i % 4) * 1.5,
                delay: (i % 8) * 0.3,
            })),
        [],
    );

    return (
        <section
            id="contact"
            className="relative py-32 md:py-44 bg-gradient-to-br from-[#4F46E5] via-[#4338CA] to-[#3730A3] overflow-hidden"
        >
            {/* Background particles */}
            <div className="absolute inset-0 pointer-events-none">
                {particles.map((p) => (
                    <motion.div
                        key={p.id}
                        animate={
                            prefersReducedMotion
                                ? {}
                                : {
                                      y: [0, -30, 0],
                                      opacity: [0.2, 0.5, 0.2],
                                  }
                        }
                        transition={{
                            duration: p.duration,
                            repeat: Infinity,
                            delay: p.delay,
                        }}
                        className="absolute w-1.5 h-1.5 bg-white/20 rounded-full"
                        style={{ left: p.left, top: p.top }}
                    />
                ))}

                {/* Gradient orbs */}
                <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#FF6B6B]/15 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                <motion.p
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-sm font-semibold text-white/60 tracking-widest uppercase mb-4"
                >
                    {t('label')}
                </motion.p>

                <motion.h2
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white tracking-tight leading-[1.05]"
                >
                    {t('title')}
                </motion.h2>

                <motion.p
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="mt-6 text-lg md:text-xl text-white/70 max-w-xl mx-auto"
                >
                    {t('description')}
                </motion.p>

                {/* CTA Button */}
                <motion.div
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="mt-12"
                >
                    <a
                        href="/contact"
                        className="inline-flex items-center gap-3 px-10 py-5 text-lg font-bold text-[#4F46E5] bg-white rounded-full shadow-2xl shadow-black/20 hover:shadow-3xl hover:scale-105 transition-all duration-300"
                    >
                        {t('cta')}
                        <ArrowRight className="w-5 h-5" />
                    </a>
                </motion.div>

                {/* Contact info */}
                <motion.div
                    initial={prefersReducedMotion ? {} : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 text-white/60"
                >
                    <a
                        href="mailto:hello@poema.kr"
                        className="flex items-center gap-2 hover:text-white transition-colors"
                    >
                        <Mail className="w-4 h-4" />
                        <span className="text-sm">hello@poema.kr</span>
                    </a>
                    <a
                        href="tel:+82-2-1234-5678"
                        className="flex items-center gap-2 hover:text-white transition-colors"
                    >
                        <Phone className="w-4 h-4" />
                        <span className="text-sm">02-1234-5678</span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
