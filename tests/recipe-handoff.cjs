const ts=require("typescript"), fs=require("fs"), path=require("path"), Module=require("module"), assert=require("node:assert/strict");
const old=Module._resolveFilename;
Module._resolveFilename=function(n,...rest){return old.call(this,n.startsWith("@/")?path.resolve(__dirname,"..","src",n.slice(2)):n,...rest)};
for (const ext of [".ts",".tsx"]) require.extensions[ext]=(m,f)=>m._compile(ts.transpileModule(fs.readFileSync(f,"utf8"),{fileName:f,compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText,f);
const {renderToStaticMarkup:render}=require("react-dom/server"), React=require("react");
const {extractJsonLdRecipe}=require('../src/lib/try/jsonld');
const page=require('../src/app/cook/[slug]/page');
(async()=>{
const slugs=page.generateStaticParams();assert.equal(slugs.length,3)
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
