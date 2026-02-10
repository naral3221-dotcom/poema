'use client';

import { use } from 'react';
import { notFound } from 'next/navigation';
import { caseStudies } from '@/data/case-studies';
import { ProjectHeader } from '@/components/portfolio/key-sections/ProjectHeader';
import { ProjectInfo } from '@/components/portfolio/key-sections/ProjectInfo';
import { ProjectChallenge } from '@/components/portfolio/key-sections/ProjectChallenge';
import { ProjectResults } from '@/components/portfolio/key-sections/ProjectResults';
import { ProjectPrototype } from '@/components/portfolio/key-sections/ProjectPrototype';
import { CTASection } from '@/components/landing/CTASection/CTASection';

export default function CaseStudyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const study = caseStudies.find((s) => s.slug === slug);

    if (!study) {
        notFound();
    }

    // Normally we would use generateMetadata in layout or separate file, 
    // but for now we just render the content.

    return (
        <article className="min-h-screen bg-white">
            <ProjectHeader study={study} />
            <ProjectInfo study={study} />
            <ProjectChallenge study={study} />
            <ProjectResults study={study} />
            <ProjectPrototype study={study} />

            {/* Reusing Landing Page CTA for now, can be customized later */}
            <CTASection />
        </article>
    );
}
