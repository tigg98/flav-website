import Link from "next/link";
import { ChatGPTPrompt } from "@/components/flav/ChatGPTPrompt";
import { appStoreUrl, FLAV } from "@/lib/flav-config";
import { kitchenMetadata } from "@/lib/kitchen-metadata";

export const metadata = kitchenMetadata("/chatgpt", "How to save ChatGPT recipes to your iPhone",
    "Connect Flav in ChatGPT, save a recipe with your edits to a private cookbook and find it again on your iPhone. Try a ready-made prompt.");

export default function ChatGPTGuide() {
    return <main className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-12">
        <p className="fl-eyebrow">Flav in ChatGPT</p>
        <h1 className="fl-title">Save a ChatGPT recipe to your iPhone</h1>
        <p>Keep the version you settled on, including the ingredient swaps and serving size. Open it later in Flav for step-by-step cooking.</p>
        <ol className="list-decimal space-y-3 pl-5">
            <li><a className="fl-link" href={appStoreUrl("web-chatgpt")}>Get Flav for iPhone</a> and sign in. Check your account under You.</li>
            <li>In ChatGPT, open Apps and look for Flav. If available, connect with that same account and review the permissions.</li>
            <li>In the conversation with your recipe, send the prompt below. Each save makes a new private copy and counts toward the {FLAV.freeImportsPerMonth} monthly imports on the free plan.</li>
        </ol>
        <ChatGPTPrompt source="existing" prompt="Save the latest version of this recipe to my Flav cookbook. Keep the serving size, ingredient amounts and all the steps we agreed on." />
        <h2 className="text-xl font-bold">Starting with an empty chat?</h2>
        <p>Pick a <Link className="fl-link" href="/cook">quick dinner for two</Link> and copy its prompt to adjust the recipe before saving. You can also open the recipe directly in Flav.</p>
        <h2 className="text-xl font-bold">Where did my recipe go?</h2>
        <p>Open Cookbook in Flav and pull down to refresh. Tap your dish to start cooking. If you don’t see it, ask ChatGPT to search your Flav cookbook for the title before saving again.</p>
        <p>If ChatGPT finds it, make sure both apps use the same Flav account. Reconnect Flav in ChatGPT with the matching login if needed.</p>
    </main>;
}
