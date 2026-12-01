// flav.app/mcp is the public address of Flav's MCP server (the cookbook tools
// ChatGPT uses). The server itself is the Supabase edge function flav-mcp;
// the website forwards requests to it. The address lives on flav.app so
// OpenAI can verify the domain, and so the function can move later without
// anyone reconnecting.

import { isTestHost, projectFor } from "@/lib/connect-config";

// Public addresses only. No secret belongs in this file.
const LIVE_PROJECT_URL = "https://rtvbtwpeafzsxceenelm.supabase.co";
const TEST_PROJECT_URL = "https://zvabrcibqydshfgwiulu.supabase.co";
const LIVE_ORIGIN = "https://flav.app";

/**
 * Where a request came from, as clients see it. Vercel passes the real host in
 * x-forwarded-host; request.url can be the deployment's own address.
 */
function requestHost(request: Request): { host: string; origin: string } {
    const url = new URL(request.url);
    const forwarded = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
    const host = forwarded || request.headers.get("host") || url.host;
    const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || url.protocol.replace(":", "");
    return { host: host.replace(/:\d+$/, ""), origin: `${proto}://${host}` };
}

/**
 * True on previews and localhost. A production deployment is never a test,
 * whatever address it is reached on, so flav.app can't end up on the copy.
 */
function isTest(request: Request): boolean {
    if (process.env.VERCEL_ENV === "production") return false;
    return isTestHost(requestHost(request).host);
}

/** Where /mcp forwards to. FLAV_MCP_UPSTREAM overrides it in production only. */
export function upstreamFor(request: Request): string {
    if (isTest(request)) return `${TEST_PROJECT_URL}/functions/v1/flav-mcp`;
    return process.env.FLAV_MCP_UPSTREAM || `${LIVE_PROJECT_URL}/functions/v1/flav-mcp`;
}

/** The origin clients see. Fixed to flav.app outside tests, so a spoofed Host can't change it. */
export function publicOrigin(request: Request): string {
    return isTest(request) ? requestHost(request).origin : LIVE_ORIGIN;
}

export function resourceFor(request: Request): string {
    return `${publicOrigin(request)}/mcp`;
}

export function metadataUrlFor(request: Request): string {
    return `${publicOrigin(request)}/.well-known/oauth-protected-resource/mcp`;
}

export function issuerFor(request: Request): string {
    if (isTest(request)) return `${TEST_PROJECT_URL}/auth/v1`;
    return `${projectFor("flav.app").url || LIVE_PROJECT_URL}/auth/v1`;
}

/** The protected resource document (RFC 9728) for flav.app/mcp. */
export function protectedResourceMetadata(request: Request) {
    return {
        resource: resourceFor(request),
        authorization_servers: [issuerFor(request)],
        bearer_methods_supported: ["header"],
        resource_name: "Flav",
        resource_documentation: `${publicOrigin(request)}/support`,
    };
}
