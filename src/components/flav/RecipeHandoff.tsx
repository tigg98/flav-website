"use client";
import { useState } from "react";
import { appStoreUrl } from "@/lib/flav-config";
import { posthog } from "@/lib/analytics/posthog";

export function RecipeHandoff({url, campaign}: {url: string; campaign: string}) {
    const [status,setStatus] = useState<"idle"|"copied"|"manual">("idle");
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
    return <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-3">
            <a className="fl-btn fl-btn-ink" href={"flav://import?url=" + encodeURIComponent(url)}
               onClick={() => track("open_requested")}>Save in Flav</a>
            <button className="fl-btn fl-btn-soft" type="button" onClick={copy}>Copy recipe link</button>
        </div>
        <p role="status">{status === "copied" && "Link copied. "}
            On iPhone? Copy the link, <a className="fl-link" href={appStoreUrl(campaign)} onClick={() => track("store")}>get Flav for iPhone</a> and paste it to import.
        </p>
        {status === "manual" && <input readOnly aria-label="Select and copy the recipe link" value={url} onFocus={e => e.target.select()} />}
    </div>;
}
