"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { initPostHog, trackPageView } from "@/lib/analytics/posthog";

function PostHogPageTracker() {
    const pathname = usePathname();


    React.useEffect(() => {
        initPostHog();
    }, []);

    React.useEffect(() => {
        if (pathname) {
            trackPageView(pathname);
        }
    }, [pathname]);

    return null;
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
    return (
        <>
            <React.Suspense fallback={null}>
                <PostHogPageTracker />
            </React.Suspense>
            {children}
        </>
    );
}
