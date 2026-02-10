import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import { HeroSection } from '@/components/landing/HeroSection/HeroSection';
import { ServiceHighlight } from '@/components/landing/ServiceHighlight/ServiceHighlight';

// Loading skeleton for below-the-fold sections
function SectionSkeleton({ height = 'py-24' }: { height?: string }) {
    return (
        <div className={`${height} bg-slate-50 animate-pulse`}>
            <div className="container mx-auto px-4">
                <div className="h-8 w-48 bg-slate-200 rounded mx-auto mb-4" />
                <div className="h-4 w-64 bg-slate-200 rounded mx-auto" />
            </div>
        </div>
    );
}

// Dynamic imports for below-the-fold components
const PortfolioPreview = dynamic(
    () => import('@/components/landing/PortfolioPreview/PortfolioPreview').then(mod => mod.PortfolioPreview),
    { loading: () => <SectionSkeleton /> }
);

const ProcessSteps = dynamic(
    () => import('@/components/landing/ProcessSteps/ProcessSteps').then(mod => mod.ProcessSteps),
    { loading: () => <SectionSkeleton /> }
);

const StatsCounter = dynamic(
    () => import('@/components/landing/StatsCounter/StatsCounter').then(mod => mod.StatsCounter),
    { loading: () => <SectionSkeleton height="py-24 bg-primary" /> }
);

const CTASection = dynamic(
    () => import('@/components/landing/CTASection/CTASection').then(mod => mod.CTASection),
    { loading: () => <SectionSkeleton height="py-32 bg-slate-900" /> }
);

export default function HomePage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Above the fold - immediate load */}
            <HeroSection />
            <ServiceHighlight />

            {/* Below the fold - lazy loaded */}
            <Suspense fallback={<SectionSkeleton />}>
                <PortfolioPreview />
            </Suspense>
            <Suspense fallback={<SectionSkeleton />}>
                <ProcessSteps />
            </Suspense>
            <Suspense fallback={<SectionSkeleton height="py-24 bg-primary" />}>
                <StatsCounter />
            </Suspense>
            <Suspense fallback={<SectionSkeleton height="py-32 bg-slate-900" />}>
                <CTASection />
            </Suspense>
        </div>
    );
}
