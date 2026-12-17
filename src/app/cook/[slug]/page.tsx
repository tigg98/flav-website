import { notFound } from "next/navigation";
import { dinners } from "@/lib/dinners";
import { RecipeHandoff } from "@/components/flav/RecipeHandoff";
import { JsonLd } from "@/components/flav/JsonLd";

export const generateStaticParams = () => dinners.map(({slug}) => ({slug}));
type Props = {params: Promise<{slug:string}>};
export async function generateMetadata({params}: Props) {
    const {slug} = await params;
    return {title:dinners.find(d=>d.slug===slug)?.title};
}
export default async function Dinner({params}: Props) {
    const {slug} = await params;
    const d = dinners.find(item=>item.slug===slug);
    if (!d) notFound();
    const url = "https://flav.app/cook/" + slug;
    return <main className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-12">
        <JsonLd data={{"@context":"https://schema.org","@type":"Recipe",name:d.title,recipeYield:"2 servings",totalTime:"PT"+d.minutes+"M",recipeIngredient:d.ingredients,recipeInstructions:d.steps.map(text=>({"@type":"HowToStep",text}))}} />
        <p className="fl-eyebrow">Flav kitchen · {d.minutes} min · Serves 2</p>
        <h1 className="fl-title">{d.title}</h1>
        <h2 className="text-xl font-bold">Ingredients</h2>
        <ul className="list-disc space-y-2 pl-5">{d.ingredients.map(line=><li key={line}>{line}</li>)}</ul>
        <h2 className="text-xl font-bold">Steps</h2>
        <ol className="list-decimal space-y-4 pl-5">{d.steps.map(line=><li key={line}>{line}</li>)}</ol>
        <RecipeHandoff url={url} campaign="web-dinners"/>
    </main>;
}
