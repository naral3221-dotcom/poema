'use client';

import { useTranslations } from 'next-intl';
import { MessageCircle } from 'lucide-react';

export function KakaoButton() {
    const t = useTranslations('contact.form');

    return (
        <a
            href="https://open.kakao.com/o/sExampleLink" // Placeholder
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 bg-[#FEE500] text-[#191919] font-bold rounded-xl hover:bg-[#FDD835] transition-colors"
        >
            <MessageCircle className="w-5 h-5 fill-current" />
            {t('kakao_button')}
        </a>
    );
}
