'use client';

import { useTranslations } from 'next-intl';
import { useRouter, usePathname } from '@/navigation';
import { useSearchParams } from 'next/navigation';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export function FilterTabs() {
    const t = useTranslations('home.services');
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const currentCategory = searchParams.get('category') || 'all';

    const categories = [
        { id: 'all', label: 'All' },
        { id: 'web', label: t('web.title') },
        { id: 'ecommerce', label: t('ecommerce.title') },
        { id: 'marketing', label: t('marketing.title') },
    ];

    const handleFilter = (category: string) => {
        if (category === 'all') {
            router.push(pathname);
        } else {
            router.push(`${pathname}?category=${category}`);
        }
    };

    return (
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {categories.map((cat) => (
                <button
                    key={cat.id}
                    onClick={() => handleFilter(cat.id)}
                    className={cn(
                        "relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 z-10",
                        "border backdrop-blur-sm",
                        currentCategory === cat.id
                            ? "text-white border-transparent"
                            : "text-slate-400 border-slate-700/50 hover:border-slate-600 hover:text-slate-200 bg-slate-800/30"
                    )}
                >
                    {currentCategory === cat.id && (
                        <motion.div
                            layoutId="activeFilter"
                            className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full -z-10"
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                    )}
                    {cat.label}
                </button>
            ))}
        </div>
    );
}
