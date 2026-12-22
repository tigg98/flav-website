import Link from "next/link";
import Image from "next/image";
import { dinners } from "@/lib/dinners";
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
        <p>Starting from scratch? <Link className="fl-link" href="/chatgpt/meal-plan">Pick two dinners with a grocery list and a ChatGPT prompt</Link>.</p>
        <h2 id="save-edits" className="scroll-mt-24 text-xl font-bold">How to save your edited recipe</h2>
        <ol className="list-decimal space-y-3 pl-5">
            <li><a className="fl-link" href={appStoreUrl("web-chatgpt")}>Get Flav for iPhone</a> and sign in. Check your account under You.</li>
            <li>In ChatGPT, open Apps and look for Flav. If available, connect with that same account and review the permissions.</li>
            <li>In the conversation with your recipe, send the prompt below. Each save makes a new private copy and counts toward the {FLAV.freeImportsPerMonth} monthly imports on the free plan.</li>
        </ol>
        <details className="fl-card p-4">
            <summary className="cursor-pointer font-bold">Can’t find Flav in ChatGPT Apps?</summary>
            <p className="mt-3">Ask ChatGPT to show the final recipe with servings, ingredient amounts and numbered steps. In Flav on iPhone, tap Add → Write it down. Enter the recipe, check the amounts and tap Save to cookbook. You can do this without connecting ChatGPT.</p>
        </details>
        <ChatGPTPrompt source="existing" prompt="Save the latest version of this recipe to my Flav cookbook. Keep the serving size, ingredient amounts and all the steps we agreed on." />
        <section className="flex flex-col gap-4" aria-labelledby="two-dinners">
            <h2 id="two-dinners" className="text-xl font-bold">Two dinners, one wedge of Parmesan</h2>
            <p>Make soup tonight. Use the same garlic, broth and Parmesan for lemony butter beans tomorrow. Each dinner serves two in 15 minutes.</p>
            <div className="grid gap-4 sm:grid-cols-2">
                {["tomato-tortellini", "lemon-kale-beans"].map((slug, index) => {
                    const dish = dinners.find(d => d.slug === slug);
                    if (!dish) throw new Error("Missing guide recipe " + slug);
                    return <Link key={slug} href={"/cook/" + slug} className="fl-card overflow-hidden hover:underline">
                        <Image src={dish.image} alt="" width={1200} height={900} sizes="(max-width: 640px) 100vw, 304px" className="w-full" />
                        <div className="p-4">
                            <span className="fl-eyebrow">{index === 0 ? "Tonight" : "Tomorrow"} · {dish.method}</span>
                            <h3 className="font-bold">{dish.title} →</h3>
                        </div>
                    </Link>;
                })}
            </div>
            <p>Open a recipe and copy its prompt to ask ChatGPT for a swap. If Flav isn’t in your ChatGPT apps, open the original recipe directly in Flav on your iPhone.</p>
            <p>Save both within your free monthly limit. With <Link className="fl-link" href="/pricing">Flav+</Link>, you can plan both nights and combine the groceries into one list.</p>
            <Link className="fl-link" href="/cook">Browse more quick dinners for two</Link>
        </section>
        <h2 className="text-xl font-bold">Where did my recipe go?</h2>
        <p>Open Cookbook in Flav and pull down to refresh. Tap your dish to start cooking. If you don’t see it, ask ChatGPT to search your Flav cookbook for the title before saving again.</p>
        <p>If ChatGPT finds it, make sure both apps use the same Flav account. Reconnect Flav in ChatGPT with the matching login if needed.</p>
    </main>;
}
