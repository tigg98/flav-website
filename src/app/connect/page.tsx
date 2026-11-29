import type { Metadata } from "next";
import { ConnectClient } from "./ConnectClient";

// Where someone lands when they connect ChatGPT to Flav. Supabase's sign-in
// server sends them here with ?authorization_id=..., and the page signs them
// in, shows whose cookbook it is, and asks Allow or Cancel.
export const metadata: Metadata = {
    title: { absolute: "Connect ChatGPT to Flav" },
    description: "Sign in and choose whether ChatGPT can save to and search your Flav cookbook.",
    robots: { index: false, follow: false },
};

export default function ConnectPage() {
    return <ConnectClient />;
}
