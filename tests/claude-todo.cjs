// v656: "Düzeltilmemiş sıradaki N kartı indir" — cfx'li (düzeltilmiş) kartlar dışarıda, kalanlar önem sırasıyla, çocuk kartları dahil
const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{
 D.lang='en';
 D.words={'en:a':{w:'a',l:'en',s:1,tr:'bir',cfx:1},'en:b':{w:'b',l:'en',s:1,tr:'be'},'en:c':{w:'c',l:'en',s:1,tr:'se'},'en:c#1':{w:'c',l:'en',of:'en:c',sn:1,tr:'se'},'en:d':{w:'d',l:'en',s:1,tr:'de'},'en:e':{w:'e',l:'en',s:1,of:'en:b',tr:'form'}};
 const todo=(await lxClaudeTodo()).map(([k])=>k);
 let blob=null;const old=URL.createObjectURL;URL.createObjectURL=x=>{blob=x;return 'blob:x'};
 await lxClaudeExport('todo',2);URL.createObjectURL=old;
 let txt='';try{const ds=new DecompressionStream('gzip');txt=await new Response(blob.stream().pipeThrough(ds)).text()}catch(e){txt=await blob.text()}
 const j=JSON.parse(txt);return {todo,keys:Object.keys(j.words).sort(),sec:lxClaudeSection().includes('Düzeltilmemiş sıradaki 1000')}
});
console.log(JSON.stringify(r));
assert.ok(!r.todo.includes('en:a')&&!r.todo.includes('en:e')&&r.todo.length===3,'düzeltilmiş ve çekim kartları listede yok');
assert.ok(!r.keys.includes('en:a')&&r.keys.length>=2&&r.keys.length<=3,'yalnız ilk 2 düzeltilmemiş kart (+çocuk kartı)');
assert.ok(r.sec,'düğme görünür');assert.ok(!errs.length,errs.join('|'));
console.log('OK claude-todo');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
