import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { blogPosts, getBlogPostBySlug } from '@/data/blog';
import { BlogPostContent } from '@/components/blog/BlogPostContent';
import { BlogCard } from '@/components/blog/BlogCard';

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string; locale: string }>;
}) {
    const { slug, locale } = await params;
    const post = getBlogPostBySlug(slug);

    if (!post) {
        return { title: 'Not Found' };
    }

    const lang = locale === 'en' ? 'en' : 'ko';

    return {
        title: post.title[lang],
        description: post.excerpt[lang],
    };
}

export default async function BlogDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const post = getBlogPostBySlug(slug);

    if (!post) {
        notFound();
    }

    const t = await getTranslations('blog');

    const relatedPosts = blogPosts
        .filter(p => p.category === post.category && p.slug !== post.slug)
        .slice(0, 3);

    return (
        <div className="pt-24 pb-24">
            <div className="container mx-auto px-4 md:px-6">
                <BlogPostContent post={post} />

                {relatedPosts.length > 0 && (
                    <section className="mt-20 max-w-5xl mx-auto">
                        <h2 className="text-2xl font-bold text-slate-900 mb-8">
                            {t('related_posts')}
                        </h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {relatedPosts.map((relatedPost, index) => (
                                <BlogCard key={relatedPost.id} post={relatedPost} index={index} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
