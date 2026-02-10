import { getTranslations } from 'next-intl/server';
import { DevHero } from '@/components/showcase/developer/DevHero';
import { SkillsSection } from '@/components/showcase/developer/SkillsSection';
import { ProjectCards } from '@/components/showcase/developer/ProjectCards';
import { ExperienceTimeline } from '@/components/showcase/developer/ExperienceTimeline';
import { ContributionGrid } from '@/components/showcase/developer/ContributionGrid';
import { ContactCTA } from '@/components/showcase/developer/ContactCTA';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'showcase.developer' });

    return {
        title: t('meta_title'),
    };
}

export default function DeveloperShowcasePage() {
    return (
        <div className="bg-[#0d1117] min-h-screen">
            <DevHero />
            <SkillsSection />
            <ProjectCards />
            <ExperienceTimeline />
            <ContributionGrid />
            <ContactCTA />
        </div>
    );
}
