'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/navigation';
import { Mail, Phone, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';

export function Footer() {
    const t = useTranslations('common.footer');
    const tNav = useTranslations('common.nav');

    const services = [
        { href: '/services/web', label: '웹사이트 제작' },
        { href: '/services/ecommerce', label: '이커머스 구축' },
        { href: '/services/marketing', label: '퍼포먼스 마케팅' },
    ];

    const company = [
        { href: '/portfolio', label: tNav('portfolio') },
        { href: '/contact', label: tNav('contact') },
    ];

    const social = [
        { href: 'https://instagram.com/poema_kr', label: 'Instagram', icon: '📷' },
        { href: 'https://behance.net/poema', label: 'Behance', icon: '🎨' },
    ];

    return (
        <footer className="w-full bg-slate-900 text-slate-300">
            {/* Main Footer */}
            <div className="container mx-auto px-4 md:px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="text-2xl font-bold text-white tracking-tight">
                            POEMA
                        </Link>
                        <p className="mt-4 text-sm text-slate-400 leading-relaxed">
                            비즈니스를 완성하는 개발 파트너.<br />
                            웹사이트, 쇼핑몰, 마케팅까지<br />
                            원스톱 솔루션을 제공합니다.
                        </p>

                        {/* Social Links */}
                        <div className="mt-6 flex gap-3">
                            {social.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors"
                                    aria-label={item.label}
                                >
                                    <span className="text-lg">{item.icon}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Services Column */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">서비스</h3>
                        <ul className="space-y-3">
                            {services.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-sm text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1 group"
                                    >
                                        {item.label}
                                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">회사</h3>
                        <ul className="space-y-3">
                            {company.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-sm text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1 group"
                                    >
                                        {item.label}
                                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">연락처</h3>
                        <ul className="space-y-4">
                            <li>
                                <a
                                    href="mailto:contact@poema.kr"
                                    className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-3"
                                >
                                    <Mail className="w-4 h-4 text-accent" />
                                    contact@poema.kr
                                </a>
                            </li>
                            <li>
                                <a
                                    href="tel:+821000000000"
                                    className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-3"
                                >
                                    <Phone className="w-4 h-4 text-accent" />
                                    010-0000-0000
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://open.kakao.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-3"
                                >
                                    <MessageCircle className="w-4 h-4 text-yellow-400" />
                                    카카오톡 상담
                                </a>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-slate-400">
                                <MapPin className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                                <span>서울특별시</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-slate-800">
                <div className="container mx-auto px-4 md:px-6 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
                        <p>{t('copyright')}</p>
                        <div className="flex gap-6">
                            <Link href="/privacy" className="hover:text-slate-300 transition-colors">
                                개인정보처리방침
                            </Link>
                            <Link href="/terms" className="hover:text-slate-300 transition-colors">
                                이용약관
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
