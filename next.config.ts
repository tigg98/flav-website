import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve blocking (non-streamed) metadata to crawlers so notFound()/redirects
  // thrown in generateMetadata return real HTTP status codes (404 for unknown
  // /@handle pages) instead of a streamed 200 + noindex meta tag.
  htmlLimitedBots:
    /Googlebot|Google-InspectionTool|Bingbot|DuckDuckBot|Applebot|Baiduspider|YandexBot|GPTBot|ChatGPT-User|OAI-SearchBot|ClaudeBot|Claude-Web|anthropic-ai|PerplexityBot|Bytespider|Amazonbot|cohere-ai|Mediapartners-Google|facebookexternalhit|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|TelegramBot|Pinterestbot|redditbot/i,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'logo.clearbit.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 't3.gstatic.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      // Flav 2.0 (Gate 3, 2026-11-08): creator, Verified/Pro and advertising
      // surfaces are off. The first three are permanent (308) as of 2026-11-28
      // so search engines drop the old pages. Browsers remember a 308, so
      // these are no longer easy to reverse. The rest stay temporary.
      { source: '/creators', destination: '/', permanent: true },
      { source: '/verified', destination: '/pricing', permanent: true },
      { source: '/advertise', destination: '/', permanent: true },
      // Compare pages taken down on 2026-11-29. Yummly's site now redirects to
      // KitchenAid and Mealime announced it was shutting down, so those two are
      // permanent. AllRecipes could come back once its facts can be checked.
      { source: '/compare/yummly', destination: '/', permanent: true },
      { source: '/compare/mealime', destination: '/', permanent: true },
      { source: '/compare/allrecipes', destination: '/', permanent: false },
      { source: '/ads/signup', destination: '/', permanent: false },
      { source: '/blog/how-to-monetize-recipes-food-creator', destination: '/blog', permanent: false },
      { source: '/blog/grow-as-food-creator-2026', destination: '/blog', permanent: false },
      // Legacy creator-profile path → canonical flav.app/@handle bio-link page.
      // The negative lookahead keeps the creator-portal routes (dashboard,
      // earnings, settings) untouched. A route-level permanentRedirect in
      // src/app/creators/[handle]/page.tsx backstops anything this misses.
      {
        source: '/creators/:handle((?!dashboard$|earnings$|settings$)[^/]+)',
        destination: '/@:handle',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Every response. The policy only stops other sites from framing
        // flav.app. It has no script rules: those need nonces to work here.
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
