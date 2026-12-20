import Link from "next/link";
import { dinners } from "@/lib/dinners";
import { kitchenMetadata } from "@/lib/kitchen-metadata";

export const metadata = kitchenMetadata("/cook", "Quick dinners for two in 20 minutes or less",
    "Choose a no-cook tuna bowl, smoky chicken and chickpeas or ginger tofu rice. Get exact quantities, save to Flav or adjust the recipe in ChatGPT.");

export default function QuickDinners() {
    return <main className="mx-auto flex max-w-2xl flex-col gap-5 px-6 py-12">
        <p className="fl-eyebrow">Flav kitchen · Serves two</p>
        <h1 className="fl-title">Dinner in 20 minutes or less</h1>
        <p>Pick a dish to see the ingredients and steps. Save it on iPhone or adapt it in ChatGPT.</p>
        {[...dinners].sort((a, b) => a.minutes - b.minutes).map(d => (
            <Link key={d.slug} href={"/cook/" + d.slug} className="fl-card flex flex-col gap-2 p-6">
                <span className="fl-eyebrow">{d.minutes} minutes · {d.method}</span>
                <h2 className="text-xl font-bold">{d.title} →</h2>
                <p>{d.description}</p>
            </Link>
        ))}
        <Link href="/chatgpt" className="fl-link">How to save recipes from ChatGPT</Link>
    </main>;
}
