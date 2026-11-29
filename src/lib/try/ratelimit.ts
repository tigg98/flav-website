import { createHash, timingSafeEqual } from "node:crypto";
import { isIP } from "node:net";
import type { TryStore } from "./store";
import type { TryPlatform } from "./types";

/**
 * Daily limits for /try, per visitor and site wide, counted per UTC day.
 * A run reserves its slot by writing a "running" event first and then counting,
 * so two requests at once cannot both slip under the limit. A reserved slot
 * that ends up over the limit is marked "limited" and stops counting.
 */

export const DEFAULT_DAILY_CAP = 200;

/** Attempts per visitor per day including refunded ones, so failed links cannot be retried forever. */
export const ATTEMPTS_PER_VISITOR_PER_DAY = 10;

let warnedSalt = false;

export function hashIp(ip: string, salt = process.env.TRY_IP_SALT ?? ""): string {
    if (!salt && !warnedSalt) {
        warnedSalt = true;
        console.warn("[try] TRY_IP_SALT is not set: visitor hashes are unsalted. Set it in production.");
    }
    return createHash("sha256").update(`${ip}${salt}`).digest("hex");
}

/** True when x-flav-edge carries the secret, which only the Cloudflare rule on flav.app sets. Constant time. */
function fromEdge(headers: Headers, secret: string): boolean {
    const sent = headers.get("x-flav-edge");
    if (!secret || !sent) return false;
    const digest = (s: string) => createHash("sha256").update(s).digest();
    return timingSafeEqual(digest(sent), digest(secret));
}

/**
 * Trimmed and lowercased. An IPv6 address is cut to its /64, because one device rotates
 * through many addresses inside the /64 its network hands it. IPv4 is left as is, and
 * IPv4 written as ::ffff:a.b.c.d comes back as that IPv4 address.
 */
export function normalizeIp(raw: string): string {
    const ip = raw.trim().toLowerCase();
    let v6 = ip.split("%")[0];
    if (isIP(v6) !== 6) return ip;
    // A dotted IPv4 tail counts as the last two groups.
    const last = v6.slice(v6.lastIndexOf(":") + 1);
    if (last.includes(".")) {
        const [a, b, c, d] = last.split(".").map(Number);
        v6 = `${v6.slice(0, -last.length)}${((a << 8) | b).toString(16)}:${((c << 8) | d).toString(16)}`;
    }
    const [head, tail] = v6.split("::");
    const h = head ? head.split(":") : [];
    const t = tail ? tail.split(":") : [];
    const all = tail === undefined ? h : [...h, ...Array<string>(8 - h.length - t.length).fill("0"), ...t];
    const groups = all.map((g) => parseInt(g, 16));
    if (groups.slice(0, 5).every((g) => g === 0) && groups[5] === 0xffff) {
        return `${groups[6] >> 8}.${groups[6] & 255}.${groups[7] >> 8}.${groups[7] & 255}`;
    }
    return `${groups.slice(0, 4).map((g) => g.toString(16)).join(":")}::/64`;
}

/**
 * The visitor's address, normalized. cf-connecting-ip is trusted only when TRY_EDGE_SECRET
 * is set and the request carries the same value in x-flav-edge, so someone calling the
 * vercel.app address directly cannot pick an identity by sending that header.
 * In every other case: first entry of x-forwarded-for, else x-real-ip, else "unknown".
 * See docs/TRY.md.
 */
export function clientIp(headers: Headers, edgeSecret = process.env.TRY_EDGE_SECRET ?? ""): string {
    const cf = fromEdge(headers, edgeSecret.trim()) ? headers.get("cf-connecting-ip")?.trim() : undefined;
    const fwd = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    return normalizeIp(cf || fwd || headers.get("x-real-ip")?.trim() || "unknown");
}

export function startOfUtcDay(now = new Date()): Date {
    return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}

export function dailyCap(raw = process.env.TRY_DAILY_CAP): number {
    if (raw === undefined || raw.trim() === "") return DEFAULT_DAILY_CAP;
    const n = Number(raw);
    return Number.isFinite(n) && n >= 0 ? Math.floor(n) : DEFAULT_DAILY_CAP;
}

export type Reservation =
    | { allowed: true; eventId: string; remaining: number }
    | { allowed: false; eventId: string; remaining: number; reason: "visitor" | "global" };

export async function reserveRun(
    store: TryStore,
    opts: { ipHash: string; platform: TryPlatform; perVisitor: number; globalCap: number; now?: Date },
): Promise<Reservation> {
    const since = startOfUtcDay(opts.now);
    const eventId = await store.insertEvent({
        ip_hash: opts.ipHash,
        platform: opts.platform,
        status: "running",
        ms: null,
        cached: false,
    });
    const [mine, attempts, all] = await Promise.all([
        store.countRuns(since, opts.ipHash),
        store.countRuns(since, opts.ipHash, true),
        store.countRuns(since, undefined, true),
    ]);

    const overVisitor = mine > opts.perVisitor || attempts > ATTEMPTS_PER_VISITOR_PER_DAY;
    if (overVisitor || all > opts.globalCap) {
        await store.updateEvent(eventId, { status: "limited", ms: 0 });
        const reason: "visitor" | "global" = overVisitor ? "visitor" : "global";
        return { allowed: false, eventId, reason, remaining: 0 };
    }
    return { allowed: true, eventId, remaining: Math.max(0, opts.perVisitor - mine) };
}

export async function remainingToday(store: TryStore, ipHash: string, perVisitor: number, now?: Date): Promise<number> {
    const used = await store.countRuns(startOfUtcDay(now), ipHash);
    return Math.max(0, perVisitor - used);
}
