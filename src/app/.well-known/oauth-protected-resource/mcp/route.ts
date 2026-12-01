// RFC 9728 metadata for flav.app/mcp, at the path-specific address.
import { protectedResourceMetadata } from "@/lib/mcp-address";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
    return Response.json(protectedResourceMetadata(request), {
        headers: { "cache-control": "public, max-age=300" },
    });
}
