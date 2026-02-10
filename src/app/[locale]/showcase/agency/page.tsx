import { getTranslations } from 'next-intl/server';
import { AgencyHero } from '@/components/showcase/agency/AgencyHero';
import { HorizontalGallery } from '@/components/showcase/agency/HorizontalGallery';
import { ServiceShowcase } from '@/components/showcase/agency/ServiceShowcase';
import { TeamSection } from '@/components/showcase/agency/TeamSection';
import { AwardsBanner } from '@/components/showcase/agency/AwardsBanner';
import { ClientLogos } from '@/components/showcase/agency/ClientLogos';
import { AgencyContact } from '@/components/showcase/agency/AgencyContact';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'showcase.agency.meta' });

    return {
        title: t('title'),
        description: t('description'),
    };
}

export default function AgencyShowcasePage() {
    return (
        <>
            <AgencyHero />
            <HorizontalGallery />
            <ServiceShowcase />
            <TeamSection />
            <AwardsBanner />
            <ClientLogos />
            <AgencyContact />
        </>
    );
}
