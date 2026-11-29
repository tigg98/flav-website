import type { MetadataRoute } from 'next';

// The retired 1.1 pages (/ads, /account, the creator portal, /login, /signup)
// are left out on purpose. They answer 404 now (RETIRED_PATHS in
// src/middleware.ts), and a crawler has to be allowed to fetch them to see
// that and drop them.
const DISALLOWED_PATHS = [
    '/api/',
];

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: DISALLOWED_PATHS,
            },
            {
                userAgent: 'GPTBot',
                allow: '/',
                disallow: DISALLOWED_PATHS,
            },
            {
                userAgent: 'ChatGPT-User',
                allow: '/',
                disallow: DISALLOWED_PATHS,
            },
            {
                userAgent: 'PerplexityBot',
                allow: '/',
                disallow: DISALLOWED_PATHS,
            },
            {
                userAgent: 'ClaudeBot',
                allow: '/',
                disallow: DISALLOWED_PATHS,
            },
            {
                userAgent: 'Bingbot',
                allow: '/',
                disallow: DISALLOWED_PATHS,
            },
            {
                userAgent: 'Googlebot',
                allow: '/',
                disallow: DISALLOWED_PATHS,
            },
        ],
        sitemap: 'https://flav.app/sitemap.xml',
    };
}
