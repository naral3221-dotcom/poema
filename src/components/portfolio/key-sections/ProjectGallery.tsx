'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ImageIcon, Monitor, Smartphone, Layout } from 'lucide-react';
import { CaseStudy } from '@/data/case-studies';
import { cn } from '@/lib/utils';

interface ProjectGalleryProps {
    study: CaseStudy;
}

const imageLabels = [
    { icon: Monitor, label: 'Desktop Overview' },
    { icon: Smartphone, label: 'Mobile View' },
    { icon: Layout, label: 'Detail View' },
];

function GalleryPlaceholder({ icon: Icon, label, className }: { icon: typeof Monitor; label: string; className?: string }) {
    return (
        <div className={cn(
            'bg-gradient-to-br from-slate-100 to-slate-50 rounded-xl flex flex-col items-center justify-center gap-3 border border-slate-200/60',
            className
        )}>
            <div className="w-14 h-14 rounded-full bg-slate-200/80 flex items-center justify-center">
                <Icon className="w-6 h-6 text-slate-400" />
            </div>
            <span className="text-sm text-slate-400 font-medium">{label}</span>
        </div>
    );
}

function GalleryImage({ src, alt, className, placeholderIcon, placeholderLabel }: {
    src: string;
    alt: string;
    className?: string;
    placeholderIcon: typeof Monitor;
    placeholderLabel: string;
}) {
    const [hasError, setHasError] = useState(false);

    if (hasError || !src) {
        return <GalleryPlaceholder icon={placeholderIcon} label={placeholderLabel} className={className} />;
    }

    return (
        <div className={cn('relative rounded-xl overflow-hidden bg-slate-100 border border-slate-200/60', className)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={src}
                alt={alt}
                className="absolute inset-0 w-full h-full object-cover"
                onError={() => setHasError(true)}
            />
        </div>
    );
}

export function ProjectGallery({ study }: ProjectGalleryProps) {
    const images = study.images;
    const hasImages = images.length > 0;

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center">
                            <ImageIcon className="w-5 h-5 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900">Project Gallery</h2>
                    </div>

                    <div className="grid gap-6">
                        {/* Hero image - full width, 16:9 */}
                        <GalleryImage
                            src={hasImages ? images[0] : ''}
                            alt={`${study.title.en} - Desktop Overview`}
                            className="aspect-video"
                            placeholderIcon={imageLabels[0].icon}
                            placeholderLabel={imageLabels[0].label}
                        />

                        {/* Two-column grid for additional screenshots */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <GalleryImage
                                src={hasImages && images[1] ? images[1] : ''}
                                alt={`${study.title.en} - Mobile View`}
                                className="aspect-square"
                                placeholderIcon={imageLabels[1].icon}
                                placeholderLabel={imageLabels[1].label}
                            />
                            <GalleryImage
                                src={hasImages && images[2] ? images[2] : ''}
                                alt={`${study.title.en} - Detail View`}
                                className="aspect-square"
                                placeholderIcon={imageLabels[2].icon}
                                placeholderLabel={imageLabels[2].label}
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
