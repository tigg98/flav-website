// RFC 9728 metadata at the root address, for clients that look there first.
// flav.app has one protected resource, so it is the same document as /mcp's.
import { protectedResourceMetadata } from "@/lib/mcp-address";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
    return Response.json(protectedResourceMetadata(request), {
        headers: { "cache-control": "public, max-age=300" },
    });
}
