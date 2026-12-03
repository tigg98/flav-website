// Settings for /connect, the page where someone links ChatGPT to their Flav
// cookbook. Everything here is public by design: a project address, a
// publishable key and two client ids. No secret belongs in this file.

// The throwaway project the connect flow is tested against (flav-mcp-test).
// It is only ever used on a preview or local address, never on flav.app.
// Delete this block when the test project is deleted.
const TEST_PROJECT = {
    url: "https://zvabrcibqydshfgwiulu.supabase.co",
    key: "sb_publishable_uFiP_78cal2m8uOqleqRNA_z_baudPP",
};

// Sign-in ids used on a preview or local address when no setting overrides
// them. Both are public identifiers. An empty one hides its button.
const TEST_APPLE_SERVICES_ID = "com.flav.app.web";
const TEST_GOOGLE_WEB_CLIENT_ID = "";

// The Services ID for Sign in with Apple on flav.app (Apple Developer, created
// Nov 29). Grouped with the app, so the web sign-in reaches the same account.
// A setting overrides it.
const LIVE_APPLE_SERVICES_ID = "com.flav.app.web";

// The Google web client for flav.app (Google Cloud project "Food app", created
// Dec 2). Google gives a person the same id in every client, so this reaches the
// same account the app's iOS client does. Its only allowed origin is
// https://flav.app, so previews keep Google off.
const LIVE_GOOGLE_WEB_CLIENT_ID = "877005061654-v8j1762846rib22mppv7nrnr8st44urn.apps.googleusercontent.com";

export function isTestHost(hostname: string): boolean {
    return hostname === "localhost" || hostname === "127.0.0.1" || hostname.endsWith(".vercel.app");
}

export type ConnectProject = {
    url: string;
    key: string;
    isTest: boolean;
    /** Apple Services ID for Sign in with Apple on the web. Empty hides the button. */
    appleServicesId: string;
    /** Google web client id for Sign in with Google. Empty hides the button. */
    googleWebClientId: string;
};

/** Which Supabase project this address talks to. flav.app always gets the live one. */
export function projectFor(hostname: string): ConnectProject {
    const appleFromSettings = process.env.NEXT_PUBLIC_APPLE_SERVICES_ID ?? "";
    const googleFromSettings = process.env.NEXT_PUBLIC_GOOGLE_WEB_CLIENT_ID ?? "";
    if (isTestHost(hostname)) {
        return {
            ...TEST_PROJECT,
            isTest: true,
            appleServicesId: appleFromSettings || TEST_APPLE_SERVICES_ID,
            googleWebClientId: googleFromSettings || TEST_GOOGLE_WEB_CLIENT_ID,
        };
    }
    // On flav.app: the live project. A button shows only when its id is known.
    return {
        url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
        key: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
        isTest: false,
        appleServicesId: appleFromSettings || LIVE_APPLE_SERVICES_ID,
        googleWebClientId: googleFromSettings || LIVE_GOOGLE_WEB_CLIENT_ID,
    };
}

// Anyone can register an app with the sign-in server, so the page only goes
// ahead when the app would send the person back to one of these hosts. The
// redirect address comes from the server, not from the app's own claims.
// ChatGPT registers as https://chatgpt.com/connector/oauth/<id>.
export const ALLOWED_REDIRECT_HOSTS = ["chatgpt.com"];

export function isAllowedRedirect(redirectUri: string | undefined): boolean {
    if (!redirectUri) return false;
    try {
        const url = new URL(redirectUri);
        return url.protocol === "https:" && ALLOWED_REDIRECT_HOSTS.includes(url.hostname);
    } catch {
        return false;
    }
}

export function hostOf(redirectUri: string | undefined): string {
    if (!redirectUri) return "an unknown address";
    try {
        return new URL(redirectUri).hostname;
    } catch {
        return "an unknown address";
    }
}
