'use client';

import { useLocale } from 'next-intl';
import { useTranslations } from 'next-intl';
import { Link } from '@/navigation';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, ArrowLeft, Code, TrendingUp, ShoppingBag, Lightbulb } from 'lucide-react';
import { BlogPost, BlogCategory } from '@/data/blog';
import { toLocale } from '@/i18n.config';
import { cn } from '@/lib/utils';

interface BlogPostContentProps {
    post: BlogPost;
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

export function BlogPostContent({ post }: BlogPostContentProps) {
    const locale = useLocale();
    const lang = toLocale(locale);
    const t = useTranslations('blog');
    const config = categoryConfig[post.category];
    const Icon = config.icon;

    const contentHtml = post.content[lang]
        .split('\n')
        .map((line) => {
            if (line.startsWith('### ')) return `<h3>${line.slice(4)}</h3>`;
            if (line.startsWith('## ')) return `<h2>${line.slice(3)}</h2>`;
            if (line.startsWith('- ')) return `<li>${line.slice(2)}</li>`;
            if (line.trim() === '') return '';
            return `<p>${line}</p>`;
        })
        .join('\n');

    return (
        <article className="max-w-3xl mx-auto">
            {/* Back link */}
            <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-8"
            >
                <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    {t('back_to_list')}
                </Link>
            </motion.div>

            {/* Header */}
            <motion.header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mb-10"
            >
                {/* Category Badge */}
                <span className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold mb-4",
                    config.bgColor,
                    config.textColor
                )}>
                    <Icon className="w-3.5 h-3.5" />
                    {t(`categories.${post.category}`)}
                </span>

                {/* Title */}
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                    {post.title[lang]}
                </h1>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 pb-6 border-b border-slate-200">
                    <div className="flex items-center gap-1.5">
                        <User className="w-4 h-4" />
                        <span>{post.author.name}</span>
                        <span className="text-slate-300">|</span>
                        <span className="text-slate-400">{post.author.role[lang]}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        <span>{post.publishedAt}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        <span>{post.readingTime}{t('reading_time')}</span>
                    </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap items-center gap-2 mt-4">
                    {post.tags[lang].map((tag) => (
                        <span key={tag} className="text-xs text-slate-500 bg-slate-50 px-2.5 py-1 rounded-full">
                            #{tag}
                        </span>
                    ))}
                </div>
            </motion.header>

            {/* Content */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className={cn(
                    "prose prose-slate max-w-none",
                    "prose-headings:font-bold prose-headings:text-slate-900",
                    "prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4",
                    "prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3",
                    "prose-p:text-slate-600 prose-p:leading-relaxed prose-p:mb-4",
                    "prose-li:text-slate-600 prose-li:leading-relaxed",
                    "prose-code:text-sm prose-code:bg-slate-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-slate-800",
                    "prose-strong:text-slate-900"
                )}
                dangerouslySetInnerHTML={{ __html: contentHtml }}
            />
        </article>
    );
}
