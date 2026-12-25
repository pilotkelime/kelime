// v979 (Kılavuz M13, 4. adım): açılan pencerelerde Kapat (✕) aynı kare kutu (44 px, köşe 12); alttaki ana tuşlar 48 px, köşe 12; seçenek tuşları köşe 12. Açık ve koyu tema.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
const SH=[['ders-ayar',"mode='read';openL(0);await W(500);readerPrefsMenu();await W(400)",1,1],['ders-menu',"mode='read';openL(0);await W(500);rdMenu();await W(400)",1,1],['ai',"mode='read';openL(0);await W(500);claudeMenu();await W(400)",1,0],
 ['kelimeler',"mode='read';openL(0);await W(500);document.querySelector('.vl-words-btn').click();await W(500)",0,1],['dict-filtre',"go('dict');await W(400);document.querySelector('.dtb.dtf').click();await W(400)",0,2],
 ['lib-sira',"go('lib');await W(400);libSortMenu();await W(400)",1,0],['lib-filtre',"go('lib');await W(400);libFilterSheet();await W(400)",0,1],['tema',"go('home');await W(400);openThemeSheet();await W(400)",1,0],['dil',"go('home');await W(400);lxLangSheet();await W(400)",1,0]];
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const theme of ['light','dark']){const ctx=await b.newContext({serviceWorkers:'block',viewport:{width:384,height:824},colorScheme:theme,isMobile:true,hasTouch:true});await ctx.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|allow-same-origin/.test(String(e)))errs.push(String(e))});p.on('dialog',d=>d.dismiss().catch(()=>{}));
 for(const [name,setup,nx,nf] of SH){await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
  const r=await p.evaluate(async({setup,theme})=>{const W=ms=>new Promise(r=>setTimeout(r,ms));pickTheme(theme);D.lang='en';const s='The old lighthouse keeper rarely spoke to anyone in the village.';D.courses=[{id:'c1',l:'en',n:'Kurs'}];
   D.texts=[{id:'r',l:'en',c:'c1',n:'Ders',t:Array.from({length:30},()=>s).join(' ')}];D.words={};['lighthouse','keeper','rarely'].forEach((w,i)=>D.words['en:'+w]={w,l:'en',s:1,lv:1+i,tr:'anlam '+i});DV++;
   await eval('(async()=>{'+setup+'})()');const R=e=>e.getBoundingClientRect(),cs=e=>getComputedStyle(e),vis=e=>R(e).width>0;
   const f=(sel)=>[...document.querySelectorAll(sel)].filter(vis).map(e=>Math.round(R(e).width)+'x'+Math.round(R(e).height)+'/'+cs(e).borderTopLeftRadius);
   return{x:f(':is(#sh2,#sh,#dfLayer,#lxThemeSheet) :is(.rp-close,.lx-mx,.sort-close,.lx-langsh-x,.lx-tclose)'),foot:f('#sh2 :is(.reader-prefs-foot>button,.lesson-words-close,.lfs-go),#dfLayer .dfx-b').map(x=>x.replace(/^\d+x/,'')),
    opt:[...document.querySelectorAll('#sh2 :is(.aisw>button,.lw-studybtn,.lw-filters>button,.rp-op,.lx-langrow-m,.lx-langrow-a,.lfs-grid>button,.lfs-list>button)')].filter(vis).map(e=>cs(e).borderTopLeftRadius),ow:document.scrollingElement.scrollWidth-innerWidth}},{setup,theme});
  const tag=theme+' '+name+' '+JSON.stringify(r);assert(r.x.length>=nx&&r.x.every(v=>v==='44x44/12px'),'kapat '+tag);assert(r.foot.length>=nf&&r.foot.every(v=>v==='48/12px'),'alt tuş '+tag);assert(r.opt.every(v=>v==='12px'),'seçenek '+tag);assert(r.ow<=0,'taşma '+tag)}
 assert(!errs.length,errs.join());await ctx.close()}
console.log('OK');await b.close()})();
