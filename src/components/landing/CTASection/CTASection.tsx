'use client';

import { useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, ArrowRight, Clock, Users, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function CTASection() {
    const t = useTranslations('home.cta');
    const prefersReducedMotion = useReducedMotion();

    // Simulated recent consultations (would be real data in production)
    const recentClients = [
        { initial: 'K', color: 'bg-blue-500' },
        { initial: 'S', color: 'bg-emerald-500' },
        { initial: 'M', color: 'bg-purple-500' },
    ];

    // Pre-compute particle positions to avoid Math.random() during render
    const particles = useMemo(() =>
        Array.from({ length: 20 }, (_, i) => ({
            id: i,
            duration: 3 + (i % 5) * 0.4,
            delay: (i % 10) * 0.2,
            left: `${(i * 17 + 13) % 100}%`,
            top: `${(i * 23 + 7) % 100}%`,
        })),
    []);

    return (
        <section className="py-32 bg-gradient-to-br from-slate-900 via-slate-900 to-primary relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Gradient Orbs */}
                <motion.div
                    animate={prefersReducedMotion ? {} : {
                        scale: [1, 1.2, 1],
                        opacity: [0.2, 0.3, 0.2],
                    }}
                    transition={{ duration: 8, repeat: Infinity }}
                    className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
                />
                <motion.div
                    animate={prefersReducedMotion ? {} : {
                        scale: [1.2, 1, 1.2],
                        opacity: [0.15, 0.25, 0.15],
                    }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl"
                />

                {/* Particle Effect */}
                <div className="absolute inset-0 opacity-30">
                    {particles.map((particle) => (
                        <motion.div
                            key={particle.id}
                            animate={prefersReducedMotion ? {} : {
                                y: [0, -20, 0],
                                opacity: [0.3, 0.6, 0.3],
                            }}
                            transition={{
                                duration: particle.duration,
                                repeat: Infinity,
                                delay: particle.delay,
                            }}
                            className="absolute w-1 h-1 bg-white rounded-full"
                            style={{
                                left: particle.left,
                                top: particle.top,
                            }}
                        />
                    ))}
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="max-w-3xl mx-auto text-center">
                    {/* Urgency Badge */}
                    <motion.div
                        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 border border-accent/30 rounded-full text-accent text-sm font-medium mb-8"
                    >
                        <Clock className="w-4 h-4" />
                        <span>이번 달 프로젝트 3건 가능</span>
                        <Sparkles className="w-4 h-4" />
                    </motion.div>

                    {/* Main Headline */}
                    <motion.h2
                        initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight leading-tight"
                    >
                        {t('title')}
                    </motion.h2>

                    {/* Description */}
                    <motion.p
                        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed"
                    >
                        {t('description')}
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col sm:flex-row justify-center gap-4 mb-12"
                    >
                        <Button
                            href="/contact"
                            variant="primary"
                            className="text-lg px-8 py-4 h-auto bg-accent hover:bg-accent/90 text-white border-0 shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40 transition-all group"
                        >
                            {t('quote')}
                            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        <Button
                            href="https://open.kakao.com" // Placeholder - update with real KakaoTalk open chat link
                            variant="outline"
                            className="text-lg px-8 py-4 h-auto bg-transparent border-slate-600 text-white hover:bg-white/10 hover:border-slate-500 hover:text-white transition-all"
                        >
                            <MessageCircle className="w-5 h-5 mr-2" />
                            {t('kakao')}
                        </Button>
                    </motion.div>

                    {/* Social Proof - Recent Consultations */}
                    <motion.div
                        initial={prefersReducedMotion ? {} : { opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-3"
                    >
                        <div className="flex -space-x-2">
                            {recentClients.map((client, index) => (
                                <div
                                    key={index}
                                    className={`w-10 h-10 rounded-full ${client.color} flex items-center justify-center text-white font-semibold text-sm border-2 border-slate-900`}
                                >
                                    {client.initial}
                                </div>
                            ))}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-400">
                            <Users className="w-4 h-4" />
                            <span>최근 3일간 5명이 상담을 신청했습니다</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
