'use client';

import { useLocale } from 'next-intl';
import { CaseStudy } from '@/data/case-studies';

export function ProjectChallenge({ study }: { study: CaseStudy }) {
    const locale = useLocale();
    const lang = locale as 'ko' | 'en';

    return (
        <section className="py-20 md:py-32">
            <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                {/* Overview */}
                <div className="mb-20">
                    <h3 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">Overview</h3>
                    <p className="text-2xl md:text-3xl font-medium text-slate-900 leading-relaxed">
                        {study.overview[lang]}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 md:gap-24">
                    {/* Challenge */}
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-sm">!</span>
                            Challenge
                        </h3>
                        <p className="text-slate-600 leading-loose">
                            {study.challenge[lang]}
                        </p>
                    </div>

                    {/* Solution */}
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">✓</span>
                            Solution
                        </h3>
                        <p className="text-slate-600 leading-loose">
                            {study.solution[lang]}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
