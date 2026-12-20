import Image from "next/image";
import { notFound } from "next/navigation";
import { dinners } from "@/lib/dinners";
import { RecipeHandoff } from "@/components/flav/RecipeHandoff";
import { JsonLd } from "@/components/flav/JsonLd";

export const generateStaticParams = () => dinners.map(({slug}) => ({slug}));
type Props = {params: Promise<{slug:string}>};
export async function generateMetadata({params}: Props) {
    const {slug} = await params;
    const d = dinners.find(item=>item.slug===slug);
    if (!d) return {};
    const url = "https://flav.app/cook/" + slug;
    const description = describe(d);
    return {
        title: d.title,
        description,
        alternates: { canonical: url },
        openGraph: { type: "article", url, title: d.title, description, images: [{ url: d.image, width: 1200, height: 900, alt: d.title }] },
    };
}
// One plain sentence built from the recipe's own numbers.
function describe(d: (typeof dinners)[number]) {
    return `${d.title}: a ${d.minutes} minute dinner for two with ${d.ingredients.length} ingredients and ${d.steps.length} steps, from the Flav kitchen.`;
}
export default async function Dinner({params}: Props) {
    const {slug} = await params;
    const d = dinners.find(item=>item.slug===slug);
    if (!d) notFound();
    const url = "https://flav.app/cook/" + slug;
    return <main className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-12">
        <JsonLd data={{
            "@context":"https://schema.org","@type":"Recipe",name:d.title,description:describe(d),url,
            author:{"@type":"Organization",name:"Flav",url:"https://flav.app"},
            recipeCategory:"Dinner",recipeYield:"2 servings",totalTime:"PT"+d.minutes+"M",
            // The photos in /public/images/cook are generated illustrations of each dish (1200 x 900).
            image:["https://flav.app"+d.image],
            recipeIngredient:d.ingredients,
            recipeInstructions:d.steps.map((text,i)=>({"@type":"HowToStep",position:i+1,text,url:url+"#step-"+(i+1)})),
        }} />
        <p className="fl-eyebrow">Flav kitchen · {d.minutes} min · Serves 2</p>
        <h1 className="fl-title">{d.title}</h1>
        <Image src={d.image} alt={d.title} width={1200} height={900} priority sizes="(max-width: 672px) 100vw, 624px" className="w-full rounded-2xl" />
        <h2 className="text-xl font-bold">Ingredients</h2>
        <ul className="list-disc space-y-2 pl-5">{d.ingredients.map(line=><li key={line}>{line}</li>)}</ul>
        <h2 className="text-xl font-bold">Steps</h2>
        <ol className="list-decimal space-y-4 pl-5">{d.steps.map((line,i)=><li key={line} id={"step-"+(i+1)}>{line}</li>)}</ol>
        <RecipeHandoff url={url} campaign="web-dinners"/>
    </main>;
}
