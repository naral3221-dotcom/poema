'use client';

import { useLocale } from 'next-intl';
import { CaseStudy } from '@/data/case-studies';
import { Clock, Building2, Code2 } from 'lucide-react';

export function ProjectInfo({ study }: { study: CaseStudy }) {
    const locale = useLocale();
    const lang = locale as 'ko' | 'en';

    return (
        <div className="bg-slate-50 border-y border-slate-200">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200">
                    <div className="py-6 md:px-6 flex items-start gap-4 justify-center md:justify-start">
                        <Building2 className="w-5 h-5 text-slate-400 mt-1" />
                        <div>
                            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-1">Client / Industry</h3>
                            <p className="text-slate-600">{study.clientIndustry[lang]}</p>
                        </div>
                    </div>

                    <div className="py-6 md:px-6 flex items-start gap-4 justify-center md:justify-start">
                        <Clock className="w-5 h-5 text-slate-400 mt-1" />
                        <div>
                            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-1">Duration</h3>
                            <p className="text-slate-600">{study.duration[lang]}</p>
                        </div>
                    </div>

                    <div className="py-6 md:px-6 flex items-start gap-4 justify-center md:justify-start">
                        <Code2 className="w-5 h-5 text-slate-400 mt-1" />
                        <div>
                            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-1">Tech Stack</h3>
                            <div className="flex flex-wrap gap-2">
                                {study.techStack.map(tech => (
                                    <span key={tech} className="text-slate-600">{tech}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
