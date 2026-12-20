import { appStoreUrl, FLAV } from "@/lib/flav-config";
export const metadata = {
    title: "Save a ChatGPT recipe to Flav",
    description: "How to save a recipe from ChatGPT to your Flav cookbook on iPhone, and what to check if it doesn't show up.",
    alternates: { canonical: "https://flav.app/chatgpt" },
};
export default function ChatGPTGuide() {
    return <main className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-12">
        <p className="fl-eyebrow">Flav in ChatGPT</p>
        <h1 className="fl-title">From a dinner idea to your cookbook</h1>
        <p>Keep the recipe you settled on, including your changes to ingredients and portions.</p>
        <ol className="list-decimal space-y-4 pl-5">
            <li>Open Flav on your iPhone and check your account under You.</li>
            <li>In ChatGPT, find Flav in Apps. If available for your account, connect using the same login as on your iPhone. Review the permissions and choose Allow.</li>
            <li>Once you have a recipe, ask “Save this version to my Flav cookbook.” Each save creates a private copy and uses one of your {FLAV.freeImportsPerMonth} free monthly imports on the free plan.</li>
            <li>Open Cookbook in Flav, select the dish and tap Start cooking. Or use Add to plan to shop for it first.</li>
        </ol>
        <h2 className="text-xl font-bold">Can’t find your recipe?</h2>
        <p>Ask ChatGPT to search your Flav cookbook for the dish before saving again. If it appears there but not on your phone, check that both use the same account. Disconnect Flav in ChatGPT settings and reconnect with the matching login if needed.</p>
        <a className="fl-btn fl-btn-ink self-start" href={appStoreUrl("web-chatgpt")}>Get Flav for iPhone</a>
    </main>;
}
