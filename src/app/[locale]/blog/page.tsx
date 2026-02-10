import { getTranslations } from 'next-intl/server';
import { SectionHeader } from '@/components/landing/shared/SectionHeader';
import { BlogCategoryFilter } from '@/components/blog/BlogCategoryFilter';
import { BlogCard } from '@/components/blog/BlogCard';
import { getBlogPostsByCategory, blogPosts } from '@/data/blog';

export const metadata = {
    title: 'Blog - POEMA',
    description: 'Insights and tips for digital business growth.',
};

export default async function BlogPage({
    searchParams,
}: {
    searchParams: Promise<{ category?: string }>;
}) {
    const t = await getTranslations('blog');
    const { category } = await searchParams;
    const filter = category || 'all';

    const filteredPosts = filter === 'all'
        ? blogPosts
        : getBlogPostsByCategory(filter);

    return (
        <div className="pt-24 pb-24">
            <div className="container mx-auto px-4 md:px-6">
                <SectionHeader
                    title={t('title')}
                    subtitle={t('subtitle')}
                    align="center"
                />

                <BlogCategoryFilter />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPosts.map((post, index) => (
                        <BlogCard key={post.id} post={post} index={index} />
                    ))}
                </div>

                {filteredPosts.length === 0 && (
                    <div className="text-center py-20 text-slate-500">
                        {t('no_posts')}
                    </div>
                )}
            </div>
        </div>
    );
}
