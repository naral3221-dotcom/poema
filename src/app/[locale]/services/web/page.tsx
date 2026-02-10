import { useTranslations } from 'next-intl';
import { ServiceHero } from '@/components/services/ServiceHero';
import { TargetAudience } from '@/components/services/TargetAudience';
import { IncludesList } from '@/components/services/IncludesList';
import { ServiceProcess } from '@/components/services/ServiceProcess';
import { ServiceFAQ } from '@/components/services/ServiceFAQ';
import { RelatedPortfolio } from '@/components/services/RelatedPortfolio';
import { ServiceCTA } from '@/components/services/ServiceCTA';

export default function WebServicePage() {
    const t = useTranslations('service_details.web');

    // Transform data for components
    const targets = [0, 1, 2].map(i => t(`targets.${i}`));

    const includes = [0, 1, 2, 3].map(i => ({
        title: t(`includes.${i}.title`),
        desc: t(`includes.${i}.desc`)
    }));

    const process = [0, 1, 2, 3].map(i => ({
        step: t(`process.${i}.step`),
        title: t(`process.${i}.title`),
        desc: t(`process.${i}.desc`)
    }));

    const faq = [0, 1, 2].map(i => ({
        q: t(`faq.${i}.q`),
        a: t(`faq.${i}.a`)
    }));

    return (
        <div className="flex flex-col min-h-screen">
            <ServiceHero title={t('hero_title')} description={t('hero_desc')} />
            <TargetAudience targets={targets} />
            <IncludesList items={includes} />
            <ServiceProcess steps={process} />
            <RelatedPortfolio />
            <ServiceFAQ items={faq} />
            <ServiceCTA type="web" />
        </div>
    );
}
