import Link from "next/link";
import Image from "next/image";
import { ChatGPTPrompt } from "@/components/flav/ChatGPTPrompt";
import { appStoreUrl } from "@/lib/flav-config";
import { kitchenMetadata } from "@/lib/kitchen-metadata";
import { pairs } from "./pairs";

export const metadata = kitchenMetadata("/chatgpt/meal-plan",
    "ChatGPT meal plan for two with a grocery list",
    "Choose two quick dinners, check off a combined grocery list and copy a prompt to adapt both recipes in ChatGPT. No sign-in needed for the lists.");

export default function MealPlan() {
    return <div className="mx-auto flex max-w-2xl flex-col gap-5 px-5 py-10">
        <p className="fl-eyebrow"><Link href="/chatgpt" className="fl-link">Flav in ChatGPT</Link> · Serves two</p>
        <h1 className="fl-title">Two nights of dinner, one grocery list</h1>
        <p>Pick a pair and check off what you already have. Want to make a swap? Copy the prompt under the list into ChatGPT. You can use all three lists without signing in.</p>
        <p className="text-sm">Checkmarks stay on this page and reset on reload. The prompt contains only the original recipes and instructions.</p>
        {pairs.map(({ name, hint, meals, groups, prompt }, i) =>
            <details key={name} open={i === 0} className="fl-card p-4 sm:p-6">
                <summary className="cursor-pointer py-2 text-xl font-bold">{name}</summary>
                <p className="my-3">{hint}</p>
                <div className="grid grid-cols-2 gap-3">
                    {meals.map((meal, index) => <Link key={meal.slug} href={"/cook/" + meal.slug}
                        className="flex min-w-0 flex-col gap-2 hover:underline">
                        <Image src={meal.image} alt="" width={1200} height={900} sizes="(max-width: 640px) 43vw, 285px"
                            className="aspect-[4/3] w-full rounded-xl object-cover"/>
                        <span className="text-sm">{index ? "Tomorrow" : "Tonight"} · {meal.minutes} min</span>
                        <span className="font-bold leading-tight">{meal.title} →</span>
                    </Link>)}
                </div>
                <h2 className="mt-6 text-xl font-bold">Grocery list for two</h2>
                {groups.map(({title,items}) => <fieldset key={title} className="my-4">
                    <legend className="fl-eyebrow">{title}</legend>
                    {items.map(item => <label key={item} className="flex min-h-11 cursor-pointer items-center gap-3 py-1">
                        <input type="checkbox" autoComplete="off" className="peer h-5 w-5 shrink-0 accent-current"/>
                        <span className="peer-checked:line-through peer-checked:opacity-60">{item}</span>
                    </label>)}
                </fieldset>)}
                <ChatGPTPrompt source={"plan-" + meals[0].slug} prompt={prompt}/>
            </details>)}
        <section className="fl-card flex flex-col gap-4 p-5">
            <h2 className="text-xl font-bold">Keep the recipes you’ll cook again</h2>
            <p>Open either recipe above to save the original in Flav. If you changed it, <Link className="fl-link inline-block" href="/chatgpt#save-edits">save your edited version</Link> instead.</p>
            <a className="fl-btn fl-btn-ink self-start" href={appStoreUrl("web-gpt-plan")}>Get Flav for iPhone</a>
            <p>For a full week, <Link className="fl-link" href="/pricing">Flav+</Link> lets you plan dinners from your own cookbook and combine their groceries.</p>
        </section>
    </div>;
}
