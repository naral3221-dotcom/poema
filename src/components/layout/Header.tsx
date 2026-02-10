'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { LanguageSwitcher } from './LanguageSwitcher';
import { cn } from '@/lib/utils';

export function Header() {
    const t = useTranslations('common.nav');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menu on escape key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsMenuOpen(false);
        };
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, []);

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isMenuOpen]);

    const navLinks = [
        { href: '/services', label: t('services') },
        { href: '/portfolio', label: t('portfolio') },
        { href: '/blog', label: t('blog') },
        { href: '/contact', label: t('contact') },
    ];

    return (
        <header
            className={cn(
                "sticky top-0 z-50 w-full border-b transition-all duration-300",
                isScrolled
                    ? "h-14 border-slate-200/80 bg-background/95 backdrop-blur-md shadow-sm"
                    : "h-16 border-slate-200 bg-background/80 backdrop-blur-md"
            )}
            role="banner"
        >
            <div className="container mx-auto flex h-full items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link
                    href="/"
                    className={cn(
                        "font-bold text-primary tracking-tight transition-all duration-300",
                        isScrolled ? "text-lg" : "text-xl"
                    )}
                    aria-label="POEMA - 홈으로 이동"
                >
                    POEMA
                </Link>

                {/* Desktop Navigation */}
                <nav
                    className="hidden md:flex items-center gap-6"
                    role="navigation"
                    aria-label="메인 네비게이션"
                >
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-slate-600 hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded px-2 py-1"
                        >
                            {link.label}
                        </Link>
                    ))}
                    <LanguageSwitcher />
                    <Link
                        href="/contact"
                        className="ml-2 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    >
                        {t('cta')}
                    </Link>
                </nav>

                {/* Mobile Menu Button */}
                <div className="flex items-center gap-3 md:hidden">
                    <LanguageSwitcher />
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="p-2 rounded-lg hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-menu"
                        aria-label={isMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 top-14 bg-black/20 backdrop-blur-sm md:hidden z-40"
                            onClick={() => setIsMenuOpen(false)}
                            aria-hidden="true"
                        />

                        {/* Menu Panel */}
                        <motion.nav
                            id="mobile-menu"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="fixed left-0 right-0 top-14 bg-white border-b border-slate-200 shadow-lg md:hidden z-50"
                            role="navigation"
                            aria-label="모바일 네비게이션"
                        >
                            <div className="container mx-auto px-4 py-4 space-y-1">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className="block py-3 px-4 text-base font-medium text-slate-700 hover:text-primary hover:bg-slate-50 rounded-lg transition-colors"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                                <div className="pt-4 mt-4 border-t border-slate-100">
                                    <Link
                                        href="/contact"
                                        className="block py-3 px-4 bg-primary text-white text-center font-semibold rounded-lg hover:bg-primary/90 transition-colors"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        {t('cta')}
                                    </Link>
                                </div>
                            </div>
                        </motion.nav>
                    </>
                )}
            </AnimatePresence>
        </header>
    );
}
