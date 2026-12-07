"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { createClient, type Session, type SupabaseClient, type User } from "@supabase/supabase-js";
import { Wordmark } from "@/components/flav/Wordmark";
import { FLAV } from "@/lib/flav-config";
import {
    hostOf,
    isAllowedRedirect,
    projectFor,
} from "@/lib/connect-config";

// ---------------------------------------------------------------------------
// How this page works
//
// 1. Supabase's sign-in server sends the person here with ?authorization_id.
// 2. They sign in the same way the app does it: Apple's or Google's own
//    button gives the page an ID token, and the page hands it to Supabase.
//    Email and password is there for existing email accounts.
// 3. link_auth_identity (the function the app calls) finds their Flav account.
//    If there is none, they are asked before one is created.
// 4. They see whose cookbook it is and choose Allow or Cancel.
//
// If this browser still holds a sign-in from an earlier visit, the page shows
// that account and waits for Continue before it asks the server anything. The
// server sends a person who allowed ChatGPT before straight back, so this is
// the one place they can see which account is about to be connected.
//
// A request lasts ten minutes and works once. When it has run out the page
// says so and points back to ChatGPT.
//
// The page only goes ahead for apps that send people back to an allowed host
// (see connect-config.ts). Any other app gets a refusal.
// ---------------------------------------------------------------------------

type Provider = "apple" | "google" | "email";

type Stage =
    | { kind: "loading" }
    | { kind: "no_request" }
    | { kind: "signin" }
    | { kind: "confirm_account"; email: string | null; provider: Provider | null }
    | { kind: "expired" }
    | { kind: "other_app"; name: string; host: string }
    | { kind: "new_account"; provider: Provider; email: string | null }
    | { kind: "allow"; email: string | null; provider: Provider; recipes: number | null }
    | { kind: "leaving" }
    | { kind: "error"; message: string };

// What the sign-in server returns for a pending request. The library's type
// leaves out redirect_uri, which the server does send.
type AuthorizationDetails = {
    authorization_id?: string;
    redirect_uri?: string;
    redirect_url?: string;
    client?: { id?: string; name?: string };
};

type AppleSignInDetail = {
    authorization?: { id_token?: string };
    user?: { name?: { firstName?: string; lastName?: string } };
};

declare global {
    interface Window {
        AppleID?: {
            auth: {
                init: (config: Record<string, unknown>) => void;
                renderButton?: () => void;
            };
        };
        google?: {
            accounts: {
                id: {
                    initialize: (config: Record<string, unknown>) => void;
                    renderButton: (parent: HTMLElement, options: Record<string, unknown>) => void;
                    disableAutoSelect: () => void;
                };
            };
        };
    }
}

const APPLE_SCRIPT = "https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js";
const GOOGLE_SCRIPT = "https://accounts.google.com/gsi/client";

const PROVIDER_NAME: Record<Provider, string> = { apple: "Apple", google: "Google", email: "email" };

// How long the sign-in server keeps a connection request open.
const REQUEST_LIFETIME_MS = 10 * 60 * 1000;

// The states where the person is still deciding, so a request that runs out
// underneath them should be called out.
const WAITING_KINDS: ReadonlyArray<Stage["kind"]> = ["signin", "confirm_account", "new_account", "allow"];

function providerOf(user: User): Provider | null {
    const provider = user.app_metadata?.provider;
    return provider === "apple" || provider === "google" || provider === "email" ? provider : null;
}

// The address never changes while the page is open, so there is nothing to subscribe to.
const subscribeToNothing = () => () => undefined;

function loadScript(src: string): Promise<void> {
    return new Promise((resolve, reject) => {
        const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
        if (existing) {
            if (existing.dataset.loaded === "true") resolve();
            else {
                existing.addEventListener("load", () => resolve(), { once: true });
                existing.addEventListener("error", () => reject(new Error(`could not load ${src}`)), { once: true });
            }
            return;
        }
        const script = document.createElement("script");
        script.src = src;
        script.async = true;
        script.addEventListener("load", () => { script.dataset.loaded = "true"; resolve(); }, { once: true });
        script.addEventListener("error", () => reject(new Error(`could not load ${src}`)), { once: true });
        document.head.appendChild(script);
    });
}

function randomNonce(): string {
    const bytes = new Uint8Array(32);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

async function sha256Hex(value: string): Promise<string> {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
    return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** The identity to hand to link_auth_identity, which re-checks it on the server. */
function identityFor(user: User, preferred: Provider | null): { provider: Provider; providerId: string } | null {
    const fromSession = user.app_metadata?.provider;
    const order: Provider[] = [];
    for (const p of [preferred, fromSession, "apple", "google", "email"]) {
        if ((p === "apple" || p === "google" || p === "email") && !order.includes(p)) order.push(p);
    }
    for (const provider of order) {
        if (provider === "email") {
            if (user.email) return { provider, providerId: user.email.toLowerCase() };
            continue;
        }
        const identity = user.identities?.find((i) => i.provider === provider);
        const sub = identity?.identity_data?.sub ?? identity?.id;
        if (typeof sub === "string" && sub) return { provider, providerId: sub };
    }
    return null;
}

async function countRecipes(supabase: SupabaseClient, userId: string): Promise<number | null> {
    const { data: creators, error } = await supabase.from("creators").select("id").eq("user_id", userId);
    if (error) return null;
    if (!creators || creators.length === 0) return 0;
    const { count, error: countError } = await supabase
        .from("recipes")
        .select("id", { count: "exact", head: true })
        .in("creator_id", creators.map((c) => c.id as string));
    return countError ? null : count ?? 0;
}

// --- styles shared by the states (the site's own tokens and classes) --------

const card: CSSProperties = { padding: 20, display: "flex", flexDirection: "column", gap: 16 };
const bodyText: CSSProperties = { margin: 0, fontSize: 15, lineHeight: "22px", color: "var(--fl-ink-2)" };
const smallText: CSSProperties = { margin: 0, fontSize: 13, lineHeight: "18px", color: "var(--fl-muted)" };
const infoBox: CSSProperties = { background: "var(--fl-ground)", borderRadius: 16, padding: "14px 16px", display: "flex", flexDirection: "column", gap: 4 };
const infoLabel: CSSProperties = { fontSize: 12, lineHeight: "16px", fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--fl-muted)" };
const infoValue: CSSProperties = { fontSize: 16, lineHeight: "22px", fontWeight: 700, letterSpacing: "-0.02em", overflowWrap: "anywhere" };
const field: CSSProperties = { height: 52, boxSizing: "border-box", width: "100%", border: "1px solid var(--fl-track)", borderRadius: 14, padding: "0 14px", font: "inherit", fontSize: 16, color: "var(--fl-ink)", background: "var(--fl-surface)" };
const fieldLabel: CSSProperties = { fontSize: 13, lineHeight: "16px", fontWeight: 700 };
const linkButton: CSSProperties = { border: 0, background: "none", padding: 0, font: "inherit", fontSize: 14, lineHeight: "20px", color: "var(--fl-ink-2)", textDecoration: "underline", cursor: "pointer", textAlign: "left" };
const wideButton: CSSProperties = { width: "100%" };

function Row({ allowed, children }: { allowed: boolean; children: ReactNode }) {
    return (
        <div style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "12px 0" }}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke={allowed ? "var(--fl-ink)" : "var(--fl-muted)"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: 1 }}>
                <path d={allowed ? "M4 10.5l4 4 8-9" : "M5 5l10 10M15 5L5 15"} />
            </svg>
            <div style={{ fontSize: 15, lineHeight: "22px", color: allowed ? "var(--fl-ink)" : "var(--fl-muted)" }}>{children}</div>
        </div>
    );
}

export function ConnectClient() {
    const [stage, setStage] = useState<Stage>({ kind: "loading" });
    const [busy, setBusy] = useState(false);
    const [notice, setNotice] = useState<string | null>(null);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // Known only in the browser: which address this is, and the request id in it.
    // null means "not known yet" (server render), "" means there is no request id.
    const hostname = useSyncExternalStore(subscribeToNothing, () => window.location.hostname, () => null);
    const authorizationId = useSyncExternalStore(
        subscribeToNothing,
        () => new URLSearchParams(window.location.search).get("authorization_id") ?? "",
        () => null,
    );
    const project = useMemo(() => (hostname ? projectFor(hostname) : null), [hostname]);
    const configured = !!project?.url && !!project?.key;
    const appleServicesId = project?.appleServicesId ?? "";
    const googleWebClientId = project?.googleWebClientId ?? "";

    const supabaseRef = useRef<SupabaseClient | null>(null);
    const authorizationIdRef = useRef<string | null>(null);
    const lastProviderRef = useRef<Provider | null>(null);
    const nameRef = useRef<string | null>(null);
    const appleNonceRef = useRef<string | null>(null);
    const googleNonceRef = useRef<string | null>(null);
    const googleButtonRef = useRef<HTMLDivElement | null>(null);

    // Signed in. Work out what to show next.
    const advance = useCallback(async (session: Session, options?: { create?: boolean }) => {
        const supabase = supabaseRef.current;
        const authorizationId = authorizationIdRef.current;
        if (!supabase) return;
        if (!authorizationId) {
            setStage({ kind: "no_request" });
            return;
        }
        setNotice(null);
        setStage({ kind: "loading" });

        // 1. Who is asking, and where would they send this person afterwards?
        const { data, error } = await supabase.auth.oauth.getAuthorizationDetails(authorizationId);
        if (error || !data) {
            setStage({ kind: "expired" });
            return;
        }
        const details = data as unknown as AuthorizationDetails;

        // Already allowed earlier: the server answers with where to go, and no request to approve.
        // The person has seen this account on this visit (they just signed in, or pressed Continue).
        if (details.redirect_url && !details.authorization_id) {
            if (isAllowedRedirect(details.redirect_url)) {
                setStage({ kind: "leaving" });
                window.location.assign(details.redirect_url);
            } else {
                setStage({ kind: "other_app", name: details.client?.name ?? "Unknown app", host: hostOf(details.redirect_url) });
            }
            return;
        }

        if (!isAllowedRedirect(details.redirect_uri)) {
            // Close the request so it can't be approved later. We never follow its redirect.
            // skipBrowserRedirect matters: by default the library would navigate to that app itself.
            await supabase.auth.oauth.denyAuthorization(authorizationId, { skipBrowserRedirect: true }).catch(() => undefined);
            // And drop this page's own sign-in: nothing here is for that app.
            await supabase.auth.signOut({ scope: "local" }).catch(() => undefined);
            setStage({ kind: "other_app", name: details.client?.name ?? "Unknown app", host: hostOf(details.redirect_uri) });
            return;
        }

        // 2. Their Flav account. The server checks the identity really is theirs.
        const identity = identityFor(session.user, lastProviderRef.current);
        if (!identity) {
            setStage({ kind: "error", message: "We couldn't tell how you signed in. Sign out and try again." });
            return;
        }
        const metadata = session.user.user_metadata ?? {};
        const fullName = nameRef.current ?? (typeof metadata.full_name === "string" ? metadata.full_name : typeof metadata.name === "string" ? metadata.name : null);
        const { data: row, error: linkError } = await supabase.rpc("link_auth_identity", {
            p_provider: identity.provider,
            p_provider_id: identity.providerId,
            p_email: session.user.email ?? null,
            p_full_name: fullName,
            p_create: options?.create ?? false,
        });
        if (linkError) {
            const conflict = /identity_conflict/.test(linkError.message);
            setStage({
                kind: "error",
                message: conflict
                    ? "This sign-in belongs to a Flav account that is already linked another way. Sign in the way you do in the app."
                    : "We couldn't open your cookbook. Try again in a moment.",
            });
            return;
        }
        const userId = (row as { id?: string | null } | null)?.id ?? null;
        if (!userId) {
            setStage({ kind: "new_account", provider: identity.provider, email: session.user.email ?? null });
            return;
        }

        // 3. Whose cookbook this is, so a wrong account is obvious before Allow.
        const recipes = await countRecipes(supabase, userId);
        setStage({ kind: "allow", email: session.user.email ?? null, provider: identity.provider, recipes });
    }, []);

    // Start: open the project for this address and look for an existing sign-in.
    useEffect(() => {
        if (!project || !configured || !authorizationId) return;
        // Its own storage key, so it never touches any other sign-in on the site.
        const supabase = createClient(project.url, project.key, {
            auth: { storageKey: "flav-connect-auth", persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
        });
        supabaseRef.current = supabase;
        authorizationIdRef.current = authorizationId;
        let cancelled = false;
        supabase.auth.getSession().then(({ data }) => {
            if (cancelled) return;
            // A sign-in left over from an earlier visit: show whose it is and wait.
            // Going ahead without asking could send them back to ChatGPT unseen.
            if (data.session) setStage({ kind: "confirm_account", email: data.session.user.email ?? null, provider: providerOf(data.session.user) });
            else setStage({ kind: "signin" });
        });
        return () => { cancelled = true; };
    }, [project, configured, authorizationId]);

    // The request was made just before this page opened, so once its lifetime
    // has passed here it is gone on the server too. Say so instead of letting
    // someone sign in or press Allow on a dead request.
    useEffect(() => {
        if (!project || !configured || !authorizationId) return;
        const timer = window.setTimeout(() => {
            setStage((current) => (WAITING_KINDS.includes(current.kind) ? { kind: "expired" } : current));
        }, REQUEST_LIFETIME_MS);
        return () => window.clearTimeout(timer);
    }, [project, configured, authorizationId]);

    // What to draw. The first three cases come straight from the address.
    const shown: Stage =
        !project || authorizationId === null ? { kind: "loading" }
        : !configured ? { kind: "error", message: "This page isn't set up yet." }
        : authorizationId === "" ? { kind: "no_request" }
        : stage;

    const finishSignIn = useCallback(async (provider: Provider, run: (supabase: SupabaseClient) => Promise<{ session: Session | null; failed: boolean }>) => {
        const supabase = supabaseRef.current;
        if (!supabase) return;
        setBusy(true);
        setNotice(null);
        lastProviderRef.current = provider;
        const { session, failed } = await run(supabase);
        setBusy(false);
        if (failed || !session) {
            setNotice(provider === "email"
                ? "That email and password don't match a Flav account."
                : `${PROVIDER_NAME[provider]} sign-in didn't finish. Try again.`);
            return;
        }
        await advance(session);
    }, [advance]);

    const shownKind = shown.kind;

    // Apple and Google buttons. Set up fresh each time the sign-in state shows,
    // because each attempt needs its own one-time value (nonce).
    useEffect(() => {
        if (shownKind !== "signin") return;
        let cancelled = false;

        async function setUpApple() {
            if (!appleServicesId) return;
            await loadScript(APPLE_SCRIPT);
            if (cancelled || !window.AppleID) return;
            const raw = randomNonce();
            appleNonceRef.current = raw;
            window.AppleID.auth.init({
                clientId: appleServicesId,
                scope: "name email",
                redirectURI: `${window.location.origin}/connect`,
                state: "connect",
                nonce: await sha256Hex(raw),
                usePopup: true,
            });
            window.AppleID.auth.renderButton?.();
        }

        async function setUpGoogle() {
            if (!googleWebClientId || !googleButtonRef.current) return;
            await loadScript(GOOGLE_SCRIPT);
            if (cancelled || !window.google || !googleButtonRef.current) return;
            const raw = randomNonce();
            googleNonceRef.current = raw;
            window.google.accounts.id.initialize({
                client_id: googleWebClientId,
                nonce: await sha256Hex(raw),
                ux_mode: "popup",
                auto_select: false,
                callback: (response: { credential?: string }) => {
                    const token = response.credential;
                    const nonce = googleNonceRef.current;
                    if (!token || !nonce) return;
                    void finishSignIn("google", async (supabase) => {
                        const { data, error } = await supabase.auth.signInWithIdToken({ provider: "google", token, nonce });
                        return { session: data.session, failed: !!error };
                    });
                },
            });
            const width = Math.max(200, Math.min(400, Math.round(googleButtonRef.current.getBoundingClientRect().width)));
            window.google.accounts.id.renderButton(googleButtonRef.current, {
                type: "standard",
                theme: "outline",
                size: "large",
                text: "continue_with",
                shape: "pill",
                logo_alignment: "center",
                width,
            });
        }

        setUpApple().catch(() => undefined);
        setUpGoogle().catch(() => undefined);
        return () => { cancelled = true; };
    }, [shownKind, finishSignIn, appleServicesId, googleWebClientId]);

    // Apple reports the result of its button through these two page events.
    useEffect(() => {
        function onSuccess(event: Event) {
            const detail = (event as CustomEvent).detail as { data?: AppleSignInDetail } & AppleSignInDetail;
            const result = detail?.data ?? detail;
            const token = result?.authorization?.id_token;
            const nonce = appleNonceRef.current;
            if (!token || !nonce) return;
            // Apple only sends the name the first time someone signs in.
            const name = result?.user?.name;
            const full = [name?.firstName, name?.lastName].filter(Boolean).join(" ");
            if (full) nameRef.current = full;
            void finishSignIn("apple", async (supabase) => {
                const { data, error } = await supabase.auth.signInWithIdToken({ provider: "apple", token, nonce });
                return { session: data.session, failed: !!error };
            });
        }
        function onFailure(event: Event) {
            const reason = ((event as CustomEvent).detail as { error?: string } | undefined)?.error;
            // Closing Apple's window is not an error worth a message.
            if (reason === "popup_closed_by_user" || reason === "user_cancelled_authorize") return;
            setNotice("Apple sign-in didn't finish. Try again.");
        }
        document.addEventListener("AppleIDSignInOnSuccess", onSuccess);
        document.addEventListener("AppleIDSignInOnFailure", onFailure);
        return () => {
            document.removeEventListener("AppleIDSignInOnSuccess", onSuccess);
            document.removeEventListener("AppleIDSignInOnFailure", onFailure);
        };
    }, [finishSignIn]);

    function signInWithEmail(event: FormEvent) {
        event.preventDefault();
        const address = email.trim();
        const secret = password;
        setPassword("");
        void finishSignIn("email", async (supabase) => {
            const { data, error } = await supabase.auth.signInWithPassword({ email: address, password: secret });
            return { session: data.session, failed: !!error };
        });
    }

    async function switchAccount() {
        const supabase = supabaseRef.current;
        if (!supabase) return;
        setBusy(true);
        await supabase.auth.signOut({ scope: "local" });
        window.google?.accounts.id.disableAutoSelect();
        lastProviderRef.current = null;
        nameRef.current = null;
        setBusy(false);
        setNotice(null);
        setStage({ kind: "signin" });
    }

    async function continueAsSignedIn() {
        const supabase = supabaseRef.current;
        if (!supabase) return;
        setBusy(true);
        const { data } = await supabase.auth.getSession();
        setBusy(false);
        if (!data.session) {
            setStage({ kind: "signin" });
            return;
        }
        await advance(data.session);
    }

    async function createCookbook() {
        const supabase = supabaseRef.current;
        if (!supabase) return;
        const { data } = await supabase.auth.getSession();
        if (!data.session) {
            setStage({ kind: "signin" });
            return;
        }
        await advance(data.session, { create: true });
    }

    async function decide(approve: boolean) {
        const supabase = supabaseRef.current;
        const authorizationId = authorizationIdRef.current;
        if (!supabase || !authorizationId) return;
        setBusy(true);
        // skipBrowserRedirect: the page checks where it is being sent before it goes anywhere.
        const { data, error } = approve
            ? await supabase.auth.oauth.approveAuthorization(authorizationId, { skipBrowserRedirect: true })
            : await supabase.auth.oauth.denyAuthorization(authorizationId, { skipBrowserRedirect: true });
        const next = (data as { redirect_url?: string } | null)?.redirect_url;
        if (error || !next || !isAllowedRedirect(next)) {
            setBusy(false);
            // A request the server no longer knows has run out or was already used.
            const status = (error as { status?: number } | null)?.status;
            if (error && typeof status === "number" && status >= 400 && status < 500 && status !== 401 && status !== 429) {
                setStage({ kind: "expired" });
                return;
            }
            setStage({ kind: "error", message: "Something went wrong finishing the connection. Go back to ChatGPT and start again." });
            return;
        }
        setStage({ kind: "leaving" });
        window.location.assign(next);
    }

    const hasApple = !!appleServicesId;
    const hasGoogle = !!googleWebClientId;

    return (
        <main className="fl-page" style={{ minHeight: "100dvh", padding: "32px 24px 24px" }}>
            <div style={{ maxWidth: 390, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }}>
                <Wordmark size={20} />

                {(shown.kind === "loading" || shown.kind === "leaving") && (
                    <div className="fl-card" style={card} role="status">
                        <p style={bodyText}>{shown.kind === "leaving" ? "Taking you back to ChatGPT." : "One moment."}</p>
                    </div>
                )}

                {shown.kind === "no_request" && (
                    <div className="fl-card" style={card}>
                        <h1 className="fl-heading">Connect ChatGPT to Flav</h1>
                        <p style={bodyText}>This page links ChatGPT to your Flav cookbook. Start from ChatGPT: add Flav there and it will bring you back here to sign in.</p>
                    </div>
                )}

                {shown.kind === "signin" && (
                    <>
                        <div className="fl-card" style={card}>
                            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                <h1 className="fl-heading">Sign in to Flav</h1>
                                <p style={bodyText}>ChatGPT wants to connect to your cookbook. Sign in the same way you do in the app.</p>
                            </div>

                            {(hasApple || hasGoogle) && (
                                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                    {hasApple && (
                                        <div
                                            id="appleid-signin"
                                            data-mode="center-align"
                                            data-type="continue"
                                            data-color="black"
                                            data-border="false"
                                            data-border-radius="50"
                                            data-height="40"
                                            style={{ width: "100%", height: 40, cursor: "pointer" }}
                                        />
                                    )}
                                    {hasGoogle && <div ref={googleButtonRef} style={{ width: "100%", minHeight: 40, display: "flex", justifyContent: "center" }} />}
                                </div>
                            )}

                            {(hasApple || hasGoogle) && (
                                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                    <div style={{ flex: 1, height: 1, background: "var(--fl-hairline)" }} />
                                    <div style={{ fontSize: 13, lineHeight: "16px", color: "var(--fl-muted)" }}>or use your email</div>
                                    <div style={{ flex: 1, height: 1, background: "var(--fl-hairline)" }} />
                                </div>
                            )}

                            <form onSubmit={signInWithEmail} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                                    <label htmlFor="connect-email" style={fieldLabel}>Email</label>
                                    <input id="connect-email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" style={field} />
                                </div>
                                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                                    <label htmlFor="connect-password" style={fieldLabel}>Password</label>
                                    <input id="connect-password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} style={field} />
                                </div>
                                <button type="submit" disabled={busy} className="fl-btn fl-btn-soft" style={{ ...wideButton, marginTop: 4 }}>Sign in with email</button>
                            </form>

                            {notice && <p role="alert" style={{ ...smallText, color: "var(--fl-danger)" }}>{notice}</p>}
                            <p style={smallText}>Forgot your password? Reset it in the Flav app.{(hasApple || hasGoogle) && ` New to Flav? Use ${hasApple && hasGoogle ? "Apple or Google" : hasApple ? "Apple" : "Google"} above.`}</p>
                        </div>
                        <p style={{ ...smallText, fontSize: 12, lineHeight: "16px", padding: "0 4px" }}>
                            By continuing you agree to the <Link className="fl-link" href="/terms">Terms</Link> and <Link className="fl-link" href="/privacy">Privacy Policy</Link>.
                        </p>
                    </>
                )}

                {shown.kind === "confirm_account" && (
                    <div className="fl-card" style={card}>
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                            <h1 className="fl-heading">Connect this account?</h1>
                            <p style={bodyText}>ChatGPT wants to connect to your cookbook. You&apos;re already signed in here.</p>
                        </div>
                        <div style={infoBox}>
                            <div style={infoLabel}>Signed in as</div>
                            <div style={infoValue}>{shown.email ?? (shown.provider ? `Signed in with ${PROVIDER_NAME[shown.provider]}` : "A Flav account")}</div>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                            <button type="button" disabled={busy} className="fl-btn fl-btn-ink" style={wideButton} onClick={() => void continueAsSignedIn()}>Continue</button>
                            <button type="button" disabled={busy} className="fl-btn fl-btn-soft" style={wideButton} onClick={() => void switchAccount()}>Not you? Switch account</button>
                        </div>
                    </div>
                )}

                {shown.kind === "expired" && (
                    <div className="fl-card" style={card}>
                        <h1 className="fl-heading">This request timed out</h1>
                        <p style={bodyText} role="alert">Connection requests last 10 minutes and work once. Go back to ChatGPT and connect Flav again.</p>
                        <p style={smallText}>You can close this page.</p>
                    </div>
                )}

                {shown.kind === "new_account" && (
                    <>
                        <div className="fl-card" style={card}>
                            <h1 className="fl-heading">No Flav cookbook for this sign-in yet</h1>
                            <div style={infoBox}>
                                <div style={infoLabel}>Signed in with {PROVIDER_NAME[shown.provider]}</div>
                                {shown.email && <div style={infoValue}>{shown.email}</div>}
                            </div>
                            <p style={bodyText}>Already use Flav? You probably signed in a different way in the app. Try that one so ChatGPT connects to the cookbook you already have.</p>
                            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                <button type="button" disabled={busy} className="fl-btn fl-btn-ink" style={wideButton} onClick={() => void createCookbook()}>Create a new cookbook</button>
                                <button type="button" disabled={busy} className="fl-btn fl-btn-soft" style={wideButton} onClick={() => void switchAccount()}>Try a different sign-in</button>
                            </div>
                            <p style={smallText}>A new cookbook is a free Flav account. Get the app later and sign in the same way to find what you saved from ChatGPT.</p>
                        </div>
                        <p style={{ ...smallText, fontSize: 12, lineHeight: "16px", padding: "0 4px" }}>
                            By creating a cookbook you agree to the <Link className="fl-link" href="/terms">Terms</Link> and <Link className="fl-link" href="/privacy">Privacy Policy</Link>.
                        </p>
                    </>
                )}

                {shown.kind === "allow" && (
                    <>
                        <div className="fl-card" style={card}>
                            <h1 className="fl-heading">Connect ChatGPT to Flav</h1>
                            <div style={infoBox}>
                                <div style={infoLabel}>Your cookbook</div>
                                <div style={infoValue}>{shown.email ?? `Signed in with ${PROVIDER_NAME[shown.provider]}`}</div>
                                {shown.recipes !== null && (
                                    <div style={{ fontSize: 14, lineHeight: "20px", color: "var(--fl-ink-2)" }}>
                                        {shown.recipes} {shown.recipes === 1 ? "recipe" : "recipes"}
                                    </div>
                                )}
                                <div style={{ marginTop: 4 }}>
                                    <button type="button" disabled={busy} style={linkButton} onClick={() => void switchAccount()}>Not you? Switch account</button>
                                </div>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column" }}>
                                <p style={{ ...bodyText, paddingBottom: 8 }}>If you allow it, ChatGPT can:</p>
                                <div className="fl-rows" style={{ borderTop: "1px solid var(--fl-hairline)", borderBottom: "1px solid var(--fl-hairline)" }}>
                                    <Row allowed>Search and open the recipes in your cookbook</Row>
                                    <Row allowed>Save new recipes to your cookbook, as private</Row>
                                    <Row allowed={false}>It never sees your password</Row>
                                </div>
                            </div>
                            <p style={smallText}>On the free plan, saves from ChatGPT count toward your {FLAV.freeImportsPerMonth} a month.</p>
                            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                <button type="button" disabled={busy} className="fl-btn fl-btn-ink" style={wideButton} onClick={() => void decide(true)}>Allow</button>
                                <button type="button" disabled={busy} className="fl-btn fl-btn-soft" style={wideButton} onClick={() => void decide(false)}>Cancel</button>
                            </div>
                        </div>
                        <p style={{ ...smallText, fontSize: 12, lineHeight: "16px", padding: "0 4px" }}>You can disconnect at any time from ChatGPT&apos;s settings.</p>
                    </>
                )}

                {shown.kind === "other_app" && (
                    <>
                        <div className="fl-card" style={card}>
                            <h1 className="fl-heading">This app can&apos;t connect to Flav</h1>
                            <p style={bodyText}>Flav only connects to ChatGPT right now. This request came from somewhere else, so nothing was shared and you are not signed in to it.</p>
                            <div style={infoBox}>
                                <div style={infoLabel}>Who asked</div>
                                <div style={infoValue}>{shown.name}</div>
                                <div style={{ fontSize: 14, lineHeight: "20px", color: "var(--fl-ink-2)", overflowWrap: "anywhere" }}>Would have sent you to {shown.host}</div>
                            </div>
                            <p style={bodyText}>If you didn&apos;t start this yourself, close this page.</p>
                            <Link className="fl-btn fl-btn-ink" style={wideButton} href="/">Go to flav.app</Link>
                        </div>
                        <p style={{ ...smallText, fontSize: 12, lineHeight: "16px", padding: "0 4px" }}>
                            Questions? <a className="fl-link" href={`mailto:${FLAV.supportEmail}`}>{FLAV.supportEmail}</a>
                        </p>
                    </>
                )}

                {shown.kind === "error" && (
                    <div className="fl-card" style={card}>
                        <h1 className="fl-heading">That didn&apos;t work</h1>
                        <p style={bodyText} role="alert">{shown.message}</p>
                        <button type="button" disabled={busy} className="fl-btn fl-btn-soft" style={wideButton} onClick={() => void switchAccount()}>Sign out and try again</button>
                    </div>
                )}

                {project?.isTest && (
                    <p style={{ ...smallText, fontSize: 12, lineHeight: "16px", padding: "0 4px" }}>Test page. It talks to a test project, not to real Flav accounts.</p>
                )}
            </div>
        </main>
    );
}
