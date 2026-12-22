// v758 bakım: telefon genişliğinde (S26 Ultra 384 px ve büyük yazı 340 px) üst çubuk taşmaz; ders üst çubuğu üç okuma modunda aynı yerde;
// Rusça da Kart onarımında Gemini kartını ve ana sayfada seviye madalyasını gösterir. en/de/ru.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const errs=[];
for(const w of [384,340]){const p=await(await b.newContext({viewport:{width:w,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();
 p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
 const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),out={};
  for(const l of ['en','de','ru']){D.lang=l;D.words[l+':x']={w:'x',l,s:1,lv:1,tr:'anlam',en:'m',ex:'Örnek x.',imgs:['']};
   const bar={};for(const s of ['stats','astats','dict','repair','bak']){go(s);await W(250);const a=document.querySelector('#brandbar .brandactions').getBoundingClientRect(),m=document.querySelector('#brandbar .brandmark').getBoundingClientRect();bar[s]=[Math.round(m.left),Math.round(innerWidth-a.right),document.scrollingElement.scrollWidth-innerWidth]}
   go('repair');await W(400);const gem=!!document.getElementById('lxSlots');
   go('home');await W(400);const chip=document.querySelector('.lx-level-chip'),chipOn=!!chip&&getComputedStyle(chip).display!=='none';
   D.texts.push({id:'pf'+l,l,n:'Ders',t:'Bir cümle burada durur. '.repeat(120)});const head={};
   for(const m of ['read','sent','scroll']){mode=m;openL(D.texts.length-1);await W(250);mode=m;draw();await W(450);const h=document.querySelector('.vlhead').getBoundingClientRect(),t=document.querySelector('#txt .w,#txt .ss');head[m]=[Math.round(h.top),t?Math.round(t.getBoundingClientRect().left):-1]}
   out[l]={bar,gem,chipOn,head}}
  return out});
 for(const l of ['en','de','ru']){const x=r[l];
  for(const [s,[left,right,ov]] of Object.entries(x.bar)){assert(right>=8,`${w}px ${l} ${s}: üst çubuk düğmeleri ekranda (sağ boşluk ${right})`);assert(Math.abs(left-right)<=2,`${w}px ${l} ${s}: üst çubuk simetrik (${left}/${right})`);assert(ov<=1,`${w}px ${l} ${s}: yatay taşma yok`)}
  assert(x.gem,`${w}px ${l}: Kart onarımında Gemini kartı var`);assert(x.chipOn,`${w}px ${l}: ana sayfada seviye madalyası var`);
  assert(x.head.read[0]>=0&&x.head.read[0]===x.head.sent[0]&&x.head.sent[0]===x.head.scroll[0],`${w}px ${l}: ders üst çubuğu üç modda aynı yükseklikte ${JSON.stringify(x.head)}`);
  assert(x.head.read[1]===x.head.sent[1]&&x.head.sent[1]===x.head.scroll[1],`${w}px ${l}: metin üç modda aynı sol kenarda`)}
 assert.deepStrictEqual(r.en.head,r.de.head);assert.deepStrictEqual(r.en.head,r.ru.head);assert.deepStrictEqual(r.en.bar,r.de.bar);assert.deepStrictEqual(r.en.bar,r.ru.bar);
 await p.close()}
assert(!errs.length,errs.join());console.log('OK phone-fit-v758');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
