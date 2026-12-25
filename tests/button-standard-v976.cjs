// v976 (Kılavuz M13): ders alt çubuğunda oynat tam ortada; iki yanında üçer tuş aynı boy, aynı köşe (12 px), aynı zemin; seçenek satırı ve sayfa okları aynı köşe.
// Okuma (rdctl) ve sesli ders (vlctl), en/de/ru, açık ve koyu tema, 384 ve 340 px genişlik.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const [w,h] of [[384,824],[340,730]])for(const theme of ['light','dark']){
 const ctx=await b.newContext({serviceWorkers:'block',viewport:{width:w,height:h},colorScheme:theme,isMobile:true,hasTouch:true});await ctx.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
 await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
 for(const l of ['en','de','ru'])for(const kind of ['read','audio']){
  const r=await p.evaluate(async({l,kind,theme})=>{const W=ms=>new Promise(r=>setTimeout(r,ms));localStorage.setItem('lexora-theme',theme);localStorage.setItem('lexora-vl-col','0');D.lang=l;
   const s='One short sentence stands here for the test.';const cues=Array.from({length:12},(_,i)=>({a:i*4,b:i*4+4,t:s}));
   D.texts=[{id:'r',l,n:'Ders',t:Array.from({length:40},()=>s).join(' ')},{id:'a',l,n:'Ses',t:cues.map(c=>c.t).join(' '),cues,au:'https://localhost.invalid/a.mp3',dur:48}];
   if(kind==='read'){mode='read';openL(0)}else{D.vlMode='page';openL(1)}await W(900);
   const R=e=>e.getBoundingClientRect(),q=s=>[...document.querySelectorAll('.vctl.vlctl '+s)].find(e=>R(e).width>0),bar=R(document.querySelector('.vctl.vlctl'));
   const side=['.vl-words-btn','.vl-speed','.vl-back','.vl-forward','.vcl','.vl-settings-btn'].map(q),pl=R(q('.vpl'));
   if(side.some(e=>!e))return{err:'eksik tuş'};
   const m=side.map(e=>{const r=R(e),c=getComputedStyle(e);return{x:Math.round(r.left*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height),y:Math.round(r.top),rad:c.borderTopLeftRadius,bg:c.backgroundColor}});
   const pills=[...document.querySelectorAll('.rd-pills>button,.vsb>button')].filter(e=>R(e).width>0).map(e=>getComputedStyle(e).borderTopLeftRadius+'/'+Math.round(R(e).height));
   return{m,playOff:pl.left+pl.width/2-(bar.left+bar.width/2),pw:Math.round(pl.width),gapL:pl.left-(m[2].x+m[2].w),gapR:m[3].x-pl.right,edgeL:m[0].x-bar.left,edgeR:bar.right-(m[5].x+m[5].w),order:m.map(o=>o.x).every((x,i,a)=>!i||x>a[i-1]),pills,ow:document.scrollingElement.scrollWidth-innerWidth}},{l,kind,theme});
  const tag=`${w} ${theme} ${l} ${kind} `+JSON.stringify(r);assert(!r.err,tag);
  const u=k=>new Set(r.m.map(o=>o[k]));
  assert(u('w').size===1&&u('h').size===1&&u('y').size===1&&u('rad').size===1&&u('bg').size===1,'yan tuşlar aynı değil '+tag);
  assert(r.m[0].rad==='12px'&&r.m[0].h>=44&&r.m[0].w>=36,'ölçü '+tag);
  assert(Math.abs(r.playOff)<=1&&r.pw>=56,'oynat ortada değil '+tag);assert(Math.abs(r.gapL-r.gapR)<=1&&Math.abs(r.edgeL-r.edgeR)<=1,'simetri '+tag);
  assert(r.order&&r.ow<=0,'sıra/taşma '+tag);assert(r.pills.length>=3&&r.pills.every(x=>x==='12px/44'),'seçenek satırı '+tag);
 }
 assert(!errs.length,errs.join());await ctx.close()}
console.log('OK');await b.close()})();
