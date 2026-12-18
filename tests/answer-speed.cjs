// v554: cevap hızı + sayaç: cevap diske hemen yazmaz, kart listesini yeniden taramaz, yeşil sayaç her tekrar cevabında düşer.
const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const now=Date.now(),DAY=864e5;D.words={};conf().rev.perDay=200;
 for(let i=0;i<1500;i++)D.words['en:w'+i]={w:'w'+i,l:'en',s:1,lv:3,tr:'x',hint:'h',ex:'e',deck:'D',addAt:now,sc:{t:2,ivl:9,due:now-DAY*(1+i%4),fac:2500,reps:3,lapses:0}};
 D.words['en:kid']={w:'kid',l:'en',s:1,lv:3,tr:'a / b',hint:'h',ex:'e',deck:'D',addAt:now,sc:{t:2,ivl:9,due:now-DAY,fac:2500,reps:3,lapses:0}};
 DV++;const o={seq:[]};let raw=0;const f=cardsRaw;window.cardsRaw=function(){raw++;return f.apply(this,arguments)};
 counts('@L:en');o.rawBefore=raw;let flushed=0;const fl=window.flush;
 rv={deck:'@L:en',ans:true,shown:now,undo:null};
 for(let i=0;i<12;i++){const c=nextCard('@L:en');rv.k=c[0];rv.cc=c[0];answer(i%5===0?1:3);o.seq.push(counts('@L:en').r+'/'+revDone('@L:en'))}
 o.rawAfter=raw;o.pending=!!saveT;
 // buyuk silme olmadan: bilinen (Biliyorum) kartı kuyruktan çıkmalı
 const c=nextCard('@L:en');rv.k=c[0];rv.cc=c[0];const before=counts('@L:en').r;answer(5);o.known=[before,counts('@L:en').r,D.words[c[0]].susp===true];
 return o});
console.log(JSON.stringify(r));
assert.strictEqual(r.rawAfter,r.rawBefore,'cevaplar kart listesini yeniden taramamalı');
assert.ok(r.pending,'yazma ertelenmiş olmalı (hemen flush yok)');
const rs=r.seq.map(x=>+x.split('/')[0]);for(let i=1;i<rs.length;i++)assert.ok(rs[i]<rs[i-1],'yeşil sayaç her tekrar cevabında düşmeli: '+r.seq.join(' '));
assert.deepStrictEqual(r.known,[r.known[0],r.known[0]-1,true],'Biliyorum kartı kuyruktan çıkmalı');
console.log('OK answer-speed');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
