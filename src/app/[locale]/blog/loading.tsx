import { CardSkeleton } from '@/components/ui/Skeleton';

export default function BlogLoading() {
    return (
        <div className="pt-24 pb-24 min-h-screen">
            <div className="container mx-auto px-4 md:px-6">
                {/* Header Skeleton */}
                <div className="text-center mb-12">
                    <div className="h-8 w-32 bg-slate-200 rounded mx-auto mb-4 animate-pulse" />
                    <div className="h-4 w-72 bg-slate-200 rounded mx-auto animate-pulse" />
                </div>

                {/* Filter Tabs Skeleton */}
                <div className="flex justify-center gap-3 mb-12">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div
                            key={i}
                            className="h-10 w-20 bg-slate-200 rounded-full animate-pulse"
                        />
                    ))}
                </div>

                {/* Cards Grid Skeleton */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <CardSkeleton key={i} />
                    ))}
                </div>
            </div>
        </div>
    );
}
