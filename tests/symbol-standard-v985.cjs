// v985 (Kılavuz M13, 5. adım): kelime kartında seviye tuşları hızlı bakış ve sözlük listesiyle aynı tip (yuvarlak, seviye renginde, seçili olan koyu halkalı);
// "Yok say" göz simgesi (adı okunur kalır); başlıktaki ses ve kapat 44 px kare kutu; anlam satırındaki bayraklar köşeli kalır, seviye tuşu gibi yuvarlak olmaz (v928, Pilot 26.12);
// Cümlelerim ve ipucu emoji yerine çizgi simge. Açık ve koyu tema; satır ortalı, taşma yok.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const theme of ['light','dark'])for(const w of [384,340]){const ctx=await b.newContext({serviceWorkers:'block',viewport:{width:w,height:824},isMobile:true,hasTouch:true});await ctx.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|allow-same-origin/.test(String(e)))errs.push(String(e))});
 await p.addInitScript(()=>{window._lxNoRowPeek=true})/* v1054: listede daire artık kelime penceresini açar; bu test küçük seviye seçiciyi dener */;await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
 const r=await p.evaluate(async theme=>{const W=ms=>new Promise(r=>setTimeout(r,ms));pickTheme(theme);D.lang='en';const s='The old lighthouse keeper rarely spoke to anyone in the village.';D.courses=[{id:'c1',l:'en',n:'Kurs'}];D.texts=[{id:'r',l:'en',c:'c1',n:'Ders',t:Array.from({length:12},()=>s).join(' ')}];
  D.words={'en:keeper':{w:'keeper',l:'en',s:1,lv:2,tr:'bekçi / kaleci',en:'guard / goalkeeper',ex:s,extr:'Çeviri.',hint:'İpucu',cfx:1,aiSenses:[{ex:s,tr:'Bir.'},{ex:'The keeper saved it.',tr:'İki.'}],sl:[2,1]},'en:rarely':{w:'rarely',l:'en',s:1,lv:3,tr:'nadiren',en:'seldom',ex:s,cfx:1}};conf().senseCards=true;DV++;
  const R=e=>e.getBoundingClientRect(),cs=e=>getComputedStyle(e),bg=e=>cs(e).backgroundColor,q=(s,root)=>[...(root||document).querySelectorAll(s)].filter(e=>R(e).width>0);
  mode='read';openL(0);await W(600);[...document.querySelectorAll('#v .w')].find(e=>/rarely/i.test(e.textContent)).click();await W(700);
  const pk=q('.lxpk .lxpk-lv button'),pop={};pk.forEach(e=>{const k=e.dataset.q||(e.dataset.a==='ign'?'0':'');if(k)pop[k]=bg(e)});const say=q('.lxpk .lxpk-say')[0];const sayR=say&&cs(say).borderTopLeftRadius;
  document.querySelector('.lxpk')?.remove();card('keeper');await W(900);const sh=document.querySelector('#sh');
  const lv=q('#sh .lvl>button'),sl=q('#sh .slv button[data-l]'),fl=q('#sh .slv button.sfb'),hd=q('#sh .lqh>.ic'),row=R(document.querySelector('#sh .lvl'));
  const m=e=>({l:e.dataset.l,w:Math.round(R(e).width),h:Math.round(R(e).height),rad:cs(e).borderTopLeftRadius,bg:bg(e),on:e.classList.contains('on'),bc:cs(e).borderTopColor,bs:cs(e).borderTopStyle});
  const ign=lv.find(e=>e.dataset.l==='0');
  return{pop,sayR,lv:lv.map(m),sl:sl.map(m),fl:fl.map(m),hd:hd.map(m),center:Math.round((R(lv[0]).left-row.left)-(row.right-R(lv[lv.length-1]).right)),ign:{svg:!!ign.querySelector('svg'),name:ign.getAttribute('aria-label'),txt:ign.textContent.trim()},
   pin:!!sh.querySelector('.seenhd svg.lx-pin'),bulb:!!sh.querySelector('.hintb svg.lx-bulb'),emoji:/📍|💡/.test(sh.querySelector('.seenhd').textContent+sh.querySelector('.hintb').textContent),fg:(()=>{const t=document.createElement('i');t.style.color='var(--fg)';sh.append(t);const c=cs(t).color;t.remove();return c})(),ow:document.scrollingElement.scrollWidth-innerWidth,shOw:sh.scrollWidth-sh.clientWidth}},theme);
 const tag=theme+' '+w+' '+JSON.stringify(r);
 {/* v990: çok anlamlı kartta genel sıranın başında iki bayrak var; 400 px altında seviyeler küçülür */const G=w<=340?33:w<=400?36:44;assert(r.lv.length===6&&r.lv.every(x=>x.w===G&&x.h===G&&x.rad==='50%'),'kart seviye satırı '+tag)}{const S=w<=350?29:w<=400?32:36;assert(r.sl.length===10&&r.sl.every(x=>x.w===S&&x.h===S&&x.rad==='50%'),'anlam seviye satırı '+tag)}
 for(const x of r.lv.concat(r.sl))if(r.pop[x.l])assert.strictEqual(x.bg,r.pop[x.l],'renk hızlı bakışla aynı değil '+x.l+' '+tag);
 assert(Object.keys(r.pop).length>=6,'hızlı bakış okunamadı '+tag);
 const on=r.lv.filter(x=>x.on);assert(on.length===1&&on[0].bc===r.fg&&on[0].bs==='solid','seçili halka '+tag);assert(r.lv.find(x=>x.l==='4').bs==='dotted','4 noktalı '+tag);
 assert(r.fl.length===4&&r.fl.every(x=>x.h>=40&&parseFloat(x.rad)<10),'bayrak kutusu köşeli kalır, yuvarlak olmaz (v928) '+tag);assert(r.hd.length===2&&r.hd.every(x=>x.w===44&&x.h===44&&x.rad==='12px'),'başlık '+tag);assert.strictEqual(r.sayR,'12px',tag);
 assert(r.ign.svg&&r.ign.name==='Yok say'&&r.ign.txt==='Yok say','yok say '+tag);assert(r.pin&&r.bulb&&!r.emoji,'iğne/ampul '+tag);assert(Math.abs(r.center)<=1,'ortalı değil '+tag);assert(r.ow<=0&&r.shOw<=0,'taşma '+tag);
 assert(!errs.length,errs.join());await ctx.close()}
console.log('OK');await b.close()})();
