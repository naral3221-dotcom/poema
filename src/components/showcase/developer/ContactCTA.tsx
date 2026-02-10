'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion, type Transition } from 'framer-motion';
import { Mail, Github, Linkedin, ArrowRight } from 'lucide-react';

const contactLinks = [
    { key: 'email', icon: Mail, href: 'mailto:hello@example.com' },
    { key: 'github', icon: Github, href: 'https://github.com' },
    { key: 'linkedin', icon: Linkedin, href: 'https://linkedin.com' },
];

export function ContactCTA() {
    const t = useTranslations('showcase.developer.contact');
    const prefersReducedMotion = useReducedMotion();

    return (
        <section id="contact" className="py-24 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00ff88]/[0.02] to-transparent" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
                <motion.div
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 } as Transition}
                    className="max-w-2xl mx-auto text-center"
                >
                    {/* Terminal prompt */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#161b22] border border-[#30363d] rounded-lg font-mono text-sm mb-8">
                        <span className="text-[#00ff88]">~$</span>
                        <span className="text-[#e6edf3]">./contact --send-message</span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#e6edf3] font-mono">
                        {t('title')}
                    </h2>

                    <p className="mt-6 text-[#8b949e] text-lg leading-relaxed font-mono">
                        {t('subtitle')}
                    </p>

                    {/* Contact links */}
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                        {contactLinks.map((link) => {
                            const Icon = link.icon;
                            return (
                                <motion.a
                                    key={link.key}
                                    href={link.href}
                                    target={link.key !== 'email' ? '_blank' : undefined}
                                    rel={link.key !== 'email' ? 'noopener noreferrer' : undefined}
                                    whileHover={prefersReducedMotion ? {} : { y: -3 }}
                                    className="flex items-center gap-2 px-5 py-3 bg-[#161b22] border border-[#30363d] rounded-xl text-[#e6edf3] hover:border-[#00ff88]/50 hover:text-[#00ff88] transition-colors font-mono text-sm"
                                >
                                    <Icon className="w-5 h-5" />
                                    {t(link.key)}
                                </motion.a>
                            );
                        })}
                    </div>

                    {/* Primary CTA */}
                    <motion.div
                        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 } as Transition}
                        className="mt-10"
                    >
                        <a
                            href="mailto:hello@example.com"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-[#00ff88] text-[#0d1117] font-bold rounded-lg hover:bg-[#00dd77] transition-colors text-lg"
                        >
                            {t('cta')}
                            <ArrowRight className="w-5 h-5" />
                        </a>
                    </motion.div>

                    {/* Bottom accent */}
                    <div className="mt-16 flex justify-center">
                        <div className="h-px w-32 bg-gradient-to-r from-transparent via-[#00ff88]/50 to-transparent" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
