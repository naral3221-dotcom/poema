'use client';

import { ReactNode, useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { LayoutGrid, Grid3X3, List } from 'lucide-react';
import { cn } from '@/lib/utils';

type ViewMode = 'grid-2' | 'grid-3' | 'list';

interface PortfolioGridProps {
    children: ReactNode;
    className?: string;
}

const viewOptions: { mode: ViewMode; icon: typeof LayoutGrid; label: string }[] = [
    { mode: 'grid-2', icon: LayoutGrid, label: '2 Columns' },
    { mode: 'grid-3', icon: Grid3X3, label: '3 Columns' },
    { mode: 'list', icon: List, label: 'List' },
];

export function PortfolioGrid({ children, className }: PortfolioGridProps) {
    const [viewMode, setViewMode] = useState<ViewMode>('grid-2');

    const gridClass = {
        'grid-2': 'grid grid-cols-1 md:grid-cols-2 gap-8',
        'grid-3': 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
        'list': 'flex flex-col gap-6',
    };

    return (
        <div className={className}>
            {/* View Toggle */}
            <div className="flex items-center justify-end gap-1 mb-8">
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-1 border border-slate-700/50">
                    {viewOptions.map(({ mode, icon: Icon, label }) => (
                        <button
                            key={mode}
                            onClick={() => setViewMode(mode)}
                            aria-label={label}
                            className={cn(
                                'relative p-2.5 rounded-lg transition-all duration-300',
                                viewMode === mode
                                    ? 'text-white'
                                    : 'text-slate-500 hover:text-slate-300'
                            )}
                        >
                            {viewMode === mode && (
                                <motion.div
                                    layoutId="viewToggle"
                                    className="absolute inset-0 bg-gradient-to-r from-cyan-500/30 to-purple-500/30 rounded-lg -z-10 border border-slate-600/50"
                                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                                />
                            )}
                            <Icon className="w-4.5 h-4.5" />
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid / List Layout */}
            <LayoutGroup>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={viewMode}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.3 }}
                        className={gridClass[viewMode]}
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </LayoutGroup>
        </div>
    );
}
