import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/landing/shared/SectionHeader';
import { ContactForm } from '@/components/forms/ContactForm';
import { KakaoButton } from '@/components/forms/KakaoButton';

export const metadata = {
    title: 'Contact - POEMA',
    description: 'Request a free quote for your project.',
};

export default function ContactPage() {
    const t = useTranslations('contact');

    return (
        <div className="pt-24 pb-24 bg-slate-50 min-h-screen">
            <div className="container mx-auto px-4 md:px-6 max-w-2xl">
                <SectionHeader
                    title={t('title')}
                    subtitle={t('subtitle')}
                    align="center"
                />

                <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-slate-100">
                    <ContactForm />
                </div>

                <div className="mt-12 text-center">
                    <p className="text-slate-500 mb-4 text-sm font-medium uppercase tracking-wide">Or chat with us directly</p>
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 max-w-sm mx-auto">
                        <KakaoButton />
                    </div>
                </div>
            </div>
        </div>
    );
}
