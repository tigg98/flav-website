import { dinners } from '@/lib/dinners';
import type { MetadataRoute } from 'next';
import { blogPosts } from './blog/blog-data';
import { competitors } from './compare/competitor-data';
import { getAllCategorySlugs } from './recipes/recipe-categories';
import { SHOW_FLAV_PLUS } from '@/lib/flags';
import { getAllGuides } from '@/lib/guides';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://flav.app';

    // Note: static/compare/recipe pages intentionally omit `lastModified`:
    // we don't track real modification dates for them, and stamping a fresh
    // date on every build fakes freshness to crawlers.
    const staticPages: {
        route: string;
        changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
        priority: number;
    }[] = [
        { route: '', changeFrequency: 'weekly', priority: 1.0 },
        ...(SHOW_FLAV_PLUS
            ? [{ route: '/pricing', changeFrequency: 'weekly' as const, priority: 0.9 }]
            : []),
        { route: '/cook', changeFrequency: 'monthly', priority: 0.8 },
        ...dinners.map(d => ({ route: '/cook/' + d.slug, changeFrequency: 'monthly' as const, priority: 0.8 })),
        { route: '/chatgpt/meal-plan', changeFrequency: 'monthly', priority: 0.7 },
        { route: '/chatgpt', changeFrequency: 'monthly', priority: 0.7 },
        { route: '/try', changeFrequency: 'monthly', priority: 0.8 },
        { route: '/guides', changeFrequency: 'weekly', priority: 0.8 },
        { route: '/features/meal-plan', changeFrequency: 'monthly', priority: 0.7 },
        { route: '/blog', changeFrequency: 'weekly', priority: 0.8 },
        { route: '/recipes', changeFrequency: 'weekly', priority: 0.8 },
        { route: '/support', changeFrequency: 'monthly', priority: 0.7 },
        { route: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
        { route: '/terms', changeFrequency: 'yearly', priority: 0.3 },
    ];

    const blogPages = blogPosts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(`${post.dateModified}T00:00:00Z`),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    const comparePages = Object.keys(competitors).map((slug) => ({
        url: `${baseUrl}/compare/${slug}`,
        changeFrequency: 'monthly' as const,
        priority: 0.6,
    }));

    const recipePages = getAllCategorySlugs().map((slug) => ({
        url: `${baseUrl}/recipes/${slug}`,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    // Guides with an open "CONFIRM before publishing" note stay out until it is cleared.
    const guidePages = getAllGuides()
        .filter((guide) => !guide.unconfirmed)
        .map((guide) => ({
            url: `${baseUrl}/guides/${guide.slug}`,
            lastModified: new Date(`${guide.dateModified}T00:00:00Z`),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        }));

    return [
        ...staticPages.map((page) => ({
            url: `${baseUrl}${page.route}`,
            changeFrequency: page.changeFrequency,
            priority: page.priority,
        })),
        ...blogPages,
        ...comparePages,
        ...recipePages,
        ...guidePages,
    ];
}
