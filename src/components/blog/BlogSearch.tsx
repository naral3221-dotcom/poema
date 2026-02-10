'use client';

import { useTranslations } from 'next-intl';
import { useRouter, usePathname } from '@/navigation';
import { useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useCallback } from 'react';

export function BlogSearch() {
    const t = useTranslations('blog');
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [query, setQuery] = useState(searchParams.get('q') || '');

    const handleSearch = useCallback((value: string) => {
        setQuery(value);
        const params = new URLSearchParams(searchParams.toString());
        if (value) {
            params.set('q', value);
        } else {
            params.delete('q');
        }
        const paramString = params.toString();
        router.push(paramString ? `${pathname}?${paramString}` : pathname);
    }, [router, pathname, searchParams]);

    return (
        <div className="relative max-w-md mx-auto mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
                type="text"
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder={t('search_placeholder')}
                className={cn(
                    "w-full pl-11 pr-4 py-3 rounded-full",
                    "bg-white border border-slate-200",
                    "text-sm text-slate-900 placeholder:text-slate-400",
                    "focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-300",
                    "transition-all duration-200"
                )}
            />
        </div>
    );
}
