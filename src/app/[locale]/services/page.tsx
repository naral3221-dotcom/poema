'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { SparklesCore } from '@/components/ui/SparklesCore';
import { ServiceCard } from '@/components/landing/ServiceHighlight/ServiceCard';

export default function ServiceListPage() {
    const t = useTranslations('home.services');

    const services = [
        { id: 'web', title: t('web.title'), description: t('web.description') },
        { id: 'ecommerce', title: t('ecommerce.title'), description: t('ecommerce.description') },
        { id: 'marketing', title: t('marketing.title'), description: t('marketing.description') }
    ] as const;

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col items-center overflow-hidden">
            {/* Hero Section */}
            <section className="relative w-full pt-32 pb-0 text-center px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="md:text-7xl text-4xl lg:text-8xl font-bold text-center text-white relative z-20">
                        {t('title')}
                    </h1>
                    <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed relative z-20">
                        {t('subtitle')}
                    </p>
                </motion.div>

                {/* Sparkles with Light Beams */}
                <div className="w-full max-w-4xl mx-auto h-40 relative mt-8">
                    {/* Multiple Gradient Light Beams */}
                    <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
                    <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
                    <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm" />
                    <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />

                    {/* Dense Sparkles in Beam Area */}
                    <SparklesCore
                        id="beam-sparkles"
                        background="transparent"
                        minSize={0.4}
                        maxSize={1}
                        particleDensity={1200}
                        className="w-full h-full"
                        particleColor="#FFFFFF"
                    />

                    {/* Radial Gradient Mask for Smooth Edges */}
                    <div className="absolute inset-0 w-full h-full bg-slate-950 [mask-image:radial-gradient(350px_200px_at_top,transparent_20%,white)]" />
                </div>
            </section>

            {/* Sparkles Background Section */}
            <section className="relative w-full">
                {/* Full Width Sparkles Background */}
                <div className="absolute inset-0 w-full h-full">
                    <SparklesCore
                        id="services-sparkles"
                        background="transparent"
                        minSize={0.6}
                        maxSize={1.4}
                        particleDensity={100}
                        className="w-full h-full"
                        particleColor="#FFFFFF"
                        speed={1}
                    />
                </div>

                {/* Services Grid */}
                <div className="relative z-20 py-20">
                    <div className="container mx-auto px-4 md:px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="grid md:grid-cols-3 gap-8"
                        >
                            {services.map((service, index) => (
                                <motion.div
                                    key={service.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                >
                                    <ServiceCard {...service} />
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>

                {/* Bottom CTA */}
                <div className="relative z-20 py-24">
                    <div className="container mx-auto px-4 md:px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-center max-w-3xl mx-auto"
                        >
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                                프로젝트를 시작할 준비가 되셨나요?
                            </h2>
                            <p className="text-slate-400 mb-8 text-lg">
                                무료 상담을 통해 귀사에 맞는 최적의 솔루션을 찾아드립니다.
                            </p>
                            <motion.a
                                href="/contact"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-full hover:from-blue-500 hover:to-cyan-500 transition-all duration-300 shadow-lg shadow-blue-500/25"
                            >
                                무료 상담 신청
                                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </motion.a>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
}
