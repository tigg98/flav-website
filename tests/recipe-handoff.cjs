const ts=require("typescript"), fs=require("fs"), path=require("path"), Module=require("module"), assert=require("node:assert/strict");
const old=Module._resolveFilename;
Module._resolveFilename=function(n,...rest){return old.call(this,n.startsWith("@/")?path.resolve(__dirname,"..","src",n.slice(2)):n,...rest)};
for (const ext of [".ts",".tsx"]) require.extensions[ext]=(m,f)=>m._compile(ts.transpileModule(fs.readFileSync(f,"utf8"),{fileName:f,compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText,f);
const {renderToStaticMarkup:render}=require("react-dom/server"), React=require("react");
const {extractJsonLdRecipe}=require('../src/lib/try/jsonld');
const page=require('../src/app/cook/[slug]/page');
(async()=>{
const slugs=page.generateStaticParams();assert.equal(slugs.length,26);assert.equal(new Set(slugs.map(d=>d.slug)).size,slugs.length)
for(const params of slugs){
 const html=render(await page.default({params:Promise.resolve(params)}));
 const result=extractJsonLdRecipe(html).recipe;
 assert.ok(result.ingredients.length>=5);assert.ok(result.steps.length>=3);
 const url=new URL(html.match(/href="(flav:[^"]+)"/)[1]);
 assert.equal(url.searchParams.get("url"),"https://flav.app/cook/"+params.slug);
 console.log(result.title,result.ingredients.length,result.steps.length)
}
const {RecipeHandoff}=require('../src/components/flav/RecipeHandoff');
const url='https://example.org/recipe?a=b&c=ü#part';
const html=render(React.createElement(RecipeHandoff,{url,campaign:"web-try"}));
assert.equal(new URL(html.match(/href="(flav:[^"]+)"/)[1]).searchParams.get("url"),url);
console.log('Handoff round-trip passed')
})();

const {test}=require("node:test");
const guide = require("../src/app/chatgpt/page");
const hub = require("../src/app/cook/page");
test("two-night guide uses available recipes, shared ingredients and a direct fallback", () => {
    const html=render(guide.default());
    const {dinners}=require("../src/lib/dinners");
    for(const slug of ["tomato-tortellini","lemon-kale-beans"]){
        const dish=dinners.find(d=>d.slug===slug);
        assert.equal(dish.minutes,15);
        for(const ingredient of ["garlic","broth","Parmesan"]) assert.ok(dish.ingredients.join(" ").includes(ingredient));
        assert.ok(html.includes('href="/cook/'+slug+'"') && html.includes(dish.title));
    }
    assert.match(html,/open the original recipe directly in Flav/);
    assert.ok(html.includes('href="/pricing"') && html.includes("free monthly limit"));
});
test("guide and dinner hub are linked and use distinct canonical paths", () => {
    assert.equal(guide.metadata.alternates.canonical,"/chatgpt");
    assert.equal(hub.metadata.alternates.canonical,"/cook");
    const html=render(guide.default());
    assert.match(html,/href="\/cook"/);
    assert.match(html,/Save the latest version/);
    assert.match(html,/href="https:\/\/chatgpt.com\/"/);
    const index=render(hub.default());
    for(const {slug} of page.generateStaticParams()) assert.ok(index.includes('href="/cook/'+slug+'"'));
});
test("every dinner has its own search preview and a complete confirmation-first prompt", async () => {
    for(const params of page.generateStaticParams()){
        const props={params:Promise.resolve(params)};
        const meta=await page.generateMetadata(props);
        assert.equal(meta.alternates.canonical,"/cook/"+params.slug);
        assert.equal(meta.openGraph.url,meta.alternates.canonical);
        const html=render(await page.default(props));
        const prompt=html.match(/<textarea[^>]*>([^<]*)<\/textarea>/)[1];
        assert.match(prompt,/only save .*after I confirm/i);
        const d=require("../src/lib/dinners").dinners.find(d=>d.slug===params.slug);
        for(const line of [...d.ingredients,...d.steps]) assert.ok(prompt.includes(line));
        assert.match(html,/href="\/chatgpt"/);
    }
});

test("public recipes have working previews, share controls and step links",async()=>{
    const sharp=require('sharp');
    for(const d of require('../src/lib/dinners').dinners){
        const props={params:Promise.resolve({slug:d.slug})};
        const html=render(await page.default(props));
        const meta=await page.generateMetadata(props);
        const preview=await sharp(path.join(__dirname,'../public',d.image)).metadata();
        assert.equal(preview.width,1200);
        assert.equal(preview.height,900);
        assert.equal(meta.twitter.images[0].url,d.image);
        const copyInstall = ["tomato-ricotta-gnocchi","miso-mushroom-udon","kimchi-fried-rice","lemon-pea-orzo"].includes(d.slug);
        assert.ok(html.includes("Share recipe"));
        assert.equal(html.includes("Copy recipe link"), !copyInstall);
        assert.equal(html.includes("Copy recipe and get Flav for iPhone"), copyInstall);
        const parsed=extractJsonLdRecipe(html).recipe;
        assert.deepEqual(parsed.ingredients.map(item=>[item.qty,item.name].filter(Boolean).join(" ")),d.ingredients);
        assert.deepEqual(parsed.steps,d.steps);
        for(const i of d.steps.keys()) assert.ok(html.includes('id="step-'+(i+1)+'"'));
    }
});

test("sharing sends only public title and URL and handles unsupported clients", async t=>{
    const {RecipeHandoff}=require('../src/components/flav/RecipeHandoff');
    const url="https://flav.app/cook/greek-chickpea-pitas",title="Greek chickpea salad pitas";
    const events=[];
    t.mock.method(React,'useState',initial=>[initial,v=>events.push(v)]);
    const share=RecipeHandoff({url,title,campaign:"web-pitas"}).props.children[0].props.children[1].props.onClick;
    const original=Object.getOwnPropertyDescriptor(globalThis,"navigator");
    t.after(()=>{ if(original)Object.defineProperty(globalThis,"navigator",original);else delete globalThis.navigator; });
    Object.defineProperty(globalThis,"navigator",{configurable:true,value:{share:async payload=>events.push(payload)}});
    await share();
    assert.deepEqual(events.splice(0),["idle",{title,url},"shared"]);
    navigator.share=async()=>{throw new DOMException("Canceled","AbortError")};
    await share();
    assert.deepEqual(events.splice(0),["idle"]);
    delete navigator.share;
    navigator.clipboard={writeText:async text=>events.push(text)};
    await share();
    assert.deepEqual(events.splice(0),["idle",url,"copied"]);
    delete navigator.clipboard;
    await share();
    assert.deepEqual(events.splice(0),["idle","manual"]);
});

test("two-night meal planner has correct grocery totals and an optional ChatGPT handoff", () => {
    const planner = require("../src/app/chatgpt/meal-plan/page");
    const {pairs} = require("../src/app/chatgpt/meal-plan/pairs");
    assert.equal(planner.metadata.alternates.canonical, "/chatgpt/meal-plan");
    const html = render(planner.default());
    assert.equal(pairs.length,3);
    assert.deepEqual(pairs.map(p=>p.groups[0].items), [
        ["2 pints cherry tomatoes","3 garlic cloves","3 tbsp olive oil"],
        ["2½ cups vegetable broth","3 garlic cloves","2 tbsp olive oil"],
        ["2 tbsp soy sauce","2 tbsp + 2 tsp rice vinegar"],
    ]);
    const seen=new Set();
    let checks=0;
    for(const {groups,meals,prompt} of pairs){
        assert.equal(meals.length,2);
        assert.ok(prompt.includes("Do not save anything."));
        for(const dish of meals) {
            seen.add(dish.slug);
            assert.ok(html.includes('href="/cook/'+dish.slug+'"'));
            for(const line of [...dish.ingredients,...dish.steps]) assert.ok(prompt.includes(line));
        }
        const count=groups.flatMap(g=>g.items).length;
        assert.equal(count,meals.flatMap(d=>d.ingredients).length-groups[0].items.length);
        checks+=count;
    }
    assert.equal(seen.size,6);
    assert.equal(html.split('type="checkbox"').length-1,checks);
    assert.equal(html.split('Copy prompt').length-1,3);
    assert.ok(html.includes('href="/chatgpt#save-edits"') && html.includes('href="/pricing"'));
    if(process.env.NEXT_PUBLIC_ASC_PROVIDER_TOKEN) assert.ok(html.includes('ct=web-gpt-plan'));
    const parent=render(guide.default());
    assert.ok(parent.includes('id="save-edits"') && parent.includes('href="/chatgpt/meal-plan"'));
    assert.ok(parent.includes('Add → Write it down') && parent.includes('Save to cookbook'));
});
