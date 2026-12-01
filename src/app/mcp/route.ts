// flav.app/mcp: forwards MCP requests to the flav-mcp edge function and sends
// its answer back. The function checks the token, so nothing is decided here.
// Only the headers an MCP client needs go across; flav.app cookies never do.

import { metadataUrlFor, upstreamFor } from "@/lib/mcp-address";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const MAX_BODY_BYTES = 1_000_000;
const REQUEST_HEADERS = ["authorization", "content-type", "accept", "mcp-session-id", "mcp-protocol-version", "last-event-id"];
const RESPONSE_HEADERS = ["content-type", "mcp-session-id", "allow"];

async function forward(request: Request): Promise<Response> {
    const headers = new Headers();
    for (const name of REQUEST_HEADERS) {
        const value = request.headers.get(name);
        if (value) headers.set(name, value);
    }

    let body: ArrayBuffer | undefined;
    if (request.method !== "GET" && request.method !== "HEAD") {
        const declared = Number(request.headers.get("content-length") ?? "0");
        if (declared > MAX_BODY_BYTES) return Response.json({ error: "request_too_large" }, { status: 413 });
        body = await request.arrayBuffer();
        if (body.byteLength > MAX_BODY_BYTES) return Response.json({ error: "request_too_large" }, { status: 413 });
    }

    let upstream: Response;
    try {
        upstream = await fetch(upstreamFor(request), {
            method: request.method,
            headers,
            body,
            redirect: "manual",
            cache: "no-store",
            signal: AbortSignal.timeout(25_000),
        });
    } catch {
        return Response.json({ error: "server_unavailable" }, { status: 502, headers: { "cache-control": "no-store" } });
    }

    const out = new Headers({ "cache-control": "no-store" });
    for (const name of RESPONSE_HEADERS) {
        const value = upstream.headers.get(name);
        if (value) out.set(name, value);
    }
    // The function names its own address in the 401 header. Point clients at
    // flav.app's metadata instead, so sign-in is tied to flav.app/mcp.
    const challenge = upstream.headers.get("www-authenticate");
    if (challenge) {
        out.set(
            "www-authenticate",
            challenge.replace(/resource_metadata="[^"]*"/, `resource_metadata="${metadataUrlFor(request)}"`),
        );
    }

    return new Response(upstream.body, { status: upstream.status, headers: out });
}

export const GET = forward;
export const POST = forward;
export const DELETE = forward;
