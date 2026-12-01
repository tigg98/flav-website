// OpenAI's domain check for the ChatGPT app listing. The token comes from the
// OPENAI_APPS_CHALLENGE setting in Vercel. Without it the address is a 404.
export const dynamic = "force-dynamic";

export function GET() {
    const token = (process.env.OPENAI_APPS_CHALLENGE ?? "").trim();
    if (!token) return new Response("Not found", { status: 404, headers: { "content-type": "text/plain" } });
    return new Response(token, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
}
