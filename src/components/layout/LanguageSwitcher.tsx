'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/navigation';
import { Button } from '@/components/ui/Button';

export function LanguageSwitcher() {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();

    const toggleLocale = () => {
        const nextLocale = locale === 'ko' ? 'en' : 'ko';
        router.replace(pathname, { locale: nextLocale });
    };

    return (
        <Button
            variant="ghost"
            onClick={toggleLocale}
            className="px-3 py-1 h-8 text-xs font-semibold"
        >
            {locale === 'ko' ? 'EN' : 'KO'}
        </Button>
    );
}
