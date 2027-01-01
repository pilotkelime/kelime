// v926: ders bitişinden çalışma: yalnız öğrenilen kelimeler (listeyle aynı sayı), zayıf önce, sırayla; geri dönünce bitiş ekranı ve döngü yok.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const L of ['en','de'])for(const kind of ['ses','metin'])for(const via of ['x','geri']){
const p=await(await b.newContext({viewport:{width:412,height:891},hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))errs.push(e.message)});
await p.route(/translate|wiktionary|youtube|googleapis|ytimg|wikipedia|mymemory|x\.test/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
await p.evaluate(([L,kind])=>{D.lang=L;const lw='court statute liability provision expose disclosure verdict tribunal clause ruling appeal witness'.split(' '),known='house garden window'.split(' '),ign='uhm brrr'.split(' ');D.words={};
 lw.forEach((w,i)=>D.words[L+':'+w]={w,l:L,s:1,lv:4-(i%4),tr:'anlam'+i,ex:'The '+w+' is here.',sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0}});known.forEach(w=>D.words[L+':'+w]={w,l:L,s:2,lv:5,tr:'bilinen '+w});ign.forEach(w=>D.words[L+':'+w]={w,l:L,s:3,tr:'yok'});
 D.words[L+':courts']={w:'courts',l:L,s:1,lv:1,of:L+':court',tr:'mahkemeler'};D.words[L+':clauses']={w:'clauses',l:L,s:1,lv:1,of:L+':clause',tr:'maddeler'};
 const t=[...lw,...known,...ign,'courts','clauses'].join(' ')+'.';D.courses=[{id:'c1',l:L,n:'Kurs'}];D.texts=[0,1].map(i=>({id:'t'+i,l:L,c:'c1',n:'Ders '+i,t,so:i,...(kind==='ses'?{au:'https://x.test/a.mp3',cues:[{a:0,b:2,t},{a:2,b:4,t}]}:{})}));save();go('lib');openC('c1')},[L,kind]);await p.waitForTimeout(400);
await p.evaluate(k=>openL(0,k==='metin'),kind);await p.waitForTimeout(500);
const base=await p.evaluate(()=>lxRouteDepth);
const fin=()=>p.evaluate(k=>{D.rdAutoKnown=false;k==='ses'?vlFinish():lessonDone(0)},kind);await fin();await p.waitForTimeout(400);
const small=await p.evaluate(()=>[...document.querySelectorAll('.lx-fin-study>small')].pop().textContent);assert(/12 kelime/.test(small),L+kind+': '+small);
const snap=()=>p.evaluate(()=>({tab,fin:!!document.querySelector('.lx-fin-study'),depth:lxRouteDepth,lws:!!lessonWordStudy}));
assert.equal(await p.locator('.lx-fin-tiles button:not([disabled])').count(),11);
for(const m of ['learn','fc','match','test','cloze','build','write','dict','fast','weak']){
 await p.locator(`.lx-fin-tiles [data-study=${m}]`).click();await p.waitForTimeout(450);
 const s=await p.evaluate(()=>({tab,mode,pool:pool0().map(w=>w.w),lv:lxOrd(pool0()).map(w=>w.lv)}));assert.equal(s.tab,'study');assert.equal(s.pool.length,12);assert(!s.pool.some(w=>/house|garden|window|uhm|brrr|courts|clauses/.test(w)),s.pool.join());assert.deepEqual(s.lv,[...s.lv].sort((a,b)=>a-b),'zayıf önce');
 if(s.mode==='match'){const g=await p.evaluate(()=>{mStart();const a=q.pick.map(w=>w.w),la=q.pick.map(w=>w.lv);q={match:true,phase:'start'};mStart();return{a,la,b:q.pick.map(w=>w.w)}});assert(Math.max(...g.la)<=2,'ilk oyun en zayıflar '+g.la);assert(!g.a.some(w=>g.b.includes(w)),'ikinci oyun kalanlar')}
 if(s.mode==='fc'){const lv=await p.evaluate(()=>q.list.map(w=>w.lv));assert.deepEqual(lv,[...lv].sort((a,b)=>a-b),'kart zayıf önce')}
 if(s.mode==='build')assert(/Cümle 1 \//.test(await p.locator('#p').innerText()));
 if(s.mode==='learn'){const lv=await p.evaluate(()=>q.round.map(k=>D.words[k].lv));assert(Math.max(...lv)<=3)}
 if(s.mode==='test'){const lv=await p.evaluate(()=>makeTest(lxOrd(pool0()),6,['wr']).map(x=>x.w.lv));assert(Math.max(...lv)<=2,'test zayıflar '+lv)}
 // mod değiştir, sonra çık
 await p.evaluate(()=>setMode('fc'));await p.waitForTimeout(150);await p.evaluate(()=>setMode('learn'));await p.waitForTimeout(150);
 if(via==='x')await p.locator('.study-back').click();else await p.goBack();await p.waitForTimeout(500);
 const r=await snap();assert(r.fin&&r.tab===(kind==='ses'?'vlesson':'lesson')&&!r.lws&&r.depth===base,`${L} ${kind} ${via} ${m} `+JSON.stringify(r)+' base '+base);
}
// Kursu gözden geçir → geri = bitiş ekranı
await p.getByText('Kursu gözden geçir').click();await p.waitForTimeout(450);assert.equal(await p.evaluate(()=>tab),'course');await p.goBack();await p.waitForTimeout(450);{const r=await snap();assert(r.fin&&r.depth===base,'kurstan geri '+JSON.stringify(r))}
assert(/Oluşturulan Lexi/.test(await p.evaluate(()=>document.body.innerText)));
await p.locator('.lxfin-like .up').click();assert.equal(await p.evaluate(()=>D.texts[cur].lk),1);await p.locator('.lxfin-like .dn').click();assert.equal(await p.evaluate(()=>[D.texts[cur].lk,document.querySelectorAll('.lxfin-like .on').length].join()),'-1,1');await p.locator('.lxfin-like .dn').click();assert.equal(await p.evaluate(()=>D.texts[cur].lk),undefined);await p.locator('.lxfin-like .up').click();
if(process.env.SHOT&&via==='x')await p.screenshot({path:process.env.SHOT+`/fin-${L}-${kind}.png`});
// dersten çıkış: tek geri / tek ✕ ile kurs sayfası, çalışma bir daha açılmaz; bir geri daha kursların listesi
const seen=[];if(via==='x')await p.locator('.lxfin-x:not(.lxfin-home)').click();else await p.goBack();await p.waitForTimeout(500);seen.push(await p.evaluate(()=>tab));assert.equal(seen[0],'course',seen.join());assert(!await p.evaluate(()=>!!document.querySelector('.lx-fin-study')));
await p.goBack();await p.waitForTimeout(450);seen.push(await p.evaluate(()=>tab));assert.equal(seen[1],'lib',seen.join());await p.evaluate(()=>openC('c1'));await p.waitForTimeout(300);
// sıradaki ders → geri = kurs (biten ders yeniden açılmaz)
await p.evaluate(k=>openL(0,k==='metin'),kind);await p.waitForTimeout(400);await fin();await p.waitForTimeout(400);await p.locator('.lxfin-next').click();await p.waitForTimeout(450);assert.equal(await p.evaluate(()=>cur),1);await p.goBack();await p.waitForTimeout(450);assert.equal(await p.evaluate(()=>tab),'course','sıradaki dersten geri');
assert(!errs.length,errs.join());console.log('ok',L,kind,via,seen.join('>'));await p.close()}
await b.close();console.log('OK lesson-finish-study-v926')})().catch(e=>{console.error(e.message);process.exit(1)});
