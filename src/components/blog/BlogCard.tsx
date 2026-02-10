'use client';

import { useLocale } from 'next-intl';
import { useTranslations } from 'next-intl';
import { Link } from '@/navigation';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Clock, Code, TrendingUp, ShoppingBag, Lightbulb } from 'lucide-react';
import { BlogPost, BlogCategory } from '@/data/blog';
import { toLocale } from '@/i18n.config';
import { cn } from '@/lib/utils';

interface BlogCardProps {
    post: BlogPost;
    index?: number;
}

const categoryConfig: Record<BlogCategory, {
    icon: typeof Code;
    bgColor: string;
    textColor: string;
}> = {
    'web-dev': {
        icon: Code,
        bgColor: 'bg-blue-50',
        textColor: 'text-blue-600',
    },
    marketing: {
        icon: TrendingUp,
        bgColor: 'bg-purple-50',
        textColor: 'text-purple-600',
    },
    ecommerce: {
        icon: ShoppingBag,
        bgColor: 'bg-emerald-50',
        textColor: 'text-emerald-600',
    },
    tips: {
        icon: Lightbulb,
        bgColor: 'bg-amber-50',
        textColor: 'text-amber-600',
    },
};

export function BlogCard({ post, index = 0 }: BlogCardProps) {
    const locale = useLocale();
    const lang = toLocale(locale);
    const t = useTranslations('blog');
    const config = categoryConfig[post.category];
    const Icon = config.icon;
    const categoryLabel = t(`categories.${post.category}`);

    return (
        <Link href={`/blog/${post.slug}`} className="block group">
            <motion.article
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm transition-all duration-300 group-hover:shadow-xl group-hover:border-slate-200"
            >
                {/* Thumbnail */}
                <div className="relative aspect-[16/9] bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center p-6">
                            <Icon className={cn("w-10 h-10 mx-auto mb-2", config.textColor, "opacity-30")} />
                            <span className="text-slate-400 font-medium text-sm">{post.title[lang]}</span>
                        </div>
                    </div>

                    <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110" />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileHover={{ scale: 1.1 }}
                        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                    >
                        <div className="bg-white/95 backdrop-blur-sm rounded-full p-3 shadow-lg">
                            <ArrowUpRight className="w-5 h-5 text-slate-900" />
                        </div>
                    </motion.div>

                    {/* Category Badge */}
                    <div className="absolute top-3 left-3">
                        <span className={cn(
                            "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm bg-opacity-90",
                            config.bgColor,
                            config.textColor
                        )}>
                            <Icon className="w-3.5 h-3.5" />
                            {categoryLabel}
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="p-5">
                    {/* Tags */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-3">
                        {post.tags[lang].slice(0, 3).map((tag) => (
                            <span key={tag} className="text-xs text-slate-500 bg-slate-50 px-2 py-0.5 rounded">
                                #{tag}
                            </span>
                        ))}
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title[lang]}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-sm text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                        {post.excerpt[lang]}
                    </p>

                    {/* Meta */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                        <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{post.publishedAt}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{post.readingTime}{t('reading_time')}</span>
                        </div>
                    </div>
                </div>
            </motion.article>
        </Link>
    );
}
