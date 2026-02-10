'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/navigation';
import { motion } from 'framer-motion';
import { ArrowUpRight, Globe, ShoppingBag, TrendingUp, Clock } from 'lucide-react';
import { CaseStudy } from '@/data/case-studies';
import { toLocale } from '@/i18n.config';
import { cn } from '@/lib/utils';

interface CaseStudyCardProps {
    study: CaseStudy;
    index?: number;
}

const categoryConfig = {
    web: {
        icon: Globe,
        gradient: 'from-cyan-500/20 to-blue-500/20',
        textColor: 'text-cyan-400',
        borderColor: 'border-cyan-500/30',
        glowColor: 'hover:shadow-cyan-500/20',
    },
    ecommerce: {
        icon: ShoppingBag,
        gradient: 'from-emerald-500/20 to-teal-500/20',
        textColor: 'text-emerald-400',
        borderColor: 'border-emerald-500/30',
        glowColor: 'hover:shadow-emerald-500/20',
    },
    marketing: {
        icon: TrendingUp,
        gradient: 'from-purple-500/20 to-pink-500/20',
        textColor: 'text-purple-400',
        borderColor: 'border-purple-500/30',
        glowColor: 'hover:shadow-purple-500/20',
    },
};

function ThumbnailImage({ src, alt, fallback }: { src: string; alt: string; fallback: React.ReactNode }) {
    const [hasError, setHasError] = useState(false);

    if (hasError || !src) {
        return <>{fallback}</>;
    }

    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={src}
            alt={alt}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            onError={() => setHasError(true)}
        />
    );
}

export function CaseStudyCard({ study, index = 0 }: CaseStudyCardProps) {
    const locale = useLocale();
    const lang = toLocale(locale);
    const config = categoryConfig[study.category] || categoryConfig.web;
    const Icon = config.icon;

    const displayResults = study.results.slice(0, 2);

    return (
        <Link href={`/portfolio/${study.slug}`} className="block group">
            <motion.article
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={cn(
                    "relative bg-slate-900/80 backdrop-blur-xl rounded-2xl overflow-hidden",
                    "border border-slate-700/50 transition-all duration-500",
                    "hover:border-slate-600/80 hover:shadow-2xl",
                    config.glowColor
                )}
            >
                {/* Gradient overlay */}
                <div className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                    config.gradient
                )} />

                {/* Image Container */}
                <div className={cn(
                    "relative aspect-[4/3] bg-gradient-to-br overflow-hidden",
                    config.gradient
                )}>
                    {/* Thumbnail image with fallback to icon */}
                    <ThumbnailImage
                        src={study.thumbnail}
                        alt={study.title[lang]}
                        fallback={
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center p-6">
                                    <Icon className={cn("w-16 h-16 mx-auto mb-3", config.textColor, "opacity-50")} />
                                    <span className="text-slate-300 font-medium text-sm">{study.title[lang]}</span>
                                </div>
                            </div>
                        }
                    />

                    {/* Animated gradient border */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-20" />
                    </div>

                    {/* View Button */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileHover={{ scale: 1.1 }}
                        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                    >
                        <div className="bg-white/10 backdrop-blur-md rounded-full p-4 border border-white/20">
                            <ArrowUpRight className="w-6 h-6 text-white" />
                        </div>
                    </motion.div>

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                        <span className={cn(
                            "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold",
                            "bg-slate-900/80 backdrop-blur-sm border",
                            config.textColor,
                            config.borderColor
                        )}>
                            <Icon className="w-3.5 h-3.5" />
                            {study.category.toUpperCase()}
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="relative p-6">
                    {/* Tags */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                        {study.tags[lang].slice(0, 3).map((tag) => (
                            <span
                                key={tag}
                                className="text-xs text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-full border border-slate-700/50"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:via-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300 line-clamp-1">
                        {study.title[lang]}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                        {study.overview[lang]}
                    </p>

                    {/* Results Grid */}
                    <div className="pt-4 border-t border-slate-700/50">
                        <div className="grid grid-cols-2 gap-4">
                            {displayResults.map((result, idx) => (
                                <div key={idx} className="text-center">
                                    <div className={cn(
                                        "text-lg font-bold",
                                        idx === 0
                                            ? "bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"
                                            : "text-slate-300"
                                    )}>
                                        {result.improvement}
                                    </div>
                                    <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                                        {result.metric[lang]}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Duration Badge */}
                    {study.duration?.[lang] && (
                        <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{study.duration[lang]}</span>
                        </div>
                    )}
                </div>
            </motion.article>
        </Link>
    );
}
