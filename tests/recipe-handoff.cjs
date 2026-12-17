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
