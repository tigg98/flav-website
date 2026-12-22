import { dinners } from "@/lib/dinners";

type Merge = [string, string, string];

function pair(name: string, hint: string, slugA: string, slugB: string, merges: Merge[]) {
    const meals = [slugA, slugB].map(slug => {
        const dish = dinners.find(d => d.slug === slug);
        if (!dish) throw new Error("Missing dinner " + slug);
        return dish;
    });
    const remaining = meals.map(meal => [...meal.ingredients]);
    const shared = merges.map(([a, b, total]) => {
        [a, b].forEach((amount, i) => {
            const index = remaining[i].indexOf(amount);
            if (index < 0) throw new Error("Recheck grocery total for " + amount);
            remaining[i].splice(index, 1);
        });
        return total;
    });
    const groups = [shared, ...remaining].map((items, i) => ({
        title: ["For both nights", "For tonight", "For tomorrow"][i], items,
    }));
    const prompt = [
        "Help me adapt these two dinners for two people. Ask what I already have and what I want to swap. Wait for my answer.",
        "Then show both recipes with updated amounts and numbered steps. Give me a single grocery list, combining shared ingredients and marking what I have. Flag anything you are unsure about. Do not save anything.",
        ...meals.map(d => [d.title, "https://flav.app/cook/" + d.slug, ...d.ingredients, ...d.steps].join("\n")),
    ].join("\n\n");
    return {name, hint, meals, groups, prompt};
}

export const pairs = [
    pair("A pint of tomatoes each night", "Buy two pints of cherry tomatoes. Crisp the gnocchi in a skillet tonight and let capers season tomorrow’s pasta.",
        "tomato-ricotta-gnocchi","caper-tomato-spaghetti",[
            ["1 pint cherry tomatoes, halved","1 pint cherry tomatoes, halved","2 pints cherry tomatoes"],
            ["1 garlic clove, grated","2 garlic cloves, sliced","3 garlic cloves"],
            ["1 tbsp olive oil","2 tbsp olive oil","3 tbsp olive oil"],
        ]),
    pair("Two 15-minute dinners", "Use a cup of broth for the couscous. The soup takes another cup and a half, so one quart covers both.",
        "garlic-broccoli-couscous","roasted-pepper-white-bean-soup",[
            ["1 cup vegetable broth","1½ cups vegetable broth","2½ cups vegetable broth"],
            ["2 garlic cloves, minced","1 garlic clove, minced","3 garlic cloves"],
            ["1 tbsp olive oil","1 tbsp olive oil","2 tbsp olive oil"],
        ]),
    pair("Soba tonight, tofu tomorrow", "Start with crunchy cabbage and cold noodles. Tomorrow, use the same soy sauce and rice vinegar to dress silken tofu.",
        "sesame-soba-slaw","chili-crisp-tofu",[
            ["1 tbsp soy sauce","1 tbsp soy sauce","2 tbsp soy sauce"],
            ["2 tbsp rice vinegar","2 tsp rice vinegar","2 tbsp + 2 tsp rice vinegar"],
        ]),
];
