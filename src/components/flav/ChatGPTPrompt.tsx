"use client";

import { useState } from "react";
import { posthog } from "@/lib/analytics/posthog";

export function ChatGPTPrompt({ prompt, source }: { prompt: string; source: string }) {
    const [status, setStatus] = useState<"ready" | "copied" | "manual">("ready");
    function track(action: string) {
        if (posthog.__loaded) posthog.capture("chatgpt_handoff", { action, source });
    }
    async function copy() {
        try {
            await navigator.clipboard.writeText(prompt);
            setStatus("copied");
            track("copy");
        } catch {
            setStatus("manual");
        }
    }
    return <section className="fl-card flex flex-col gap-4 p-5">
        <h2 className="fl-eyebrow">Paste into ChatGPT</h2>
        <textarea className="w-full resize-y rounded-xl bg-[var(--fl-surface-2)] p-3 leading-6"
            aria-label="Recipe prompt for ChatGPT" rows={5} readOnly value={prompt} onFocus={e => e.currentTarget.select()} />
        <div className="flex flex-wrap gap-3">
            <button type="button" className="fl-btn fl-btn-ink" onClick={copy}>
                {status === "copied" ? "Copied" : "Copy prompt"}
            </button>
            <a className="fl-btn fl-btn-soft" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer"
                onClick={() => track("open")}>Open ChatGPT ↗</a>
        </div>
        <p role="status" className="text-sm">
            {status === "manual" ? "Select and copy the text above, then paste it into ChatGPT."
                : status === "copied" ? "Paste in ChatGPT and send when ready. Check for confirmation before sending again."
                : "Copying the prompt won’t save anything."}
        </p>
    </section>;
}
