'use client';

import { useTranslations } from 'next-intl';
import { useRouter, usePathname } from '@/navigation';
import { useSearchParams } from 'next/navigation';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export function BlogCategoryFilter() {
    const t = useTranslations('blog');
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const currentCategory = searchParams.get('category') || 'all';

    const categories = [
        { id: 'all', label: t('categories.all') },
        { id: 'web-dev', label: t('categories.web-dev') },
        { id: 'marketing', label: t('categories.marketing') },
        { id: 'ecommerce', label: t('categories.ecommerce') },
        { id: 'tips', label: t('categories.tips') },
    ];

    const handleFilter = (category: string) => {
        if (category === 'all') {
            router.push(pathname);
        } else {
            router.push(`${pathname}?category=${category}`);
        }
    };

    return (
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => (
                <button
                    key={cat.id}
                    onClick={() => handleFilter(cat.id)}
                    className={cn(
                        "relative px-4 py-2 rounded-full text-sm font-medium transition-colors z-10",
                        currentCategory === cat.id
                            ? "text-white"
                            : "text-slate-600 hover:bg-slate-100"
                    )}
                >
                    {currentCategory === cat.id && (
                        <motion.div
                            layoutId="activeBlogFilter"
                            className="absolute inset-0 bg-slate-900 rounded-full -z-10"
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                    )}
                    {cat.label}
                </button>
            ))}
        </div>
    );
}
