// v414: İngilizce kısaltmalar (I'll, you're, they've, don't…) "ill/hasta" gibi yanlış anlam almaz; anlam yardımcı fiil tablosundan gelir.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:420,height:850}})).newPage();const err=[];p.on('pageerror',e=>err.push(e.message));
await p.route(/translate|wiktionary|youtube|googleapis|mymemory/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof lxContr==='function');
const r=await p.evaluate(async()=>{const o={};const g=t=>{const c=lxContr(t);return c?c.en+' | '+c.tr.join(' ; ')+' | '+c.gl:null};
 for(const t of ["I'll","I’ll","you're","they've","we'd","I'm","he's","let's","don't","can't","won't","isn't","could've","who's","it'll","there's","John's","o'clock","rock'n","y'all"])o[t]=g(t);
 o.gtx=await gtxTr("I'll",'en');o.gtxDe=await gtxTr("geht's",'de').catch(()=>'err');o.sent=await sentGtx("they've",'en','tr');o.ask=await lxGlossAsk('en',"you're");
 // Veri düzeltme (bir kez; eski değer trOld'da kalır)
 D.words={"en:i'll":{w:"I'll",l:'en',s:1,lv:1,tr:'Hasta, kötü, hasta',en:'I will.'},'en:ill':{w:'ill',l:'en',s:2,tr:'hasta'},'en:rob':{w:'rob',l:'en',s:1,tr:'soymak'},"en:they've":{w:"they've",l:'en',s:1,tr:'onlar'}};
 o.n1=lxFixContractions();o.tr=D.words["en:i'll"].tr;o.old=D.words["en:i'll"].trOld;o.rob=D.words['en:rob'].tr;o.n2=lxFixContractions();o.ill=D.words['en:ill'].tr;
 o.wc=wcls("en:i'll");return o});
console.log(JSON.stringify(r,null,1));
assert(/I will/.test(r["I'll"])&&/-eceğim/.test(r["I'll"])&&!/hasta/i.test(r["I'll"]),r["I'll"]);assert(r["I’ll"]===r["I'll"],'kıvrık kesme işareti');
assert(/you are/.test(r["you're"])&&/sen\/siz/.test(r["you're"]),r["you're"]);assert(/they have/.test(r["they've"]),r["they've"]);assert(/we would\/had/.test(r["we'd"]));assert(/I am/.test(r["I'm"]));
assert(/he is\/has/.test(r["he's"]),r["he's"]);assert(/let us/.test(r["let's"]));assert(/do not/.test(r["don't"])&&/cannot/.test(r["can't"])&&/will not/.test(r["won't"])&&/is not/.test(r["isn't"]));
assert(/could have/.test(r["could've"])&&/who is\/has/.test(r["who's"])&&/it will/.test(r["it'll"])&&/there is\/has/.test(r["there's"]));
assert(r["John's"]===null&&r["o'clock"]===null&&r["rock'n"]===null&&r["y'all"]===null,'kısaltma olmayanlar');
assert(Array.isArray(r.gtx)&&/-eceğim/.test(r.gtx[0])&&!r.gtx.some(x=>/hasta|kötü/i.test(x)),JSON.stringify(r.gtx));assert(/-miş|-mış/.test(r.sent),r.sent);assert(r.ask==="-sin","gloss: "+r.ask);
assert(r.n1===2&&/-eceğim/.test(r.tr)&&r.old==='Hasta, kötü, hasta'&&r.rob==='soymak'&&r.n2===0&&r.ill==='hasta','migration '+JSON.stringify([r.n1,r.tr,r.old,r.rob,r.n2]));
assert(r.wc==='s1 l1','ill ile karışmaz: '+r.wc);
// Kart: I'll kartında "hasta/kötü" önerisi yok
await p.evaluate(()=>{D.words={};D.texts=[{id:'c',l:'en',n:'T',t:"And I'll start by stimulating your imagination.",trs:null}];cur=0;tab='lesson';mode='scroll';draw()});await p.waitForTimeout(500);
await p.evaluate(()=>{[...document.querySelectorAll('#txt .w')].find(e=>e.textContent.replace('’',"'")==="I'll").click()});await p.waitForSelector('#lxpk .lxpk-dict');await p.waitForTimeout(400);/* v821: pencere açıldıktan sonraki ilk 250 ms'de dokunuş sayılmaz */await p.click('#lxpk .lxpk-dict');/* v682: ilk dokunuş küçük pencere, kart 'Sözlük ›' ile */await p.waitForSelector('#sh .chip',{timeout:5000});await p.waitForTimeout(600);
const chips=await p.evaluate(()=>[...document.querySelectorAll('#sh .chips .chip')].map(e=>e.textContent));console.log('chips',JSON.stringify(chips));
assert(chips.length&&chips.some(c=>/-eceğim/.test(c))&&!chips.some(c=>/hasta|kötü|rahatsız|fena|zararlı/i.test(c)),JSON.stringify(chips));
assert(!err.length,err.join('|'));console.log('PASS');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
