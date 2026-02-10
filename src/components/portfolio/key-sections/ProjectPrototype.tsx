'use client';

import { CaseStudy } from '@/data/case-studies';
import { getPrototype } from '@/components/portfolio/prototypes/registry';
import { PrototypeViewer } from '@/components/portfolio/prototypes/PrototypeViewer';
import { ProjectGallery } from './ProjectGallery';

interface ProjectPrototypeProps {
    study: CaseStudy;
}

export function ProjectPrototype({ study }: ProjectPrototypeProps) {
    const entry = getPrototype(study.slug);

    if (!entry) {
        return <ProjectGallery study={study} />;
    }

    const Prototype = entry.component;

    return (
        <PrototypeViewer>
            {(deviceMode) => <Prototype deviceMode={deviceMode} />}
        </PrototypeViewer>
    );
}
