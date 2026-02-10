import { blogPosts } from './dummy';
import { BlogPost } from './types';

export { blogPosts };
export * from './types';

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
    return blogPosts.find((post) => post.slug === slug);
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
    return blogPosts.filter((post) => post.category === category);
}
