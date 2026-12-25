// v978 (Kılavuz M13, 3. adım): ana sayfa, sözlük araç satırı, ayarlar, Veri Merkezi ve ekleme ekranında yazılı tuşlar ve simge kutuları aynı köşe (12 px), geri tuşu 44 px kare kutu; yatay taşma yok. Açık ve koyu tema.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const theme of ['light','dark'])for(const [w,h] of [[384,824],[340,730]]){
 const ctx=await b.newContext({serviceWorkers:'block',viewport:{width:w,height:h},colorScheme:theme});await ctx.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|allow-same-origin/.test(String(e)))errs.push(String(e))});
 await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
 const r=await p.evaluate(async theme=>{const W=ms=>new Promise(r=>setTimeout(r,ms));pickTheme(theme);D.lang='en';D.texts=[{id:'r',l:'en',n:'Ders',t:'One short sentence stands here.'}];D.words={'en:alfa':{w:'alfa',l:'en',s:1,lv:1,tr:'anlam'}};DV++;
  const R=e=>e.getBoundingClientRect(),cs=e=>getComputedStyle(e),out={};
  const SEL='.lx-btn,#v .lx-icon-btn,#v .dtool .dtb,.lx-lang-current,#v .sec>button,#v .dtadd,#v .lx-cta,#v .phead>button:first-child,#v .lx-back';
  for(const [n,f] of [['home',()=>go('home')],['dict',()=>go('dict')],['settings',()=>go('settings')],['bak',()=>go('bak')],['add',()=>{go('add');lxSetAddTab('text')}],['addv',()=>{go('add');lxSetAddTab('video')}]]){f();await W(450);
   const els=[...document.querySelectorAll(SEL)].filter(e=>R(e).width>0);
   out[n]={n:els.length,bad:els.filter(e=>cs(e).borderTopLeftRadius!=='12px').map(e=>e.className+':'+cs(e).borderTopLeftRadius),
    back:[...document.querySelectorAll('#v .phead>button:first-child,#v .lx-back')].filter(e=>R(e).width>0).map(e=>Math.round(R(e).width)+'x'+Math.round(R(e).height)),
    small:els.filter(e=>R(e).height<43.5).map(e=>e.className+':'+Math.round(R(e).height)),ow:document.scrollingElement.scrollWidth-innerWidth}}
  return out},theme);
 for(const n in r){const o=r[n],tag=`${theme} ${w} ${n} `+JSON.stringify(o);assert(o.n>=1&&!o.bad.length,'köşe '+tag);assert(o.back.every(x=>x==='44x44'),'geri '+tag);assert(!o.small.length,'küçük '+tag);assert(o.ow<=0,'taşma '+tag)}
 assert(r.settings.back.length&&r.bak.back.length&&r.add.back.length,'geri tuşu yok '+JSON.stringify(r));assert(!errs.length,errs.join());await ctx.close()}
console.log('OK');await b.close()})();
