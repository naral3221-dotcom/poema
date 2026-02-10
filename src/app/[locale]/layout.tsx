import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { isValidLocale } from '@/i18n.config';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { JsonLd } from '@/components/seo/JsonLd';
import { inter } from '@/lib/fonts';
import "../globals.css";

const BASE_URL = 'https://poema.kr';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'metadata' });

    return {
        title: {
            template: '%s | POEMA',
            default: t('title'),
        },
        description: t('description'),
        keywords: t('keywords'),
        metadataBase: new URL(BASE_URL),
        alternates: {
            canonical: `/${locale}`,
            languages: {
                'ko': '/ko',
                'en': '/en',
            },
        },
        openGraph: {
            title: t('title'),
            description: t('description'),
            url: `${BASE_URL}/${locale}`,
            siteName: 'POEMA',
            locale: locale === 'ko' ? 'ko_KR' : 'en_US',
            type: 'website',
            images: [
                {
                    url: '/og-image.png',
                    width: 1200,
                    height: 630,
                    alt: 'POEMA - Web Development Agency',
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: t('title'),
            description: t('description'),
            images: ['/og-image.png'],
        },
        robots: {
            index: true,
            follow: true,
        },
    };
}

export default async function LocaleLayout({
    children,
    params
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;

    if (!isValidLocale(locale)) {
        notFound();
    }

    const messages = await getMessages();

    return (
        <html lang={locale} className={inter.variable}>
            <body className="flex min-h-screen flex-col font-sans">
                <NextIntlClientProvider messages={messages}>
                    <JsonLd />
                    <Header />
                    <main className="flex-1 flex flex-col w-full relative">
                        {children}
                    </main>
                    <Footer />
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
