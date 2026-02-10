'use client';

import { motion } from 'framer-motion';

interface ServiceHeroProps {
    title: string;
    description: string;
}

export function ServiceHero({ title, description }: ServiceHeroProps) {
    return (
        <section className="relative py-24 md:py-32 bg-slate-900 text-white overflow-hidden">
            {/* Background Decorative */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20">
                <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[80%] bg-blue-600 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[70%] bg-purple-600 rounded-full blur-[120px]" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-6xl font-bold mb-6 leading-tight whitespace-pre-line"
                >
                    {title}
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed"
                >
                    {description}
                </motion.p>
            </div>
        </section>
    );
}
