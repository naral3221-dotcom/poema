'use client';

import { useEffect } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
    useEffect(() => {
        // Log error to error reporting service in production
        if (process.env.NODE_ENV === 'development') {
            console.error('Page Error:', error);
        }
    }, [error]);

    return (
        <div className="min-h-[60vh] flex items-center justify-center px-4">
            <div className="text-center max-w-md mx-auto">
                {/* Error Icon */}
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-red-100 flex items-center justify-center">
                    <AlertTriangle className="w-8 h-8 text-red-500" />
                </div>

                {/* Error Message */}
                <h2 className="text-2xl font-bold text-slate-900 mb-4">
                    문제가 발생했습니다
                </h2>
                <p className="text-slate-600 mb-8">
                    페이지를 불러오는 중 오류가 발생했습니다.
                    잠시 후 다시 시도해 주세요.
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                        variant="primary"
                        onClick={reset}
                        className="inline-flex items-center gap-2"
                    >
                        <RefreshCw className="w-4 h-4" />
                        다시 시도
                    </Button>
                    <Button
                        variant="outline"
                        href="/"
                        className="inline-flex items-center gap-2"
                    >
                        <Home className="w-4 h-4" />
                        홈으로 이동
                    </Button>
                </div>

                {/* Error ID (for debugging) */}
                {error.digest && (
                    <p className="mt-8 text-xs text-slate-400">
                        오류 ID: {error.digest}
                    </p>
                )}
            </div>
        </div>
    );
}
