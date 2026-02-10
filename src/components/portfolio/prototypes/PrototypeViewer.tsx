'use client';

import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Monitor, Smartphone } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import type { DeviceMode } from './types';

interface PrototypeViewerProps {
    children: (deviceMode: DeviceMode) => ReactNode;
}

function DeviceToggle({
    mode,
    onModeChange,
}: {
    mode: DeviceMode;
    onModeChange: (mode: DeviceMode) => void;
}) {
    const t = useTranslations('portfolio_detail.prototype');

    return (
        <div className="inline-flex items-center rounded-full bg-slate-100 p-1">
            <button
                onClick={() => onModeChange('desktop')}
                className={cn(
                    'flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-all',
                    mode === 'desktop'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                )}
            >
                <Monitor className="h-4 w-4" />
                {t('desktop')}
            </button>
            <button
                onClick={() => onModeChange('mobile')}
                className={cn(
                    'flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-all',
                    mode === 'mobile'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                )}
            >
                <Smartphone className="h-4 w-4" />
                {t('mobile')}
            </button>
        </div>
    );
}

function BrowserFrame({ children }: { children: ReactNode }) {
    return (
        <div className="rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden">
            {/* Title bar */}
            <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
                <div className="flex items-center gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-red-400" />
                    <div className="h-3 w-3 rounded-full bg-yellow-400" />
                    <div className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <div className="mx-2 flex-1 rounded-md bg-white px-3 py-1 text-xs text-slate-400 border border-slate-200">
                    https://example.com
                </div>
            </div>
            {/* Content */}
            <div className="overflow-y-auto max-h-[600px] scrollbar-thin">
                {children}
            </div>
        </div>
    );
}

function PhoneFrame({ children }: { children: ReactNode }) {
    return (
        <div className="mx-auto w-[375px] max-w-full">
            <div className="rounded-[2.5rem] border-[3px] border-slate-800 bg-white shadow-xl overflow-hidden">
                {/* Notch */}
                <div className="flex justify-center bg-white pt-2 pb-1">
                    <div className="h-6 w-28 rounded-full bg-slate-800" />
                </div>
                {/* Content */}
                <div className="overflow-y-auto max-h-[700px] scrollbar-thin">
                    {children}
                </div>
                {/* Home indicator */}
                <div className="flex justify-center bg-white py-2">
                    <div className="h-1 w-32 rounded-full bg-slate-300" />
                </div>
            </div>
        </div>
    );
}

export function PrototypeViewer({ children }: PrototypeViewerProps) {
    const [deviceMode, setDeviceMode] = useState<DeviceMode>('desktop');
    const t = useTranslations('portfolio_detail.prototype');

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center">
                                <Play className="w-5 h-5 text-white" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900">
                                {t('title')}
                            </h2>
                        </div>
                        <DeviceToggle mode={deviceMode} onModeChange={setDeviceMode} />
                    </div>

                    {/* Device Frame */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={deviceMode}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.3 }}
                        >
                            {deviceMode === 'desktop' ? (
                                <BrowserFrame>{children(deviceMode)}</BrowserFrame>
                            ) : (
                                <PhoneFrame>{children(deviceMode)}</PhoneFrame>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
