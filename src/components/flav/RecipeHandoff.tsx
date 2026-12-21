"use client";
import { useState } from "react";
import { appStoreUrl } from "@/lib/flav-config";
import { posthog } from "@/lib/analytics/posthog";

export function RecipeHandoff({url, campaign, title}: {url: string; campaign: string; title?: string}) {
    const [status,setStatus] = useState<"idle"|"copied"|"manual"|"shared">("idle");
    const pilot = ["web-lemon-tuna", "web-ginger-tofu", "web-smoky-chickpeas"].includes(campaign);
    function track(action: string) {
        if (posthog.__loaded) posthog.capture("recipe_handoff", { action, campaign });
    }
    async function copy() {
        try {
            await navigator.clipboard.writeText(url);
            setStatus("copied");
            track("copied");
        } catch { setStatus("manual"); }
    }
    async function share() {
        setStatus("idle");
        if (!navigator.share) return copy();
        try {
            await navigator.share({ title, url });
            setStatus("shared");
            track("share_sheet");
        } catch (err) {
            if (err instanceof Error && err.name === "AbortError") return;
            await copy();
        }
    }
    return <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-3">
            <a className="fl-btn fl-btn-ink" href={"flav://import?url=" + encodeURIComponent(url)}
               onClick={() => track("open_requested")}>{pilot ? "Open in Flav" : "Save in Flav"}</a>
            {title && <button className="fl-btn fl-btn-soft" type="button" onClick={share}>Share recipe</button>}
            <button className="fl-link min-h-11" type="button" onClick={copy}>Copy recipe link</button>
        </div>
        <p role="status">{status === "copied" && "Recipe link copied. "}
            {status === "shared" && "Share sheet opened. "}
            {pilot ? <>{status === "copied" ? "Paste it into Flav to import." : "New to Flav? Copy the link and paste it into Flav after installing."}</> :
                <>On iPhone? Copy the link, <a className="fl-link" href={appStoreUrl(campaign)} onClick={() => track("store")}>get Flav for iPhone</a> and paste it to import.</>}
        </p>
        {pilot && <a className="fl-btn fl-btn-soft" href={appStoreUrl(campaign + "-b")}
            onClick={() => track("store")}>Get Flav for iPhone</a>}
        {status === "manual" && <input readOnly aria-label="Select and copy the recipe link" value={url} onFocus={e => e.target.select()} />}
    </div>;
}
