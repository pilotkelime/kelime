// Ekle → Dosya: birden fazla .json ders paketi tek seferde, seviye sırasıyla eklenir; bozuk dosya diğerlerini engellemez.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
await p.evaluate(()=>{D.lang='de';D.courses=[];D.texts=[];tab='add';draw()});await p.waitForTimeout(300);
assert.strictEqual(await p.locator('#lxDrop input[type=file]').getAttribute('multiple')!==null,true,'multiple');
const pk=(n,lv,id)=>JSON.stringify({kind:'kelime-dersleri',v:2,courses:[{l:'de',n,lqid:id,lvl:lv,lessons:[{n:n+' 1',lqid:id*10+1,pos:0,sents:[['Das ist ein Satz.','Bu bir cümle.'],['Noch ein Satz hier.','Bir tane daha.']]},{n:n+' 2',lqid:id*10+2,pos:1,sents:[['Zweite Lektion Text.','İkinci ders.']]}]}]});
await p.setInputFiles('#lxDrop input[type=file]',[
 {name:'lexora-lingq-almanca-ileri1.json',mimeType:'application/json',buffer:Buffer.from(pk('Kurs C',5,3))},
 {name:'lexora-lingq-almanca-baslangic1.json',mimeType:'application/json',buffer:Buffer.from(pk('Kurs A',1,1))},
 {name:'lexora-lingq-almanca-orta1.json',mimeType:'application/json',buffer:Buffer.from(pk('Kurs B',3,2))},
 {name:'bozuk.json',mimeType:'application/json',buffer:Buffer.from('{bozuk')},
 {name:'x.txt',mimeType:'text/plain',buffer:Buffer.from('merhaba')}]);
await p.waitForTimeout(1500);
const r=await p.evaluate(()=>({courses:D.courses.map(c=>c.n).join(),n:D.texts.length,at:D.courses.map(c=>c.at||0),busy:(document.querySelector('#busy')||{}).innerText||''}));
assert.strictEqual(r.n,6,JSON.stringify(r));assert.deepStrictEqual(r.courses.split(',').sort(),['Kurs A','Kurs B','Kurs C']);
assert(/3 paket yüklendi/.test(r.busy),r.busy);assert(/bozuk\.json/.test(r.busy),'bozuk dosya raporlanmalı');assert(/atlandı/.test(r.busy));
assert(r.at[0]<=r.at[1]&&r.at[1]<=r.at[2],'sıra: baslangic→orta→ileri');
console.log('OK',JSON.stringify(r).slice(0,300),er.filter(e=>!/serviceWorker/.test(e)));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
