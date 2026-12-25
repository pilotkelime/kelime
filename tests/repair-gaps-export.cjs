// v759: Kart onarımı → Metin: tek düğme "Eksiği olan kartları bul ve indir". Eksik yoksa dosya inmez; varsa yalnız eksiği olan kartlar
// (anlam kartlarıyla birlikte) ve her kartın eksik listesi iner. "Sıradaki 1000 kart" akışı ekranda yok. en/de/ru.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert'),zlib=require('zlib');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));window.confirm=()=>true;const out={};
 const files=[];const oc=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.download){files.push([this.download,this.href])}else oc.call(this)};
 D.words={};const S={en:['house','This is my <b>house</b> 🏠 near the old river.'],de:['Haus','Das ist mein <b>Haus</b> 🏠 am alten Fluss.'],ru:['дом','Это мой <b>дом</b> 🏠 у старой реки.']};
 // tam kart: düzeltme şablonuyla yazılır → eksiksiz olmalı
 for(const l of ['en','de','ru']){const [w,ex]=S[l],k=l+':'+w.toLowerCase();D.words[k]={w,l,s:1,lv:1};
  aiApply(k,{pos:'Noun',cefr:'A1',freq:3,category:'Günlük',hint:'<b>'+w+'</b> için ipucu',forms:l==='de'?'das Haus, Häuser':undefined,senses:[{tr:'ev',en:'home',sentence:ex,sentence_tr:'Bu benim eski nehrin yanındaki <b>evim</b>.'}]});D.words[k].cefr='A1';D.words[k].category='Günlük'}
 DV++;go('repair');await W(600);
 await W(600);out.info0=document.getElementById('lxGapInfo').textContent;out.get0=document.getElementById('lxGapGet').disabled; out.btn=[...document.querySelectorAll('#v button')].map(e=>e.textContent.trim());
 const before=lxFixRows('en').length+lxFixRows('de').length+lxFixRows('ru').length;
 await lxClaudeExport('gaps');await W(100);out.clean={before,files:files.length,msg:document.getElementById('lxClaudeStatus').textContent};
 // eksik kartlar: her dilde biri (cümlesi ve ipucu yok)
 for(const l of ['en','de','ru'])D.words[l+':eksik']={w:'eksik',l,s:1,lv:1,tr:'bir anlam',en:'x'};
 DV++;go('repair');await W(1200);out.info1=document.getElementById('lxGapInfo').textContent;{const g=document.getElementById('lxGapGet');out.get1=g.textContent+'|'+g.disabled}document.getElementById('lxGapFind').click();await W(900);out.info2=document.getElementById('lxGapInfo').textContent;const gi=document.getElementById('lxGapInfo').getBoundingClientRect();out.fit=gi.left>=0&&gi.right<=innerWidth&&document.documentElement.scrollWidth<=innerWidth;await lxClaudeExport('gaps');await W(300);out.msg=document.getElementById('lxClaudeStatus').textContent;out.name=files[0]&&files[0][0];
 const buf=new Uint8Array(await (await fetch(files[0][1])).arrayBuffer());out.b64=btoa(String.fromCharCode(...buf));return out});
const raw=Buffer.from(r.b64,'base64'),j=JSON.parse((raw[0]===0x1f?zlib.gunzipSync(raw):raw).toString());assert(/\.json$/.test(r.name),'küçük dosya düz json');assert(Array.isArray(j.talimat)&&/lexora-claude-fix-v1/.test(j.talimat.join())&&/issues/.test(j.talimat[0]),'talimat dosyada');const keys=Object.keys(j.words).sort();
console.log(JSON.stringify({btn:r.btn.slice(0,12),clean:r.clean,msg:r.msg,name:r.name,keys,issues:(j.words['en:eksik']||{}).issues}));
assert(r.btn.includes('Eksikleri bul')&&r.btn.includes('İndir')/* icons.js düğmedeki emojiyi simgeye çevirir; metin emojisiz kalır */,'bul ve indir ayrı düğme: '+r.btn.join('|'));assert(r.get0===true&&r.get1==='İndir (3)|false','indir: eksik yokken kapalı, varken sayılı: '+r.get0+' '+r.get1);assert(/3 kartta/.test(r.info2),'Bul düğmesi yeniden tarar: '+r.info2);assert(!r.btn.some(t=>/sıradaki 1000|indirme geçmişini/.test(t)),'"sıradaki 1000 kart" akışı ekranda yok');
assert.strictEqual(r.clean.before,0,'şablonla yazılan kart üç dilde de eksiksiz');assert.strictEqual(r.clean.files,0,'eksik yokken dosya inmez');assert(/eksiği olan kart yok/.test(r.clean.msg),r.clean.msg);
assert.deepStrictEqual(keys,['de:eksik','en:eksik','ru:eksik'],'yalnız eksiği olan kartlar, üç dilden');assert(/3 kartta metin eksiği/.test(r.msg),r.msg);assert(/eksik-kartlar/.test(r.name));
assert(Array.isArray(j.words['en:eksik'].issues)&&j.words['en:eksik'].issues.length>0,'eksik listesi dosyada');
assert.deepStrictEqual(j.words['en:eksik'].issues.map(x=>x.replace(/\d+/g,'N')),j.words['de:eksik'].issues.map(x=>x.replace(/\d+/g,'N')).filter(x=>!/[Aa]rtikel/.test(x)),'aynı eksik üç dilde aynı adla');
assert(/Metin eksiği olan kart yok/.test(r.info0),'eksik yokken sayı satırı: '+r.info0);assert(/3 kartta metin eksiği var/.test(r.info1)&&/🇬🇧 1 · 🇩🇪 1 · 🇷🇺 1/.test(r.info1),'ekran açılınca sayı: '+r.info1);assert(r.fit,'sayı satırı ekrana sığar');assert(!errs.length,errs.join());console.log('OK repair-gaps-export');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
