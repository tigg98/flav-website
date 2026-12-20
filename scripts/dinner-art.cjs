// Flat kitchen illustrations. Render once with node scripts/dinner-art.cjs.
const sharp = require('sharp');
const {mkdirSync}=require('node:fs');
const dir='public/images/cook';
mkdirSync(dir,{recursive:true});
const plates = {
 'peanut-lime-noodles': ['noodle','#daa568','cucumber peanut scallion'],
 'tomato-ricotta-gnocchi': ['gnocchi','#df8050','tomato cheese basil'],
 'black-bean-tostadas': ['tostada','#efb75a','blackbean mango cheese'],
 'miso-mushroom-udon': ['noodle','#eac887','leaf mushroom scallion'],
 'greek-chickpea-pitas': ['pita','#edbd75','chickpea cucumber olive'],
 'corn-poblano-quesadillas': ['quesadilla','#f0b55a','corn poblano bean'],
 'tahini-lentil-bowls': ['salad','#96723b','leaf lentil radish'],
 'garlic-broccoli-couscous': ['grain','#f8d890','broccoli cheese zest'],
 'salmon-avocado-rice': ['grain','#fff2d3','salmon avocado nori'],
 'roasted-pepper-white-bean-soup': ['soup','#df5532','whitebean paprika'],
 'sesame-soba-slaw': ['noodle','#a27551','cabbage carrot peanut'],
 'artichoke-pesto-flatbread': ['flatbread','#74a04a','artichoke cheese leaf'],
 'coconut-red-lentils': ['soup','#e99b32','lentil leaf'],
 'chipotle-sweet-potatoes': ['potato','#fb8b2b','blackbean tomato cheese basil'],
 'chili-crisp-tofu': ['grain','#f9edd3','tofu chili scallion'],
 'lemon-pea-orzo': ['grain','#f1c465','pea cheese zest'],
 'apple-cheddar-wraps': ['wrap','#ebcb9b','leaf apple cheddar'],
 'kimchi-fried-rice': ['grain','#df713c','kimchi pea sesame'],
 'caper-tomato-spaghetti': ['noodle','#eeb24c','tomato caper basil'],
 'smashed-chickpea-toast': ['toast','#dcb060','chickpea pickle tomato']
};
const colors={blackbean:'#442933',whitebean:'#fff2cd',bean:'#a95838',chickpea:'#f9ce76',lentil:'#745030',pea:'#87b435',corn:'#ffd146',caper:'#52642b',peanut:'#d88338',mango:'#ffad00',cheese:'#fff9e3',tofu:'#fffae9',salmon:'#fa8361',kimchi:'#b33112',cheddar:'#ffa329',scallion:'#277341',olive:'#372731',paprika:'#b83116',sesame:'#fff4be',chili:'#ba2014',zest:'#fff145',nori:'#143431',carrot:'#fa6518',cabbage:'#a44d82',poblano:'#32592c'};
const oval=(x,y,rx,ry,fill)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const line=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-linecap="round" stroke-width="${w}"/>`;
const group=(x,y,r,body)=>`<g transform="translate(${x} ${y}) rotate(${r})">${body}</g>`;
const dot=(r,c)=>oval(0,0,r,r,c);
const box=(w,h,c,r=3)=>`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
function garnish(k){
 const c=colors[k];
 if(['basil','leaf'].includes(k))return '<path d="M-43 0Q0 -48 43 0Q0 48 -43 0" fill="#256243"/>'+line('M-42 0L28 0','#91b554',3);
 if(['tomato','radish','cucumber','pickle'].includes(k))return dot(34,{tomato:'#c7311d',radish:'#ed4762',cucumber:'#256241',pickle:'#50752b'}[k])+dot(28,k==='tomato'?'#f65230':k==='radish'?'#fff6e2':'#c2e287')+[0,120,240].map(a=>group(0,0,a,oval(0,13,4,8,'#ffefb2'))).join('');
 if(k==='mushroom')return box(19,53,'#ffdda4')+'<path d="M-42 0A42 36 0 0 1 42 0Z" fill="#76432f"/>'+line('M-28 -12Q-23 -24 -7 -26','#c08153',5);
 if(k==='broccoli')return box(14,59,'#77a539')+[-20,0,20].map(x=>oval(x,-24+Math.abs(x)/2,22,22,x?'#1f643b':'#448738')).join('');
 if(k==='avocado'||k==='artichoke'||k==='apple')return line('M-38 -18 Q0 42 38 -18',k==='apple'?'#c04520':'#52752c',32)+line('M-38 -22 Q0 38 38 -22',k==='avocado'?'#bdd640':'#fff2aa',24);
 if(['olive','scallion'].includes(k))return line('M-12 0a12 12 0 1 0 24 0a12 12 0 1 0 -24 0',c,9);
 if(['paprika','sesame','chili','zest'].includes(k))return oval(0,0,4,10,c);
 if(['nori','cabbage','carrot','poblano','cheddar'].includes(k))return box(11,75,c);
 if(['mango','cheese','salmon','tofu','kimchi'].includes(k))return box(k==='tofu'?78:37,k==='tofu'?70:32,c,6);
 return oval(0,0,k==='lentil'?10:17,k==='lentil'?8:13,c)+oval(-4,-4,5,3,'#fff5d877');
}
async function render([slug,[base,color,items]],i){
 let seed=i+51;
 const rand=()=>((seed=(seed*16807)%2147483647)/2147483647);
 const many=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('');
 const scatter=(n,r,fn)=>many(n,j=>{const a=j*2.4,rad=r*Math.sqrt((j+rand())/n);return group(Math.cos(a)*rad,Math.sin(a)*rad,rand()*360,fn(j))});
 const bg=['#f4c9a0','#a4c6b3','#f7ab80','#9bc1cd','#e0c8ed'][i%5];
 let art=box(1200,900,bg)+many(15,j=>line('M'+(j*90-630)+' -450v900','#fff7e942',4))+many(11,j=>line('M-600 '+(j*90-450)+'h1200','#fff7e942',4));
 art+=oval(15,25,386,386,'#512b2126')+dot(385,'#fff9e7')+dot(362,'#2c514a')+dot(355,'#fff9e7')+dot(305,'#ece3cb');
 const pair=['toast','pita','wrap','potato','tostada'].includes(base);
 const fill=items.split(' ');
 function toppings(r){
 return fill.map((k,j)=>scatter(Math.floor((r/250)**2*(['paprika','sesame','chili','zest','lentil'].includes(k)?55:j===0?27:12)),r,()=>garnish(k))).join('');
 }
 if(pair)art+=group(0,0,-22,[-1,1].map(side=>group(side*147,0,side*5,(base==='tostada'?dot(146,color):base==='potato'?oval(0,0,125,247,'#93412e')+oval(0,0,102,222,color):box(263,347,'#ac632f',56)+box(240,322,color,47))+toppings(112)+(base==='wrap'||base==='pita'?group(0,90,0,box(264,188,'#ffde9e',32)+line('M-96 -67H96','#dfae6c',6)):'') )).join(''));
 else {
 art+=dot(308,color);
 if(base==='noodle')art+=many(18,j=>{
 const path='M-258 0 C-244 -285 240 -176 215 26 S-128 220 -149 27 S66 -143 95 8 Q124 130 -54 62';
 return group(rand()*72-36,rand()*60-30,j*137,line(path,'#925426',19)+line(path,j%2?'#ffda88':'#ffedbd',14));
 });
 if(base==='grain'||base==='salad')art+=scatter(570,294,()=>oval(0,0,5,12,rand()>.5?'#fff6d7a0':'#86472d50'));
 if(base==='gnocchi')art+=scatter(44,272,()=>box(72,48,'#ffdb8c',22)+[-12,0,12].map(x=>line('M'+x+' -13v26','#d79a47',4)).join(''));
 if(base==='soup')art+=line('M-216 -100 Q0 -386 222 -82 M-178 151 Q16 307 216 93','#ffffff50',9);
 art+=toppings(251);
 if(base==='quesadilla')art+=many(6,j=>group(0,0,j*60,line('M0 0L305 0','#fff0c0',10)));
 }
 art+=group(-496,0,-8,box(24,554,'#214942',12)+group(0,-220,0,box(91,100,'#214942',32))+[-36,-12,12,36].map(x=>line('M'+x+' -236v-95','#214942',15)).join(''));
 art+=group(504,0,8,box(24,554,'#214942',12)+oval(0,-212,72,111,'#214942'));
 await sharp(Buffer.from(`<svg width="1200" height="900" viewBox="-600 -450 1200 900" xmlns="http://www.w3.org/2000/svg">${art}</svg>`)).webp({quality:89}).toFile(dir+'/'+slug+'.webp');
}
Promise.all(Object.entries(plates).map(render)).catch(e=>{console.error(e);process.exitCode=1});
