'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface TechStackBadgeProps {
    name: string;
    icon?: LucideIcon;
    className?: string;
}

export function TechStackBadge({ name, icon: Icon, className }: TechStackBadgeProps) {
    return (
        <motion.span
            whileHover={{ scale: 1.05, y: -2 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className={cn(
                'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full',
                'bg-slate-50 border border-slate-200 text-slate-700',
                'text-xs font-medium',
                'hover:bg-slate-100 hover:border-slate-300 hover:shadow-sm',
                'transition-colors duration-200 cursor-default',
                className
            )}
        >
            {Icon && <Icon className="w-3.5 h-3.5 text-slate-500" />}
            {name}
        </motion.span>
    );
}

interface TechStackListProps {
    techs: string[];
    className?: string;
}

export function TechStackList({ techs, className }: TechStackListProps) {
    return (
        <div className={cn('flex flex-wrap gap-2', className)}>
            {techs.map((tech, idx) => (
                <motion.div
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                >
                    <TechStackBadge name={tech} />
                </motion.div>
            ))}
        </div>
    );
}
