
import { NextResponse, type NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

/*
 * Flav 2.0 switched these 1.1 routes off. Their code is still in the repo,
 * but no request reaches it: middleware() answers for these paths itself.
 * An entry covers the path itself and everything under it, so '/api/ads' also
 * covers '/api/ads/serve'. It does not cover lookalikes such as '/api/adsx'.
 * To bring a route back, take its line out of this list.
 * (The redirects in next.config.ts run before this file, so '/ads/signup'
 * still redirects to '/'.)
 */
const RETIRED_PATHS = [
    // API routes: answer 410 with a small JSON body
    '/api/extract',
    '/api/advertise',
    '/api/ads',
    '/api/campaigns',
    '/api/billing',
    '/api/me/entitlements',
    '/api/profile',
    '/api/waitlist',
    // Web creator billing. 2.0 sells through Apple, and Stripe has never taken a payment here.
    '/api/webhooks/stripe',
    // Pages: answer 404 with the site's own not-found page
    '/signup',
    '/login',
    '/account',
    '/ads',
    '/creators/dashboard',
    '/creators/earnings',
    '/creators/settings',
    // The Android waitlist and its referral pages. Flav is iPhone only, and the
    // rewards these pages promised (creator badge, Verified plan) are 1.1.
    '/waitlist',
    '/join',
]

// No route can live here (folders that start with "_" are never routed), so
// a rewrite to it renders src/app/not-found.tsx with a real 404 status.
// It has two segments on purpose: a one segment path would be picked up by
// src/app/[handle] and get the creator page's own not-found screen.
const NOT_FOUND_PATH = '/_retired/not-found'

function findRetiredPath(pathname: string): string | undefined {
    // Compare the decoded, lower case path so '/%73ignup' and '/Signup' are caught too.
    let path = pathname
    try {
        path = decodeURIComponent(pathname)
    } catch {
        // not valid encoding: compare the raw path
    }
    path = path.toLowerCase()
    return RETIRED_PATHS.find(
        (retired) =>
            path === retired ||
            path.startsWith(`${retired}/`) ||
            // Next's own data paths for a page, such as '/login.rsc'
            path.startsWith(`${retired}.`)
    )
}

export async function middleware(request: NextRequest) {
    const retired = findRetiredPath(request.nextUrl.pathname)
    if (retired) {
        if (retired.startsWith('/api/')) {
            return NextResponse.json(
                { error: 'This endpoint has been retired.' },
                { status: 410, headers: { 'Cache-Control': 'no-store' } }
            )
        }
        // Only GET and HEAD get the not-found page. Rendering a page for a POST
        // lets Next look for a server action to run. The 1.1 sign-in actions
        // belong to retired pages, so Next would forward the request back to
        // one of them, which lands here again, in a loop.
        if (request.method !== 'GET' && request.method !== 'HEAD') {
            return new NextResponse(null, { status: 404 })
        }
        const notFoundUrl = request.nextUrl.clone()
        notFoundUrl.pathname = NOT_FOUND_PATH
        notFoundUrl.search = ''
        return NextResponse.rewrite(notFoundUrl)
    }

    // The MCP address and the .well-known documents are for other servers.
    // They have no flav.app session to refresh, so skip the sign-in check.
    const path = request.nextUrl.pathname
    if (path === '/mcp' || path.startsWith('/mcp/') || path.startsWith('/.well-known/')) {
        return NextResponse.next()
    }

    return await updateSession(request)
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * Feel free to modify this pattern to include more paths.
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
        // The pattern above skips any path that ends like an image file. These two
        // make sure a retired route with a dynamic segment (such as /api/ads/[id])
        // cannot be reached that way.
        '/api/:path*',
        '/ads/:path*',
    ],
}
