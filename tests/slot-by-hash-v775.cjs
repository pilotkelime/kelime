// v775: Gemini resim paketi — kart başlığı kök biçimi gösteren çekimli kelime (angriffen → 'der Angriff, -e') kutu etiketindeki parmak iziyle bulunur; 'sözlükte yok' denmez. en/de/ru.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(()=>{const out={};lxModelsHeal();
 for(const [l,key,head,word,ex] of [['de','de:angriffen','der Angriff, -e','Angriff','Er spricht von Angriffen 🔪.'],['en','en:mice','mouse – mice','mouse','Two mice 🐭 ran across the floor.'],['ru','ru:книги','книга','книга','Я читаю книги 📚 каждый день.']]){
  D.words[key]={w:key.slice(3),s:1,lv:1,tr:'anlam bir / anlam iki',en:'one / two',ex,aiSenses:[{ex,tr:'Çeviri.'},{ex:'Zweiter Satz 🙂.',tr:'İki.'}],note:{mid:'builtin',f:[head,'','<div>'+ex+'</div>','anlam bir / anlam iki','one / two','⭐ Noun']}};DV++;
  const info=lxSlotInfo(D.words[key]),tag=lxSlotTag(key,0,info[0].ex);
  const note=t=>({w:word,key:wkey(l,word),imgs:['x.png'],ex:[ex],means:['anlam bir'],tags:t});
  const a=lxSlotPlan([note(' '+tag+' Resim::Paket_01 ')],l),b2=lxSlotPlan([note(' Resim::Paket_01 ')],l),c=lxSlotPlan([note(' lxslot_1_zzzzzz ')],l);
  out[l]=[a.outside,a.ok.length,a.ok[0]&&a.ok[0].k,a.ok[0]&&a.ok[0].j,b2.outside,c.outside,(c.outNames||[]).length]}
 return out});
console.log(JSON.stringify(r));
for(const [l,k] of [['de','de:angriffen'],['en','en:mice'],['ru','ru:книги']])assert.deepStrictEqual(r[l],[0,1,k,0,1,1,1],l+': etiketteki izle doğru kelimeye yerleşir; izsiz ya da yanlış izli not eskisi gibi dışarıda sayılır '+JSON.stringify(r[l]));
assert(!errs.length,errs.join());console.log('OK slot-by-hash-v775');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
