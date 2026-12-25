// v761: Kart onarımı sade — ekranda yalnız Metin (eksikleri bul/indir, yükle), Resim · Gemini ve kısa "Diğer araçlar" (geri al, Anki planı).
// Eski araçlar gizli kapta durur (silinmedi). Tekrar ekranındaki mod adı "Atölye". en/de/ru aynı.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),out={};
 for(const l of ['en','de','ru']){D.lang=l;D.words[l+':x']={w:'x',l,s:1,lv:1,tr:'anlam',en:'m',ex:'Örnek x.',imgs:['']};DV++;go('repair');await W(500);
  const more=document.querySelector('.lx-rep-more');more.open=true;await W(150);
  const vis=e=>e.offsetParent!==null,btn=[...document.querySelectorAll('#v button')].filter(e=>vis(e)&&!e.closest('.lx-gap-list')).map(e=>e.textContent.replace(/\s+/g,' ').trim().replace(/\(.*$/,'').replace(/sıradaki.*$/,'').trim());
  out[l]={btn,legacy:!!document.getElementById('lxRepLegacy')&&document.getElementById('lxRepLegacy').hidden,kept:['bjson','lxRepairStatus','lxAudit'].every(i=>document.getElementById(i)),
   ov:document.scrollingElement.scrollWidth-innerWidth,dup:btn.filter((x,i)=>x&&btn.indexOf(x)!==i)}}
 D.lang='en';go('rev');await W(400);out.rev=document.querySelector('#v').textContent;return out});
console.log(JSON.stringify(r.en));
for(const l of ['en','de','ru']){const x=r[l];assert(x.legacy&&x.kept,l+': eski araçlar gizli ama silinmedi');
 for(const t of /* v939: düğme adında emoji yok; v946 (M8): Anki planı → Lexi planı */['Eksikleri bul','İndir','Düzeltme dosyasını yükle','Son düzeltmeyi geri al','Lexi planını sıfırla','Sıfırlamayı geri al'])assert(x.btn.includes(t),l+': '+t);
 assert(!x.btn.some(t=>/partiyi kopyala|Yanıtı uygula|Kart onarım dosyasını seç|Bağlı kartları|Kart inceleme|Görselleri Gemini|Otomatik hazırla|Tür uyumsuzluğunu/.test(t)),l+': eski akışlar görünmüyor '+x.btn.join(' | '));
 assert.deepStrictEqual(x.dup,[],l+': tekrar eden düğme yok');assert(x.ov<=1,l+': taşma yok')}
assert.deepStrictEqual(r.en.btn.filter(t=>!/İngilizce|Almanca|Rusça|🇬🇧|🇩🇪/.test(t)),r.ru.btn.filter(t=>!/İngilizce|Almanca|Rusça|🇬🇧|🇩🇪/.test(t)),'en ve ru aynı düğmeler');
assert(/Atölye/.test(r.rev)&&!/LingQ modu/.test(r.rev),'mod adı');assert(!errs.length,errs.join());console.log('OK repair-menu-v761');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
