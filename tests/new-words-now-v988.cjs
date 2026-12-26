// v988: "Şimdi bak" yeni eklenen, metni eksik kelimeleri hemen hazırlar; eski birikime, sarı bayraklıya ve hazır karta dokunmaz; anahtar yoksa hiçbir kartı değiştirmez.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxTxt&&window.lxNewNow);
const r=await p.evaluate(async()=>{const now=Date.now();D.words={};const W=(k,x)=>D.words[k]={w:k.slice(3),l:k.slice(0,2),s:1,lv:1,addAt:now,...x};
 W('en:calamari',{src:'elle',prep:1});W('de:Zug',{tr:'tren'});W('en:oldword',{addAt:now-30*864e5});W('en:flagged',{flag:2,tr:'a'});
 let calls=[];window.aiJson=async q=>{const w=/Target: "([^"]+)"/.exec(q)[1];calls.push(w);return{lemma:w,pos:'Noun',cefr:'B1',freq:2,hint:'ipucu',category:'Günlük',senses:[{tr:'anlam '+w,en:'syn',sentence:'I see the <b>'+w+'</b> 🦑 on the table today.',sentence_tr:'Bugün <b>anlam</b> görüyorum.',image_prompt:'x'}]}};
 localStorage.removeItem('kelime-ai');const before=JSON.stringify(D.words);const a=await lxNewNow();const same=before===JSON.stringify(D.words);
 localStorage.setItem('kelime-ai',JSON.stringify({key:'test',prov:'gemini'}));const c=await lxNewNow();const again=await lxNewNow();
 return{a,same,c,again,calls,old:!!D.words['en:oldword'].tr,fl:D.words['en:flagged'].tr,cal:D.words['en:calamari'].tr,zug:!!D.words['de:Zug'].note}});
console.log(JSON.stringify(r));
assert(r.a.nokey&&r.a.found===2&&r.same,'anahtar yoksa kart değişmez');assert.equal(r.c.ok,2);assert.deepEqual([...r.calls].sort(),['Zug','calamari']);assert.equal(r.again.found,0);
assert(!r.old&&r.fl==='a'&&r.cal==='anlam calamari'&&r.zug);assert.deepEqual(er,[]);await b.close();console.log('new-words-now-v988 OK')})().catch(e=>{console.error(e);process.exit(1)});
