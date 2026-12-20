import { quickDinners } from "./quick-dinners";

export const dinners = [
    {slug:"lemon-tuna",image:"/images/cook/lemon-tuna.jpg",title:"Lemon tuna and white bean bowls",minutes:10,method:"No cooking",description:"Fold flaky tuna and creamy beans into a lemon and dill dressing. Diced cucumber gives each bite a little crunch.",
     ingredients:["2 cans (5 oz each) tuna, drained","1 can (15 oz) cannellini beans, rinsed","1 cucumber, diced","2 tbsp olive oil","1 lemon","2 tbsp chopped dill","¼ tsp black pepper"],
     steps:["Zest the lemon and squeeze 2 tablespoons of juice into a bowl.","Whisk in the oil, dill and pepper. Toss with beans and cucumber.","Fold in the tuna in large flakes. Divide between two bowls and finish with lemon zest."]},
    {slug:"ginger-tofu",image:"/images/cook/ginger-tofu.jpg",title:"Ginger tofu and edamame rice",minutes:20,method:"One skillet",description:"Brown cubes of tofu in sesame oil, then toss with ginger, edamame and leftover rice. Finish with fresh lime.",
     ingredients:["14 oz extra-firm tofu","1 tbsp sesame oil","1 cup cooked shelled edamame","2 cups cooked rice","2 tbsp tamari","1 tbsp grated ginger","1 lime"],
     steps:["Pat the tofu dry and cut into 1-inch cubes. Heat oil in a large skillet over medium-high heat.","Brown tofu for 8 minutes, turning halfway. Add ginger and cook for 30 seconds.","Stir in edamame, rice and tamari. Toss until steaming hot throughout, about 4 minutes. Serve with lime wedges."]},
    {slug:"smoky-chickpeas",image:"/images/cook/smoky-chickpeas.jpg",title:"Smoky chickpeas with pulled chicken",minutes:15,method:"One pan",description:"Turn leftover chicken into a smoky tomato stew with chickpeas, spinach and a squeeze of lemon.",
     ingredients:["2 cups cooked shredded chicken","1 can (15 oz) chickpeas, drained","1 tbsp olive oil","1 tsp smoked paprika","1 cup crushed tomatoes","2 cups baby spinach","½ lemon"],
     steps:["Warm the oil over medium heat. Stir in chickpeas and paprika for 2 minutes.","Add tomatoes and chicken. Simmer for 8 minutes, stirring frequently, until heated through.","Fold in spinach and cook for 2 minutes. Squeeze lemon over both portions."]},
    ...quickDinners.map(d => ({ ...d, image: "/images/cook/" + d.slug + ".webp" })),
];
