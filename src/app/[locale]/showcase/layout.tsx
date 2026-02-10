'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/navigation';
import { ArrowLeft, Layers } from 'lucide-react';
import { usePathname } from '@/navigation';
import { cn } from '@/lib/utils';

export default function ShowcaseLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const t = useTranslations('showcase.nav');
    const pathname = usePathname();

    const showcaseLinks = [
        { href: '/showcase/developer', label: t('developer') },
        { href: '/showcase/agency', label: t('creative') },
    ];

    return (
        <div className="flex flex-col min-h-screen">
            <nav className="sticky top-14 z-40 border-b border-slate-200/60 bg-white/90 backdrop-blur-md">
                <div className="container mx-auto flex items-center gap-6 px-4 sm:px-6 lg:px-8 h-12">
                    <Link
                        href="/"
                        className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-primary transition-colors shrink-0"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span className="hidden sm:inline">{t('back')}</span>
                    </Link>

                    <div className="flex items-center gap-1 text-sm text-slate-400">
                        <Layers className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Showcase</span>
                    </div>

                    <div className="flex items-center gap-1 overflow-x-auto">
                        {showcaseLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    'px-3 py-1.5 text-sm rounded-md whitespace-nowrap transition-colors',
                                    pathname === link.href
                                        ? 'bg-primary text-white font-medium'
                                        : 'text-slate-600 hover:bg-slate-100'
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </nav>

            <div className="flex-1">
                {children}
            </div>
        </div>
    );
}
