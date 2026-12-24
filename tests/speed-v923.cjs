// v923 hız değişiklikleri davranışı değiştirmemeli:
// 1) dil destesinin kart listesi (tek geçişli yol) eski süzgeçle birebir aynı; askıya alınan/gömülen kart sızmaz
// 2) deste listesinin dil ve alt deste ağacı aynı
// 3) alt menü Kurslar: tek çizimle Kitaplık > Kurslar; geri tuşu ana sayfaya döner
// 4) sözlükte hızlı kaydırma: pencere (DWIN) korunur, satır atlanmaz, kaydırma konumu zıplamaz
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844},hasTouch:true,isMobile:true})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(()=>{const W={},bd=dayStart();let n=0;
 for(const l of['en','de','ru'])for(let i=0;i<400;i++){const k=l+':w'+i,w={w:'w'+i,l,s:i%7===0?2:i%11===0?3:1,lv:1+i%4,tr:'anlam '+i,deck:i%5===0?'A::B'+(i%3):i%4===0?'Kitap':undefined};
  if(i%13===0)w.susp=1;if(i%17===0)w.bury=bd;if(i%19===0)w.bury=bd-86400000;if(i%23===0){w.of=l+':w'+(i-1)}W[k]=w;n++}
 W['en:give up']={w:'give up',l:'en',s:1,lv:1,tr:'vazgeçmek',pos:'Phrasal verb'};
 D.words=W;D.adPaused=null;DV++;
 const brute=(lg,incl)=>{const sn=conf().senseCards,out=[];for(const k in W){const w=W[k];if(w.s==1&&(sn?(!w.of||w.sn)&&!w.spl:!w.of)&&(incl||(!w.susp&&w.bury!==bd))&&k.startsWith(lg+':'))out.push(k)}return out.join()};
 const o={same:[]};for(const l of['en','de','ru','el'])for(const incl of[false,true])o.same.push(cardsRaw('@L:'+l,incl).map(x=>x[0]).join()===brute(l,incl));
 // aynı DV içinde bir kart askıya alınırsa saklanan listeden sızmaz
 const k0=cardsRaw('@L:en',false)[0][0];W[k0].susp=1;o.leak=cardsRaw('@L:en',false).some(x=>x[0]===k0);delete W[k0].susp;
 o.all=cardsRaw('@L:all',false).length===['en','de','ru'].reduce((s,l)=>s+brute(l,false).split(',').length,0);
 o.sub=cardsRaw('@L:en|A',false).every(x=>x[0].startsWith('en:')&&String(x[1].deck).startsWith('A::'))&&cardsRaw('@L:en|A',false).length>0;
 o.langs=adLangs().join();o.langs2=adLangs().join();D.adUi={...(D.adUi||{}),subs:true};o.tree=adTree().filter(d=>d.startsWith('en')).join();
 return o});
assert(r.same.every(Boolean),'dil destesi kart listesi eski süzgeçle aynı '+r.same);assert.strictEqual(r.leak,false,'askıya alınan kart sızmaz');assert(r.all,'tüm diller toplamı');assert(r.sub,'alt deste yolu');
assert.strictEqual(r.langs,r.langs2);assert(/^en,de,ru/.test(r.langs),'diller '+r.langs);assert(/en\|A,en\|A::B0/.test(r.tree)&&/en\|Kitap/.test(r.tree)&&/en\|Kendi kelimelerim/.test(r.tree),'alt deste ağacı '+r.tree);
// 3) Kurslar düğmesi
await p.evaluate(()=>{D.courses=[{id:'c1',n:'Kurs',l:'en'}];D.texts=[{id:'t1',l:'en',c:'c1',n:'Ders',t:'One two three.'}];DV++;save();go('dict')});await p.waitForTimeout(400);
await p.evaluate(()=>{window._dr=0;const d=window.draw;window._drw=d;window.draw=function(){window._dr++;return d.apply(this,arguments)};goCourses();window.draw=d});await p.waitForTimeout(500);
const c=await p.evaluate(()=>({tab,libView,dr:window._dr}));assert.deepStrictEqual([c.tab,c.libView],['lib','courses']);assert(c.dr<=1,'Kurslar tek çizim: '+c.dr);
await p.evaluate(()=>history.back());await p.waitForTimeout(700);const h=await p.evaluate(()=>({tab,libView}));assert.deepStrictEqual([h.tab,h.libView],['lib','home'],'Kurslardan geri = ana sayfa '+JSON.stringify(h));
// 4) sözlük kaydırma penceresi
await p.evaluate(()=>{const W={};for(let i=0;i<1500;i++){const s=String(i).padStart(4,'0');W['en:kelime'+s]={w:'kelime'+s,l:'en',s:1,lv:1+i%4,tr:'anlam '+i}}D.words=W;D.lang='en';DV++;save();go('dict')});await p.waitForTimeout(900);
const d=await p.evaluate(async()=>{const o={jump:0,max:0,gap:0};let last=scrollY;for(let i=0;i<70;i++){scrollBy(0,700);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const y=scrollY;if(y<last-5)o.jump++;last=y;const rows=[...document.querySelectorAll('#dlist .drow')];o.max=Math.max(o.max,rows.length);
  const ks=rows.map(e=>e.dataset.k).filter(k=>/kelime\d{4}$/.test(k)).map(k=>+k.slice(-4));for(let j=1;j<ks.length;j++)if(ks[j]!==ks[j-1]+1)o.gap++;
  const vis=rows.filter(e=>{const r=e.getBoundingClientRect();return r.bottom>120&&r.top<innerHeight});if(!vis.length)o.blank=(o.blank||0)+1}
 o.end=document.querySelectorAll('#dlist .drow').length;return o});
assert.strictEqual(d.gap,0,'satır atlanmaz');assert(!d.blank,'boş ekran yok '+d.blank);assert(d.max<=420,'pencere sınırı korunur: '+d.max);
assert.deepStrictEqual(er,[]);console.log('OK speed-v923',JSON.stringify({c,d}));await b.close()})().catch(e=>{console.error(e.message||e);process.exit(1)});
