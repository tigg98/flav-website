/**
 * Data for the compare pages.
 *
 * Flav statements come only from the fact files: public/llms.txt, docs/TRY.md
 * and src/lib/flav-config.ts. Change those first, then this file.
 *
 * Competitor statements were checked on 2026-11-28 against the competitor's own
 * website or US App Store listing. The source URL sits in a comment beside each
 * one. If a statement could not be confirmed there it was removed, so some
 * competitors have few rows or none. Prices are US prices on that date.
 */

/** Shown on the page next to the comparison table. Update it when the sources are checked again. */
export const CHECKED_ON = "November 28, 2026";

/**
 * Feature-by-feature grid values.
 * `true` renders a check, `false` renders a cross, a string renders as text.
 * A competitor leaves a key out when nothing could be confirmed, and the page drops that row.
 */
export interface FeatureGrid {
    videoImport: boolean | string;
    cookMode: boolean | string;
    mealPlanning: boolean | string;
    price: string;
}

export interface CompetitorData {
    id: string;
    name: string;
    website: string;
    title: string;
    description: string;
    vsText: string;
    pros: string[];
    cons: string[];
    flavAdvantages: string[];
    features: Partial<FeatureGrid>;
    faq: { question: string; answer: string }[];
}

/** Flav's column in every comparison table. */
export const flavFeatures: FeatureGrid = {
    videoImport: "TikTok links and recipe web pages you save. Instagram links are not supported yet.",
    cookMode: "Cook Mode: one step at a time with timers, on the Lock Screen and Apple Watch",
    mealPlanning: "A meal plan and a grocery list built from a recipe's ingredients. AI meal planning with Flav+.",
    price: "Free (10 AI imports/mo); Flav+ $4.99/mo, $29.99/yr or $59.99 once",
};

/* What Flav does, reused across pages so the wording stays the same as the fact files. */
const FLAV_IN_ONE_LINE =
    "Flav is an iPhone app that saves the recipes you find on TikTok and recipe web pages, then walks you through them in Cook Mode.";
const FLAV_IMPORT = "Saves recipes from TikTok links and recipe web pages";
const FLAV_RECIPE = "Each recipe is saved with the title, ingredients with quantities and steps in order";
const FLAV_COOK = "Cook Mode goes one step at a time with timers, on the Lock Screen and Apple Watch";
const FLAV_PLAN = "A meal plan, a grocery list built from a recipe's ingredients, and household sharing";
const FLAV_FREE = "Free plan with 10 AI imports a month, plus the cookbook, Cook Mode and grocery list";
const FLAV_PRIVATE = "Imports are private by default";
const FLAV_SPOKEN = "When a TikTok has captions but no written recipe, Flav+ writes the recipe from what is said";

const FAQ_IS_FLAV_FREE = {
    question: "Is Flav free?",
    answer: "Flav has a free plan with 10 AI imports a month, plus the cookbook, Cook Mode and grocery list. Flav+ has no import limit and adds video reads and AI meal planning. It costs $4.99 a month, $29.99 a year or $59.99 once, at US App Store prices.",
};
const FAQ_ANDROID = {
    question: "Does Flav work on Android?",
    answer: "No. Flav is iPhone only.",
};
const FAQ_COOK_MODE = {
    question: "How does Flav's Cook Mode work?",
    answer: "Cook Mode shows one step at a time with timers. It also runs as a Lock Screen Live Activity and on Apple Watch.",
};
const FAQ_VIDEO = {
    question: "Does Flav watch the video?",
    answer: "No. Flav reads the video's caption and page. If the recipe is not written in the caption and the TikTok has captions, Flav+ writes the recipe from what is said in the video, and free accounts get one of these video reads. On-screen text and videos with no speech are not read.",
};
const FAQ_IMPORT_TIME = {
    question: "How long does an import take in Flav?",
    answer: "Flav reads the video's caption and page. An import usually takes a few seconds, and a long caption can take about 15 seconds.",
};
const FAQ_WHAT_FLAV_SAVES = {
    question: "What does Flav save from a recipe?",
    answer: "Flav saves recipes from TikTok and recipe web pages to a private cookbook: the title, ingredients with quantities and steps in order. For a video it keeps the video link too.",
};

export const competitors: Record<string, CompetitorData> = {
    "mob-kitchen": {
        id: "mob-kitchen",
        // Source: https://apps.apple.com/us/app/mob-meal-planner-and-recipes/id6670216494 (listed as "Mob: Meal Planner and Recipes")
        name: "Mob",
        website: "mob.co.uk",
        title: "Flav vs Mob: Which Cooking App is Better in 2026?",
        description:
            "Compare Flav and Mob. Mob has its own chef tested recipes and weekly meal plans. Flav saves the recipes you find on TikTok and recipe web pages on iPhone.",
        // Source: https://apps.apple.com/us/app/mob-meal-planner-and-recipes/id6670216494
        vsText: `Mob is a recipe and meal planning app with its own recipes from in house chefs. ${FLAV_IN_ONE_LINE}`,
        features: {
            // Source: https://apps.apple.com/us/app/mob-meal-planner-and-recipes/id6670216494
            videoImport: "Its own recipes, with new ones every week from in house chefs",
            // Source: https://apps.apple.com/us/app/mob-meal-planner-and-recipes/id6670216494
            cookMode: "Recipes shown step by step, with the screen kept awake",
            // Source: https://apps.apple.com/us/app/mob-meal-planner-and-recipes/id6670216494
            mealPlanning: "Weekly meal plans, plus a shopping list grouped by supermarket aisle",
            // Source: https://apps.apple.com/us/app/mob-meal-planner-and-recipes/id6670216494 (In-App Purchases)
            price: "Free to download; Mob Premium $9.99/mo or $59.99/yr, with a 7 day free trial",
        },
        pros: [
            // Source: https://apps.apple.com/us/app/mob-meal-planner-and-recipes/id6670216494
            "Chef tested recipes, with new ones every week",
            // Source: https://apps.apple.com/us/app/mob-meal-planner-and-recipes/id6670216494
            "Weekly meal plans, with the shopping list grouped by supermarket aisle",
            // Source: https://apps.apple.com/us/app/mob-meal-planner-and-recipes/id6670216494
            "Every recipe shows its nutrition and macros",
        ],
        cons: [
            // Source: https://apps.apple.com/us/app/mob-meal-planner-and-recipes/id6670216494
            "Full access to the recipe library is part of Mob Premium",
        ],
        flavAdvantages: [FLAV_IMPORT, FLAV_COOK, FLAV_PLAN, FLAV_FREE],
        faq: [
            {
                question: "How is Flav different from Mob?",
                // Source for the Mob half: https://apps.apple.com/us/app/mob-meal-planner-and-recipes/id6670216494
                answer: "Mob gives you its own recipes, written by its in house chefs, with weekly meal plans and a shopping list. Flav saves the recipes you find yourself, from TikTok links and recipe web pages, to a private cookbook, then walks you through them in Cook Mode.",
            },
            FAQ_IS_FLAV_FREE,
        ],
    },
    "tasty": {
        id: "tasty",
        name: "Tasty",
        website: "tasty.co",
        title: "Flav vs Tasty: Recipe App Comparison 2026",
        description:
            "Compare Flav and Tasty. Tasty has a library of over 10,000 recipes with video. Flav saves the recipes you find on TikTok and recipe web pages on iPhone.",
        // Source: https://apps.apple.com/us/app/tasty-recipes-cooking-videos/id1217456898
        vsText: `Tasty is BuzzFeed's recipe app, with a library of over 10,000 recipes with video. ${FLAV_IN_ONE_LINE}`,
        features: {
            // Source: https://apps.apple.com/us/app/tasty-recipes-cooking-videos/id1217456898
            videoImport: "A library of over 10,000 recipes with video",
            // Source: https://apps.apple.com/us/app/tasty-recipes-cooking-videos/id1217456898
            cookMode: "Step by step cooking mode",
            // Source: https://apps.apple.com/us/app/tasty-recipes-cooking-videos/id1217456898
            mealPlanning: "Recipes you can shop, with Walmart delivery or pickup",
            // Source: https://apps.apple.com/us/app/tasty-recipes-cooking-videos/id1217456898 (In-App Purchases)
            price: "Free to download; Tasty+ $3.99/mo or $34.99/yr",
        },
        pros: [
            // Source: https://apps.apple.com/us/app/tasty-recipes-cooking-videos/id1217456898
            "Over 10,000 recipes with video",
            // Source: https://apps.apple.com/us/app/tasty-recipes-cooking-videos/id1217456898
            "Every recipe carries tips and ratings from the community",
            // Source: https://apps.apple.com/us/app/tasty-recipes-cooking-videos/id1217456898
            "An AI assistant for finding recipes",
        ],
        cons: [],
        flavAdvantages: [FLAV_IMPORT, FLAV_RECIPE, FLAV_COOK, FLAV_SPOKEN],
        faq: [
            {
                question: "What is the difference between Flav and Tasty?",
                // Source for the Tasty half: https://apps.apple.com/us/app/tasty-recipes-cooking-videos/id1217456898
                answer: "Tasty gives you a library of over 10,000 recipes with video. Flav saves the recipes you find yourself, from TikTok links and recipe web pages, to a private cookbook, then walks you through them in Cook Mode.",
            },
            FAQ_VIDEO,
        ],
    },
    "allrecipes": {
        // Nothing here about AllRecipes: allrecipes.com could not be opened to check on 2026-11-28.
        id: "allrecipes",
        name: "AllRecipes",
        website: "allrecipes.com",
        title: "Flav vs AllRecipes: What Flav Does (2026)",
        description:
            "Flav saves recipes from TikTok and recipe web pages to a private cookbook on iPhone. See what it does if you are comparing it with AllRecipes.",
        vsText: `${FLAV_IN_ONE_LINE} Here is what Flav does, so you can set it beside AllRecipes.`,
        features: {},
        pros: [],
        cons: [],
        flavAdvantages: [FLAV_IMPORT, FLAV_RECIPE, FLAV_COOK, FLAV_PLAN],
        faq: [FAQ_WHAT_FLAV_SAVES, FAQ_IS_FLAV_FREE],
    },
    "yummly": {
        id: "yummly",
        name: "Yummly",
        website: "yummly.com",
        title: "Flav vs Yummly: What Flav Does (2026)",
        description:
            "yummly.com now redirects to KitchenAid's recipes page. See what Flav does: it saves recipes from TikTok and recipe web pages to a private cookbook on iPhone.",
        // Source: https://www.yummly.com/ (answers with a 301 redirect to https://www.kitchenaid.com/recipes)
        vsText: `yummly.com now redirects to KitchenAid's recipes page, so we have nothing current from Yummly to compare. ${FLAV_IN_ONE_LINE}`,
        features: {},
        pros: [],
        cons: [],
        flavAdvantages: [FLAV_IMPORT, FLAV_COOK, FLAV_PLAN, FLAV_FREE],
        faq: [
            {
                question: "Is Yummly still available?",
                // Source: https://www.yummly.com/ (answers with a 301 redirect to https://www.kitchenaid.com/recipes)
                answer: `When we checked on ${CHECKED_ON}, yummly.com redirected to KitchenAid's recipes page. We could not find a current Yummly page to compare against.`,
            },
            FAQ_WHAT_FLAV_SAVES,
        ],
    },
    "paprika": {
        id: "paprika",
        name: "Paprika",
        website: "paprikaapp.com",
        title: "Flav vs Paprika: Recipe Manager Comparison 2026",
        description:
            "Compare Flav and Paprika 4. Paprika runs on iPhone, iPad, Mac, Android and Windows. Flav is iPhone only and saves recipes from TikTok and recipe web pages.",
        // Source: https://www.paprikaapp.com/
        vsText: `Paprika 4 is a recipe manager for iPhone, iPad, Mac, Android and Windows, with grocery lists and meal planning. ${FLAV_IN_ONE_LINE}`,
        features: {
            // Source: https://apps.apple.com/us/app/paprika-recipe-manager-4/id1303222868
            videoImport: "Recipe websites on the free version. TikTok, Instagram, Facebook and YouTube need Premium.",
            // Source: https://apps.apple.com/us/app/paprika-recipe-manager-4/id1303222868
            cookMode: "Cook mode with voice commands, timers and the screen kept on",
            // Source: https://apps.apple.com/us/app/paprika-recipe-manager-4/id1303222868
            mealPlanning: "Meal planning by day, week or month, with grocery lists arranged by aisle",
            // Source: https://apps.apple.com/us/app/paprika-recipe-manager-4/id1303222868
            // No Premium price here: https://www.paprikaapp.com/ says prices vary by region and are shown in the app store.
            price: "Free for up to 50 recipes on one device; Premium is a subscription",
        },
        pros: [
            // Source: https://www.paprikaapp.com/
            "Runs on iPhone, iPad, Mac, Android and Windows",
            // Source: https://apps.apple.com/us/app/paprika-recipe-manager-4/id1303222868
            "Saves from the TikTok, Instagram, Facebook and YouTube apps on Premium",
            // Source: https://www.paprikaapp.com/
            "Meal planning, grocery lists and a pantry",
        ],
        cons: [
            // Source: https://www.paprikaapp.com/
            "The free version stops at 50 recipes",
            // Source: https://www.paprikaapp.com/
            "Social media import, sync between devices and family sharing need Premium",
        ],
        flavAdvantages: [FLAV_IMPORT, FLAV_FREE, FLAV_SPOKEN, FLAV_COOK],
        faq: [
            {
                question: "How is Flav different from Paprika?",
                // Source for the Paprika half: https://www.paprikaapp.com/
                answer: "Paprika 4 runs on iPhone, iPad, Mac, Android and Windows, and its social media import is part of Premium. Flav is iPhone only. It saves recipes from TikTok links and recipe web pages, with 10 AI imports a month on the free plan.",
            },
            {
                question: "Can Flav import from Instagram like Paprika?",
                // Source for the Paprika half: https://apps.apple.com/us/app/paprika-recipe-manager-4/id1303222868
                answer: "Not yet. Paprika's App Store page lists saving from the TikTok, Instagram, Facebook and YouTube apps on Premium. Flav saves recipes from TikTok links and recipe web pages. Instagram links are not supported yet.",
            },
        ],
    },
    "mealime": {
        id: "mealime",
        name: "Mealime",
        website: "mealime.com",
        title: "Flav vs Mealime: Meal Planning in 2026",
        description:
            "Mealime's website says Mealime will shut down on October 21, 2026. Flav has a meal plan and a grocery list built from a recipe's ingredients.",
        // Source: https://www.mealime.com/
        vsText: "Mealime's website says Mealime will shut down on October 21, 2026. Flav is an iPhone app that saves recipes from TikTok and recipe web pages, with a meal plan and a grocery list built from a recipe's ingredients.",
        features: {},
        pros: [],
        cons: [],
        flavAdvantages: [FLAV_PLAN, FLAV_IMPORT, FLAV_COOK, FLAV_FREE],
        faq: [
            {
                question: "Is Mealime shutting down?",
                // Source: https://www.mealime.com/
                answer: `Mealime's website says Mealime will shut down on October 21, 2026. We read that notice on mealime.com on ${CHECKED_ON}.`,
            },
            {
                question: "Does Flav have a meal plan and grocery list?",
                answer: "Yes. Flav has a meal plan, a grocery list built from a recipe's ingredients, and household sharing. AI meal planning is part of Flav+.",
            },
        ],
    },
    "epicurious": {
        id: "epicurious",
        name: "Epicurious",
        website: "epicurious.com",
        title: "Flav vs Epicurious: Recipe App Comparison 2026",
        description:
            "Compare Flav and Epicurious. Epicurious has over 33,000 recipes on its site. Flav saves the recipes you find on TikTok and recipe web pages on iPhone.",
        // Sources: https://www.epicurious.com/ and https://www.epicurious.com/expert-advice/bon-appetit-app-editors-letter
        vsText: `Epicurious is a recipe site with over 33,000 recipes, and its app now updates to become the Bon Appétit app. ${FLAV_IN_ONE_LINE}`,
        features: {
            // Source: https://www.epicurious.com/
            videoImport: "Over 33,000 recipes on epicurious.com",
            // Sources: https://www.epicurious.com/subscribe and https://apps.apple.com/us/app/bon-app%C3%A9tit-recipes-cooking/id312101965
            // No number here: the two pages showed different subscription prices on 2026-11-28.
            price: "Subscription for unlimited access, sold on epicurious.com and in the Bon Appétit app",
        },
        pros: [
            // Source: https://www.epicurious.com/
            "Over 33,000 recipes on epicurious.com",
            // Source: https://www.epicurious.com/subscribe
            "One subscription covers epicurious.com, bonappetit.com and the Bon Appétit iOS app",
        ],
        cons: [
            // Source: https://www.epicurious.com/subscribe
            "Unlimited access to recipes needs a subscription",
        ],
        flavAdvantages: [FLAV_IMPORT, FLAV_COOK, FLAV_PRIVATE, FLAV_FREE],
        faq: [
            {
                question: "How is Flav different from Epicurious?",
                // Sources for the Epicurious half: https://www.epicurious.com/ and https://www.epicurious.com/subscribe
                answer: "Epicurious has over 33,000 recipes on its site, and unlimited access needs a subscription. Flav saves the recipes you find yourself, from TikTok links and recipe web pages, to a private cookbook.",
            },
            FAQ_IS_FLAV_FREE,
        ],
    },
    "nytcooking": {
        id: "nytcooking",
        name: "NYT Cooking",
        website: "cooking.nytimes.com",
        title: "Flav vs NYT Cooking: Which Recipe App is Better in 2026?",
        description:
            "Compare Flav and NYT Cooking. NYT Cooking has over 20,000 tested recipes and a subscription. Flav saves the recipes you find on TikTok and recipe web pages on iPhone.",
        // Source: https://apps.apple.com/us/app/nyt-cooking-quick-tasty-meals/id911422904
        vsText: `NYT Cooking is The New York Times' recipe app, with over 20,000 tested recipes and a subscription for unlimited access. ${FLAV_IN_ONE_LINE}`,
        features: {
            // Source: https://apps.apple.com/us/app/nyt-cooking-quick-tasty-meals/id911422904
            videoImport: "Its own database of over 20,000 recipes, saved to a Recipe Box",
            // Source: https://apps.apple.com/us/app/nyt-cooking-quick-tasty-meals/id911422904
            mealPlanning: "A built in grocery list, with grocery delivery through Instacart",
            // Source: https://apps.apple.com/us/app/nyt-cooking-quick-tasty-meals/id911422904
            price: "Free to download; a subscription gives unlimited access to recipes",
        },
        pros: [
            // Source: https://apps.apple.com/us/app/nyt-cooking-quick-tasty-meals/id911422904
            "Over 20,000 recipes, each one tested",
            // Source: https://apps.apple.com/us/app/nyt-cooking-quick-tasty-meals/id911422904
            "Cooking videos, including hundreds of short ones",
            // Source: https://apps.apple.com/us/app/nyt-cooking-quick-tasty-meals/id911422904
            "A Recipe Box and a built in grocery list",
        ],
        cons: [
            // Source: https://apps.apple.com/us/app/nyt-cooking-quick-tasty-meals/id911422904
            "Unlimited access to recipes needs a subscription",
        ],
        flavAdvantages: [FLAV_IMPORT, FLAV_COOK, FLAV_PLAN, FLAV_FREE],
        faq: [
            {
                question: "How is Flav different from NYT Cooking?",
                // Source for the NYT Cooking half: https://apps.apple.com/us/app/nyt-cooking-quick-tasty-meals/id911422904
                answer: "NYT Cooking gives you The New York Times' own recipes, over 20,000 of them, and unlimited access needs a subscription. Flav saves the recipes you find yourself, from TikTok links and recipe web pages, to a private cookbook.",
            },
            FAQ_IS_FLAV_FREE,
        ],
    },
    "sidechef": {
        id: "sidechef",
        name: "SideChef",
        website: "sidechef.com",
        title: "Flav vs SideChef: Cooking App Comparison 2026",
        description:
            "Compare Flav and SideChef. SideChef has 18,000 step by step recipes of its own. Flav saves the recipes you find on TikTok and recipe web pages on iPhone.",
        // Source: https://apps.apple.com/us/app/side%D1%81hef-easy-cooking-recipes/id905229928
        vsText: `SideChef is a recipe app with 18,000 step by step recipes, a meal planning tool and grocery shopping. ${FLAV_IN_ONE_LINE}`,
        features: {
            // Source: https://apps.apple.com/us/app/side%D1%81hef-easy-cooking-recipes/id905229928
            videoImport: "Its own 18,000 step by step recipes",
            // Source: https://apps.apple.com/us/app/side%D1%81hef-easy-cooking-recipes/id905229928
            cookMode: "Each cooking step has an image or video, and timers are built in",
            // Source: https://apps.apple.com/us/app/side%D1%81hef-easy-cooking-recipes/id905229928
            mealPlanning: "A meal planning tool and a grocery list you can shop from online grocers",
            // Source: https://apps.apple.com/us/app/side%D1%81hef-easy-cooking-recipes/id905229928
            price: "Free to download and use; SideChef Premium $4.99/mo or $49.99/yr",
        },
        pros: [
            // Source: https://apps.apple.com/us/app/side%D1%81hef-easy-cooking-recipes/id905229928
            "18,000 step by step recipes, each step with an image or video",
            // Source: https://apps.apple.com/us/app/side%D1%81hef-easy-cooking-recipes/id905229928
            "Built in timers",
            // Source: https://apps.apple.com/us/app/side%D1%81hef-easy-cooking-recipes/id905229928
            "Grocery list you can shop from Instacart, Walmart, Amazon Fresh and Target",
        ],
        cons: [],
        flavAdvantages: [FLAV_IMPORT, FLAV_COOK, FLAV_SPOKEN, FLAV_PLAN],
        faq: [
            {
                question: "How does Flav compare to SideChef?",
                // Source for the SideChef half: https://apps.apple.com/us/app/side%D1%81hef-easy-cooking-recipes/id905229928
                answer: "Both take you through a recipe step by step with timers. SideChef does it with its own 18,000 recipes. Flav does it with the recipes you save from TikTok links and recipe web pages.",
            },
            FAQ_COOK_MODE,
        ],
    },
    "cookpad": {
        id: "cookpad",
        name: "Cookpad",
        website: "cookpad.com",
        title: "Flav vs Cookpad: Community Cooking App Comparison 2026",
        description:
            "Compare Flav and Cookpad. Cookpad is a community of home cooks sharing recipes. Flav is a private cookbook for recipes from TikTok and recipe web pages on iPhone.",
        // Source: https://apps.apple.com/us/app/cookpad-recipe-meal-planner/id585332633
        vsText: `Cookpad is a recipe app where home cooks share their own recipes, and it imports from websites, Instagram and TikTok too. ${FLAV_IN_ONE_LINE}`,
        features: {
            // Source: https://apps.apple.com/us/app/cookpad-recipe-meal-planner/id585332633
            videoImport: "Recipes from its community of home cooks, plus import from any website, Instagram and TikTok",
            // Source: https://apps.apple.com/us/app/cookpad-recipe-meal-planner/id585332633
            mealPlanning: "Menu planning by day and a shopping list made from your recipes",
            // Source: https://apps.apple.com/us/app/cookpad-recipe-meal-planner/id585332633
            price: "Free with no ads; Premium adds unlimited imports, popular recipes first in search and advanced filters",
        },
        pros: [
            // Source: https://apps.apple.com/us/app/cookpad-recipe-meal-planner/id585332633
            "Imports from any website, Instagram and TikTok",
            // Source: https://apps.apple.com/us/app/cookpad-recipe-meal-planner/id585332633
            "The free version has no ads either",
            // Source: https://apps.apple.com/us/app/cookpad-recipe-meal-planner/id585332633
            "Recipes written by home cooks around the world",
        ],
        cons: [
            // Source: https://apps.apple.com/us/app/cookpad-recipe-meal-planner/id585332633
            "Unlimited imports are part of Premium",
        ],
        flavAdvantages: [FLAV_IMPORT, FLAV_PRIVATE, FLAV_COOK, FLAV_PLAN],
        faq: [
            {
                question: "How is Flav different from Cookpad?",
                // Source for the Cookpad half: https://apps.apple.com/us/app/cookpad-recipe-meal-planner/id585332633
                answer: "Cookpad is built around sharing. Home cooks post recipes and photos for the community, and you can import from websites, Instagram and TikTok. Flav is a private cookbook. It saves recipes from TikTok links and recipe web pages, imports are private by default, and Cook Mode walks you through the steps with timers.",
            },
            {
                question: "Can Flav import from Instagram like Cookpad?",
                // Source for the Cookpad half: https://apps.apple.com/us/app/cookpad-recipe-meal-planner/id585332633
                answer: "Not yet. Cookpad's App Store page lists import from Instagram and TikTok. Flav saves recipes from TikTok links and recipe web pages. Instagram links are not supported yet.",
            },
        ],
    },
    "samsung-food": {
        id: "samsung-food",
        name: "Samsung Food",
        website: "samsungfood.com",
        title: "Flav vs Samsung Food: Recipe App Comparison 2026",
        description:
            "Compare Flav and Samsung Food. Samsung Food saves recipes from any website and plans your week. Flav saves recipes from TikTok and recipe web pages on iPhone.",
        // Source: https://apps.apple.com/us/app/samsung-food-meal-planner/id1133637674
        vsText: `Samsung Food is a meal planner and recipe saver that saves recipes from any website. ${FLAV_IN_ONE_LINE}`,
        features: {
            // Source: https://apps.apple.com/us/app/samsung-food-meal-planner/id1133637674
            videoImport: "Saves recipes from any website, plus over 240,000 public recipes",
            // Source: https://apps.apple.com/us/app/samsung-food-meal-planner/id1133637674
            cookMode: "Step by step Smart Cooking Mode, part of Samsung Food+",
            // Source: https://apps.apple.com/us/app/samsung-food-meal-planner/id1133637674
            mealPlanning: "Weekly meal plans, smart shopping lists and shared grocery lists",
            // Source: https://apps.apple.com/us/app/samsung-food-meal-planner/id1133637674 (In-App Purchases)
            price: "Free; Samsung Food+ $6.99/mo or $59.99/yr",
        },
        pros: [
            // Source: https://apps.apple.com/us/app/samsung-food-meal-planner/id1133637674
            "Saves recipes from any website",
            // Source: https://apps.apple.com/us/app/samsung-food-meal-planner/id1133637674
            "Weekly meal plans and shared grocery lists on the free version",
            // Source: https://apps.apple.com/us/app/samsung-food-meal-planner/id1133637674
            "Available on iPhone, iPad and the web",
        ],
        cons: [
            // Source: https://apps.apple.com/us/app/samsung-food-meal-planner/id1133637674
            "Smart Cooking Mode and AI meal plans are part of Samsung Food+",
        ],
        flavAdvantages: [FLAV_IMPORT, FLAV_COOK, FLAV_PLAN, FLAV_FREE],
        faq: [
            {
                question: "How is Flav different from Samsung Food?",
                // Source for the Samsung Food half: https://apps.apple.com/us/app/samsung-food-meal-planner/id1133637674
                answer: "Samsung Food saves recipes from any website and is built around weekly meal plans and shopping lists. Its step by step Smart Cooking Mode is part of Samsung Food+. Flav saves recipes from TikTok links as well as recipe web pages, and Cook Mode is on the free plan.",
            },
            FAQ_ANDROID,
        ],
    },
    "bigoven": {
        id: "bigoven",
        name: "BigOven",
        website: "bigoven.com",
        title: "Flav vs BigOven: Recipe App Comparison 2026",
        description:
            "Compare Flav and BigOven. BigOven has a library of over 1,000,000 recipes and a meal planner. Flav saves the recipes you find on TikTok and recipe web pages on iPhone.",
        // Source: https://apps.apple.com/us/app/bigoven-recipes-meal-planner/id294363034
        vsText: `BigOven is a recipe app with a library of over 1,000,000 recipes, a meal planner and grocery lists. ${FLAV_IN_ONE_LINE}`,
        features: {
            // Source: https://apps.apple.com/us/app/bigoven-recipes-meal-planner/id294363034
            videoImport: "A library of over 1,000,000 recipes, clipping from websites, and RecipeScan for handwritten recipes",
            // Source: https://apps.apple.com/us/app/bigoven-recipes-meal-planner/id294363034
            mealPlanning: "A Meal Planner tool, plus grocery lists you can sort by department or recipe",
            // Source: https://apps.apple.com/us/app/bigoven-recipes-meal-planner/id294363034
            price: "Free; Pro $2.99/mo or $24.99/yr",
        },
        pros: [
            // Source: https://apps.apple.com/us/app/bigoven-recipes-meal-planner/id294363034
            "A library of over 1,000,000 recipes",
            // Source: https://apps.apple.com/us/app/bigoven-recipes-meal-planner/id294363034
            "Its Use Up Leftovers tool suggests recipes from up to 3 ingredients on hand",
            // Source: https://apps.apple.com/us/app/bigoven-recipes-meal-planner/id294363034
            "Grocery lists you can share with your household",
        ],
        cons: [
            // Source: https://apps.apple.com/us/app/bigoven-recipes-meal-planner/id294363034
            "An ad free experience and unlimited recipe uploads are part of Pro",
        ],
        flavAdvantages: [FLAV_IMPORT, FLAV_RECIPE, FLAV_COOK, FLAV_PLAN],
        faq: [
            {
                question: "How is Flav different from BigOven?",
                // Source for the BigOven half: https://apps.apple.com/us/app/bigoven-recipes-meal-planner/id294363034
                answer: "BigOven starts from its own library of over 1,000,000 recipes and lets you clip recipes from websites. Flav starts from what you find yourself. It saves recipes from TikTok links and recipe web pages to a private cookbook, then walks you through them in Cook Mode.",
            },
            FAQ_IMPORT_TIME,
        ],
    },
};
