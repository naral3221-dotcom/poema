import { getTranslations } from 'next-intl/server';
import { FilterTabs } from '@/components/portfolio/FilterTabs';
import { CaseStudyCard } from '@/components/portfolio/CaseStudyCard';
import { PortfolioHero } from '@/components/portfolio/PortfolioHero';
import { PortfolioGrid } from '@/components/portfolio/PortfolioGrid';
import { caseStudies } from '@/data/case-studies';

export const metadata = {
    title: 'Portfolio - POEMA',
    description: 'Our successful projects and case studies.',
};

export default async function PortfolioPage({
    searchParams,
}: {
    searchParams: Promise<{ category?: string }>;
}) {
    const t = await getTranslations('home.portfolio');
    const { category } = await searchParams;
    const filter = category || 'all';

    const filteredStudies = filter === 'all'
        ? caseStudies
        : caseStudies.filter(study => study.category === filter);

    const categoryCount = new Set(caseStudies.map(s => s.category)).size;

    return (
        <div className="min-h-screen bg-slate-950">
            {/* Ambient background gradients */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent blur-3xl" />
                <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-purple-500/10 via-transparent to-transparent blur-3xl" />
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl" />
            </div>

            {/* Hero Section - Full width, no container padding */}
            <div className="relative z-10">
                <PortfolioHero
                    title={t('title')}
                    subtitle={t('subtitle')}
                    projectCount={caseStudies.length}
                    categoryCount={categoryCount}
                />
            </div>

            {/* Content Section */}
            <div className="relative z-10 pb-24">
                <div className="container mx-auto px-4 md:px-6">
                    <FilterTabs />

                    <PortfolioGrid>
                        {filteredStudies.map((study, index) => (
                            <CaseStudyCard key={study.id} study={study} index={index} />
                        ))}
                    </PortfolioGrid>

                    {filteredStudies.length === 0 && (
                        <div className="text-center py-20 text-slate-500">
                            No projects found in this category.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
