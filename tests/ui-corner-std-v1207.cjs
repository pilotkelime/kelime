// v1207 (Kılavuz M18): köşe tuşları her yerde aynı. Kapat (✕) sağ üstte 44 px kare, köşe 12, simge 20 px ve tam ortada; Geri sol üstte 44 px kare, köşe 12, simge 22 px; Ayarlar (⚙) simgesi 22 px.
// Menü yerleri: sayfa düzeni ve tam ekran ders menüsünde Okuma'da (Görünüm'de değil), Kelimeye bakınca Kelime penceresinde, Sözlük görünümü Ayarlar'da Sözlük başlığında.
// İngilizce ve Almanca, açık ve koyu tema, 384 ve 340 genişlik.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
const SH=[['ders-ayar',"mode='read';openL(0);await W(500);readerPrefsMenu();await W(400)"],['ders-menu',"mode='read';openL(0);await W(500);rdMenu();await W(400)"],
 ['tema',"go('home');await W(400);openThemeSheet();await W(400)"],['dil',"go('home');await W(400);lxLangSheet();await W(400)"],['lib-sira',"go('lib');await W(400);libSortMenu();await W(400)"],
 ['calisma-ayar',"go('study');await W(500);openStudySettings();await W(400)"],['playlist-ayar',"go('pl');await W(400);plOpts();await W(400)"],['rozet',"go('stats');await W(400);lxBadgeSheet(D.lang);await W(400)"],
 ['ui-gorunum',"go('settings');await W(400);lxTypeOpen('ui');await W(400)"],['sozluk-gorunum',"go('settings');await W(400);lxTypeOpen('dict');await W(400)"],
 ['kelime-karti',"go('dict');await W(400);document.querySelector('#dlist .drow').click();await W(500)"],['lexi-tekrar',"startRev('@L:'+D.lang);await W(700)"],['ana',"go('home');await W(400)"],['ders',"mode='read';openL(0);await W(500)"]];
const X='.rp-close,.lx-mx,.lx-langsh-x,.lx-tclose,.lx-std-x,#z.ic',B='.lx-back,button.lxb-x,.rtop-anki>.rback',G='.lx-icon-btn,.study-gear,.vl-settings-btn';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let n=0;
for(const [theme,width,l] of [['light',384,'en'],['dark',384,'de'],['light',340,'de'],['dark',340,'en']]){const ctx=await b.newContext({serviceWorkers:'block',viewport:{width,height:824},colorScheme:theme,isMobile:true,hasTouch:true});await ctx.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|allow-same-origin/.test(String(e)))errs.push(String(e))});p.on('dialog',d=>d.dismiss().catch(()=>{}));
 for(const [name,setup] of SH){await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
  const r=await p.evaluate(async({setup,theme,l,X,B,G})=>{const W=ms=>new Promise(r=>setTimeout(r,ms));window._lxNoTour=1;pickTheme(theme);D.lang=l;const s=l==='de'?'Der alte Leuchtturmwärter sprach selten mit jemandem im Dorf.':'The old lighthouse keeper rarely spoke to anyone in the village.';D.courses=[{id:'c1',l,n:'Kurs'}];
   D.texts=[{id:'r',l,c:'c1',n:'Ders',t:Array.from({length:30},()=>s).join(' ')}];D.words={};s.split(/\s+/).slice(1,5).map(w=>w.replace(/\W/g,'').toLowerCase()).forEach((w,i)=>D.words[l+':'+w]={w,l,s:1,lv:1+i,tr:'anlam '+i,en:'meaning '+i,ex:s,sc:{t:2,due:Date.now()-1000,ivl:3,fac:2500,reps:3,lapses:0,step:0}});DV++;save();
   await eval('(async()=>{'+setup+'})()');const R=e=>e.getBoundingClientRect(),cs=e=>getComputedStyle(e),vis=e=>R(e).width>0&&cs(e).visibility!=='hidden';
   const m=(sel)=>[...document.querySelectorAll(sel)].filter(vis).map(e=>{const a=R(e),i=e.querySelector('svg'),c=i&&R(i);return{w:Math.round(a.width),h:Math.round(a.height),r:cs(e).borderTopLeftRadius,ic:c?Math.round(c.width):0,dx:c?Math.round(Math.abs((c.left+c.width/2)-(a.left+a.width/2))):0,dy:c?Math.round(Math.abs((c.top+c.height/2)-(a.top+a.height/2))):0}});
   return{x:m(X),b:m(B),g:m(G),ow:document.scrollingElement.scrollWidth-innerWidth}},{setup,theme,l,X,B,G});
  const tag=theme+' '+width+' '+l+' '+name+' '+JSON.stringify(r);
  for(const v of r.x){assert(v.w===44&&v.h===44&&v.r==='12px'&&v.ic===20&&v.dx<=1&&v.dy<=1,'kapat '+tag);n++}
  for(const v of r.b){assert(v.w===44&&v.h===44&&v.r==='12px'&&v.ic===22,'geri '+tag);n++}
  for(const v of r.g){assert(v.w>=36&&v.ic===22&&v.dx<=1,'ayarlar '+tag);n++}
  assert(r.ow<=0,'taşma '+tag)}
 // Menü yerleri
 await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
 const M=await p.evaluate(async l=>{const W=ms=>new Promise(r=>setTimeout(r,ms));window._lxNoTour=1;D.lang=l;D.texts=[{id:'r',l,n:'Ders',t:'One two three. '.repeat(40)}];DV++;mode='read';openL(0);await W(500);
  const keys=t=>{window.readerPrefTab=t;readerPrefsMenu();return[...document.querySelectorAll('#sh2 details.rp-sec')].map(d=>d.dataset.k)};const o={read:keys('read'),theme:keys('theme')};
  o.pkResume=!!document.querySelector('#sh2 details.rp-sec[data-k="KELİME PENCERESİ"]');window.readerPrefTab='read';readerPrefsMenu();o.pkResume=!!document.querySelector('#sh2 details.rp-sec[data-k="KELİME PENCERESİ"] input[onchange*="vCardResume"]');document.getElementById('sh2')?.remove();
  go('settings');await W(300);o.groups=[...document.querySelectorAll('#v h4.lx-sgroup')].filter(h=>!h.closest('dialog')).map(h=>[h.textContent,[...(h.nextElementSibling?.querySelectorAll(':scope>.lx-setrow b,:scope>details>summary b,:scope>label b')||[])].map(b=>b.textContent)]);
  return o},l);
 assert.deepEqual(M.read.slice(0,3),['OKUMA MODU','SAYFA MODU DÜZENİ','TAM EKRAN OKUMA'],JSON.stringify(M.read));assert(!M.theme.includes('SAYFA MODU DÜZENİ')&&!M.theme.includes('TAM EKRAN OKUMA'),JSON.stringify(M.theme));
 assert(!M.read.includes('KELİMEYE BAKINCA')&&M.pkResume,'kelimeye bakınca kelime penceresinde');
 const g=Object.fromEntries(M.groups.map(([h,r])=>[h,r]));assert.deepEqual(g['Görünüm'],['Tema ve renk','Uygulama görünümü'],JSON.stringify(g));assert.equal(g['Sözlük'][0],'Sözlük görünümü');
 assert(!errs.length,errs.join());await ctx.close()}
assert(n>100,'ölçülen tuş sayısı '+n);console.log('OK',n);await b.close()})();
