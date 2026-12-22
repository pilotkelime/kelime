// v753: günlük yeni kart 20; her 20'lik blokta en çok 3 öbek (araya dağılmış), kalanlar tek kelime önem sırasıyla. en/de/ru aynı kural.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:400,height:850}})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(()=>{
 const out={};D.words={};D.conf=undefined;const c0=conf();c0.nm1=1;c0.newMinLv=1;
 out.perDay=c0.new.perDay;c0.new.perDay=35;out.kept=conf().new.perDay;// elle değişiklik korunur
 const W={en:['time','house','run','green','slowly'],de:['Zeit','Haus','laufen','grün','langsam'],ru:['время','дом','бежать','зелёный','медленно']};
 const P={en:['give up','look for','a lot of'],de:['zum Beispiel','auf jeden Fall','gar nicht'],ru:['потому что','как дела','до свидания']};
 const POS=['Noun','Noun','Verb','Adjective','Adverb'];
 for(const l of ['en','de','ru']){
  // 60 tek kelime (yıldız 3→1: önem azalır) + 40 öbek; öbekler en önemli olarak işaretli (eski düzen hepsini öne alırdı)
  for(let i=0;i<60;i++){const w=W[l][i%5]+(i<5?'':i);D.words[l+':'+w]={w,l,s:1,lv:1,tr:'x',en:'x',hint:'i',ex:'ö',cfx:1,pos:POS[i%5],tags:'Siklik::'+(i<20?3:i<40?2:1)}}
  for(let i=0;i<40;i++){const w=P[l][i%3]+(i<3?'':' '+i);D.words[l+':'+w]={w,l,s:1,lv:1,tr:'x',en:'x',hint:'i',ex:'ö',cfx:1,pos:i%2?'Phrase':'Noun',tags:'Siklik::3'}}
  DV++;_nq=null;window.NPV=(window.NPV||0)+1;
  const q=newQueue('@L:'+l,cards('@L:'+l)),isP=x=>wPhrase(x[0],x[1]),st=x=>+String(x[1].tags).slice(-1);
  const blocks=[];for(let i=0;i<q.length;i+=20)blocks.push(q.slice(i,i+20));
  const words=q.filter(x=>!isP(x)).map(st),first=blocks[0];
  out[l]={n:q.length,per:blocks.slice(0,5).map(B=>B.filter(isP).length),pos:first.map((x,i)=>isP(x)?i:-1).filter(i=>i>=0),
   wordOrder:words.every((v,i)=>!i||words[i-1]>=v),types:[...new Set(first.filter(x=>!isP(x)).map(x=>x[1].pos))].length,
   tail:blocks.slice(3).every(B=>B.every(x=>isP(x)||true)),all:new Set(q.map(x=>x[0])).size};
  out[l].quota=counts('@L:'+l).n}
 return out});
console.log(JSON.stringify(r));
assert.strictEqual(r.perDay,20,'günlük yeni kart bir kerelik 20');assert.strictEqual(r.kept,35,'elle değişiklik korunur');
for(const l of ['en','de','ru']){const x=r[l];
 assert.strictEqual(x.n,100,l+': hiçbir kart kaybolmaz');assert.strictEqual(x.all,100);
 assert.deepStrictEqual(x.per.slice(0,3),[3,3,3],l+': ilk bloklarda tam 3 öbek');
 assert.ok(x.per.slice(0,3).every(n=>n<=3));
 assert.deepStrictEqual(x.pos,[6,12,18],l+': öbekler araya dağılmış');
 assert.ok(x.wordOrder,l+': tek kelimeler önem sırasında');assert.ok(x.types>=3,l+': türler karışık');
 assert.ok(x.per[3]>3,l+': tek kelime bitince boş yerler öbekle dolar')}
console.log('PASS new-phrase-cap');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
