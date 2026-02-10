'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Link } from '@/navigation';
import { ArrowRight, Globe, ShoppingBag, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

export interface ServiceCardProps {
    id: 'web' | 'ecommerce' | 'marketing';
    title: string;
    description: string;
}

const serviceConfig = {
    web: {
        icon: Globe,
        gradient: 'from-blue-500 to-cyan-500',
        bgHover: 'group-hover:bg-blue-50',
        iconColor: 'group-hover:text-blue-600',
        accentColor: 'text-blue-600',
    },
    ecommerce: {
        icon: ShoppingBag,
        gradient: 'from-emerald-500 to-green-500',
        bgHover: 'group-hover:bg-emerald-50',
        iconColor: 'group-hover:text-emerald-600',
        accentColor: 'text-emerald-600',
    },
    marketing: {
        icon: TrendingUp,
        gradient: 'from-purple-500 to-violet-500',
        bgHover: 'group-hover:bg-purple-50',
        iconColor: 'group-hover:text-purple-600',
        accentColor: 'text-purple-600',
    },
};

export function ServiceCard({ id, title, description }: ServiceCardProps) {
    const t = useTranslations('home.services');
    const cardRef = useRef<HTMLDivElement>(null);
    const config = serviceConfig[id];
    const Icon = config.icon;

    // 3D tilt effect
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
    const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            whileHover={{ y: -8 }}
            className="group relative bg-white rounded-2xl p-8 border border-slate-100 shadow-sm transition-shadow duration-300 hover:shadow-xl cursor-pointer"
        >
            {/* Gradient Border on Hover */}
            <div className={cn(
                "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10",
                "bg-gradient-to-br",
                config.gradient
            )} style={{ padding: '2px', transform: 'translateZ(-1px)' }}>
                <div className="h-full w-full bg-white rounded-2xl" />
            </div>

            {/* Icon Container */}
            <motion.div
                className={cn(
                    "h-14 w-14 rounded-xl bg-slate-50 flex items-center justify-center mb-6 transition-all duration-300",
                    config.bgHover
                )}
                style={{ transform: "translateZ(50px)" }}
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
            >
                <Icon className={cn(
                    "w-7 h-7 text-slate-600 transition-colors duration-300",
                    config.iconColor
                )} />
            </motion.div>

            {/* Content */}
            <div style={{ transform: "translateZ(30px)" }}>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-slate-800">
                    {title}
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                    {description}
                </p>

                <Link
                    href={`/services/${id}`}
                    className={cn(
                        "inline-flex items-center text-sm font-semibold transition-all duration-300",
                        "text-slate-500 group-hover:" + config.accentColor.replace('text-', '')
                    )}
                >
                    <span>{t('web.title') === title ? '자세히 보기' : '자세히 보기'}</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
            </div>

            {/* Decorative Corner Accent */}
            <div className={cn(
                "absolute top-4 right-4 w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500",
                "bg-gradient-to-br",
                config.gradient
            )} />
        </motion.div>
    );
}
