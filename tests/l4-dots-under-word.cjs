// v782: kelime altı anlam açıkken 4. seviye kelimenin noktalı çizgisi kelimenin hemen altında (anlamın üstünde) durur; kutunun alt kenarında değil.
// Anlam kapalıyken eski görünüm (alt kenarlık) aynen kalır. Metin dersi + sesli dersin üç modu, en/de/ru.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),out={};
 const S={en:['Where do you come from today?','come'],de:['Woher kommst du heute genau?','kommst'],ru:['Откуда ты сегодня идёшь домой?','идёшь']};
 const probe=()=>{const e=document.querySelector(':is(#txt,#vls,#vpage,#vsent) .w.l4');if(!e)return null;const cs=getComputedStyle(e),fs=parseFloat(cs.fontSize),h=e.getBoundingClientRect().height;return {gl:e.classList.contains('hasgl'),border:cs.borderBottomStyle,dots:/repeating-linear-gradient/.test(cs.backgroundImage),lineFromBottom:e.classList.contains('hasgl')?Math.round(.66*fs-2):0,glossH:Math.round(parseFloat(getComputedStyle(e,'::after').fontSize)),h:Math.round(h)}};
 for(const l of ['en','de','ru']){D.lang=l;const [s,w]=S[l];D.words[l+':'+w.toLowerCase()]={w,l,s:1,lv:4,tr:'gelmek',en:'x',ex:'x'};DV++;const o={};
  D.texts.push({id:'l4t'+l,l,n:'Metin',t:(s+' ').repeat(30)});const ti=D.texts.length-1;let t=0;const cues=[];for(let i=0;i<12;i++){cues.push({s:t,e:t+4,t:s});t+=4}
  D.texts.push({id:'l4a'+l,l,n:'Ses',t:cues.map(q=>q.t).join(' '),cues,au:'https://localhost.invalid/a.mp3',dur:48});const ai=D.texts.length-1;
  for(const gloss of ['all','off']){D.readerPrefs={size:21,gloss,glSize:40};applyReaderPrefs();
   for(const m of ['read','scroll']){mode=m;openL(ti);await W(300);mode=m;draw();await W(600);o['metin-'+m+'-'+gloss]=probe()}
   for(const m of ['page','scroll','sent']){D.vlMode=m;openL(ai);await W(800);o['ses-'+m+'-'+gloss]=probe()}}
  out[l]=o}
 return out});
for(const l of ['en','de','ru'])for(const [k,x] of Object.entries(r[l])){assert(x,`${l} ${k}: 4. seviye kelime bulundu`);
 if(/-all$/.test(k)){assert(x.gl,`${l} ${k}: anlam açık`);assert.strictEqual(x.border,'none',`${l} ${k}: kutunun altında kenarlık yok`);assert(x.dots,`${l} ${k}: noktalı çizgi kelimenin altında çiziliyor`);assert(x.lineFromBottom>=x.glossH,`${l} ${k}: çizgi anlamın üstünde (${x.lineFromBottom} ≥ ${x.glossH})`)}
 else{assert(!x.gl&&x.border==='dotted'&&!x.dots,`${l} ${k}: anlam kapalıyken eski noktalı alt çizgi`)}}
assert.deepStrictEqual(r.en,r.de);assert(!errs.length,errs.join());console.log('OK l4-dots-under-word');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
