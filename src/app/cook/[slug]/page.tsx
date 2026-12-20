import Link from "next/link";
import { ChatGPTPrompt } from "@/components/flav/ChatGPTPrompt";
import { kitchenMetadata } from "@/lib/kitchen-metadata";
import { notFound } from "next/navigation";
import { dinners } from "@/lib/dinners";
import { RecipeHandoff } from "@/components/flav/RecipeHandoff";
import { JsonLd } from "@/components/flav/JsonLd";

export const generateStaticParams = () => dinners.map(({slug}) => ({slug}));
type Props = {params: Promise<{slug:string}>};
export async function generateMetadata({params}: Props) {
    const {slug} = await params;
    const d = dinners.find(item => item.slug === slug);
    if (!d) notFound();
    return kitchenMetadata("/cook/" + slug, d.title + " for two in " + d.minutes + " minutes", d.description);
}
export default async function Dinner({params}: Props) {
    const {slug} = await params;
    const d = dinners.find(item=>item.slug===slug);
    if (!d) notFound();
    const url = "https://flav.app/cook/" + slug;
    const prompt = [
        "Adapt this dinner for two. Ask me what I want to change first. Show the revised ingredients and steps before saving. Only save to my Flav cookbook after I confirm.",
        d.title, ...d.ingredients, ...d.steps,
    ].join("\n");
    return <main className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-12">
        <JsonLd data={{
            "@context":"https://schema.org","@type":"Recipe",name:d.title,description:d.description,url,
            author:{"@type":"Organization",name:"Flav",url:"https://flav.app"},
            recipeCategory:"Dinner",recipeYield:"2 servings",totalTime:"PT"+d.minutes+"M",
            // Google needs a photo of the finished dish for recipe results. Set `image` on the
            // dinner in src/lib/dinners.ts (a path under /public) and it is picked up here.
            ...("image" in d && d.image ? {image:["https://flav.app"+d.image]} : {}),
            recipeIngredient:d.ingredients,
            recipeInstructions:d.steps.map((text,i)=>({"@type":"HowToStep",position:i+1,text,url:url+"#step-"+(i+1)})),
        }} />
        <p className="fl-eyebrow"><Link href="/cook" className="fl-link">Quick dinners</Link> · {d.minutes} min · Serves 2</p>
        <h1 className="fl-title">{d.title}</h1>
        <p>{d.description}</p>
        <RecipeHandoff url={url} campaign={"web-" + slug}/>
        <h2 className="text-xl font-bold">Ingredients</h2>
        <ul className="list-disc space-y-2 pl-5">{d.ingredients.map(line=><li key={line}>{line}</li>)}</ul>
        <h2 className="text-xl font-bold">Steps</h2>
        <ol className="list-decimal space-y-4 pl-5">{d.steps.map((line,i)=><li key={line} id={"step-"+(i+1)}>{line}</li>)}</ol>
        <h2 className="text-xl font-bold">Make it your own in ChatGPT</h2>
        <p>Copy the recipe and ask for a swap. <Link href="/chatgpt" className="fl-link">Connect Flav</Link> to save the result.</p>
        <ChatGPTPrompt source={slug} prompt={prompt} />
        <h2 className="text-xl font-bold">More dinners for two</h2>
        {dinners.filter(other => other.slug !== slug).map(other => (
            <Link key={other.slug} className="fl-link" href={"/cook/" + other.slug}>{other.title} · {other.minutes} min</Link>
        ))}
    </main>;
}
