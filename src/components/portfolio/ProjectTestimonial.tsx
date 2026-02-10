'use client';

import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProjectTestimonialProps {
    quote: string;
    authorName: string;
    authorRole: string;
    company?: string;
    rating?: number;
    className?: string;
}

export function ProjectTestimonial({
    quote,
    authorName,
    authorRole,
    company,
    rating = 5,
    className,
}: ProjectTestimonialProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={cn(
                'relative bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm',
                className
            )}
        >
            {/* Quote icon */}
            <div className="absolute -top-3 left-6">
                <div className="bg-slate-900 rounded-full p-2">
                    <Quote className="w-4 h-4 text-white" />
                </div>
            </div>

            {/* Star rating */}
            {rating > 0 && (
                <div className="flex items-center gap-0.5 mb-4 pt-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                            key={i}
                            className={cn(
                                'w-4 h-4',
                                i < rating
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'fill-slate-100 text-slate-200'
                            )}
                        />
                    ))}
                </div>
            )}

            {/* Quote text */}
            <blockquote className="text-slate-700 text-sm md:text-base leading-relaxed mb-6">
                &ldquo;{quote}&rdquo;
            </blockquote>

            {/* Author info */}
            <div className="flex items-center gap-3">
                {/* Avatar placeholder */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-semibold text-slate-600">
                        {authorName.charAt(0)}
                    </span>
                </div>
                <div>
                    <div className="text-sm font-semibold text-slate-900">
                        {authorName}
                    </div>
                    <div className="text-xs text-slate-500">
                        {authorRole}
                        {company && (
                            <span className="text-slate-400"> @ {company}</span>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
