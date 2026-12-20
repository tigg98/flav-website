import type { Metadata } from "next";

export function kitchenMetadata(path: string, title: string, description: string): Metadata {
    return {
        title, description,
        alternates: { canonical: path },
        openGraph: { title, description, url: path, siteName: "Flav", type: path.startsWith("/cook/") ? "article" : "website" },
        twitter: { title, description, card: "summary" },
    };
}
