'use client';

import { useTranslations } from 'next-intl';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export function SuccessMessage() {
    const t = useTranslations('contact.form');

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center text-center p-12 bg-green-50 rounded-2xl border border-green-100"
        >
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600">
                <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">{t('success_title')}</h3>
            <p className="text-slate-600 mb-8">{t('success_desc')}</p>

            {/* We could add a button to go back home or similar */}
        </motion.div>
    );
}
