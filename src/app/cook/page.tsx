import Link from "next/link";
import Image from "next/image";
import { dinners } from "@/lib/dinners";
import { JsonLd } from "@/components/flav/JsonLd";
import { kitchenMetadata } from "@/lib/kitchen-metadata";

const sorted = [...dinners].sort((a, b) => a.minutes - b.minutes);
const groups = [...new Set(sorted.map(d => d.minutes))];
export const metadata = kitchenMetadata("/cook", dinners.length + " quick dinners for two in 20 minutes or less",
    "Browse 10, 15 and 20-minute dinners for two. Choose no-cook wraps, one-pan meals or quick noodles and share the recipe without signing in.");

export default function QuickDinners() {
    return <main className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12">
        <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList",
            name: "Quick dinners for two",
            itemListElement: sorted.map((d, i) => ({ "@type": "ListItem", position: i + 1, url: "https://flav.app/cook/" + d.slug }))
        }} />
        <header className="flex max-w-2xl flex-col gap-4">
            <p className="fl-eyebrow">Flav kitchen · {sorted.length} recipes</p>
            <h1 className="fl-title">Quick dinners for two</h1>
            <p>How long until dinner? Pick a time, then send a recipe to your dinner partner or save it in Flav.</p>
            <nav aria-label="Jump to cooking time" className="flex flex-wrap gap-2">
                {groups.map(time => <a key={time} className="fl-btn fl-btn-sm fl-btn-ink" href={"#minutes-" + time}>{time} min</a>)}
            </nav>
            <Link href="/chatgpt" className="fl-link">How to save recipes from ChatGPT</Link>
        </header>
        {groups.map(time => <section key={time} id={"minutes-" + time} className="scroll-mt-28">
            <h2 className="mb-5 text-2xl font-bold">{time}-minute dinners</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {sorted.filter(d => d.minutes === time).map(d => (
                    <Link key={d.slug} href={"/cook/" + d.slug} className="fl-card overflow-hidden hover:underline">
                        <Image src={d.image} alt="" width={1200} height={900} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px" className="w-full" />
                        <div className="flex flex-col gap-2 p-5">
                            <span className="fl-eyebrow">{d.method} · {d.ingredients.length} ingredients</span>
                            <h3 className="text-xl font-bold">{d.title} →</h3>
                            <p>{d.description}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </section>)}
    </main>;
}
