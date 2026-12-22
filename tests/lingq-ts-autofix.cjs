// v783: LingQ zaman onarımı kendiliğinden çalışır. Gerçek paketten ("Wie heißt du...?", LingQ dersi 30971) tahmini zamanlı ders → LingQ zamanı;
// başlık 0–0,81 sn, ilk cümle 0,81'de başlar. Cümlesi farklı derse ve sesi kullanıcı dosyası olan derse dokunulmaz. İkinci çalıştırma 0 değişiklik.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:384,height:824},serviceWorkers:'block'})).newPage();
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined'&&window.lqTsRepair);
const r=await p.evaluate(async()=>{const J=await(await fetch('lqts-de.json')).json(),e=J.L['30971'];
 const S=['Wie heißt du...?','Ute: Hallo, guten Tag, ich heiße Ute, wie heißt du?'];const n=e[1].length;
 const mk=(id,extra)=>{const cues=[];for(let i=0;i<n;i++)cues.push({a:i*132/n,b:(i+1)*132/n,t:i===0?S[0]:i===n-1?'Tschüss Martina.':i===1?S[1]:'Satz '+i,tr:'çeviri '+i});return Object.assign({id,l:'de',n:S[0],lqid:30971,au:'https://x.invalid/a.mp3',dur:132,cues,cueEst:132,t:cues.map(q=>q.t).join(' ')},extra||{})};
 D.texts.push(mk('a'));const b2=mk('b',{auLocal:1});D.texts.push(b2);const c2=mk('c');c2.cues[0].t='Ganz anderer Titel';D.texts.push(c2);delete D.lqtsFix;
 const r1=await lqTsRepair(),a=D.texts.find(x=>x.id==='a'),r2=await lqTsRepair(),r3=await lqTsRepair(true);
 return{r1,r2,r3,a0:[a.cues[0].a,a.cues[0].b],a1:a.cues[1].a,aEnd:a.cues[n-1].b,est:a.cueEst,tr:a.cues[3].tr,b0:b2.cues[1].a,bEst:b2.cueEst,c0:c2.cues[1].a,want:[e[1][0],e[1][1],e[2]],flag:D.lqtsFix.de}});
assert.deepStrictEqual(r.a0,[0,0.81],'başlık 0–0,81');assert.strictEqual(r.a1,0.81);assert.strictEqual(r.aEnd,r.want[2]);assert.strictEqual(r.est,undefined,'tahmin işareti silindi');assert.strictEqual(r.tr,'çeviri 3','çeviri korunur');
assert.strictEqual(r.r1.fixed,1);assert(r.b0>5&&r.bEst===132,'kullanıcı sesli derse dokunulmaz');assert(r.c0>5,'cümlesi farklı derse dokunulmaz');
assert.strictEqual(r.r2.fixed,0);assert.strictEqual(r.r3.fixed,0,'ikinci çalıştırma 0 değişiklik');assert.strictEqual(r.flag,1);
console.log('OK lingq-ts-autofix',JSON.stringify(r.r1));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
