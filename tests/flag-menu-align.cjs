// v778: çalışma ekranındaki Bayrak menüsü — bayraklar tek sütunda, yazılar aynı sol hizada ve tek satır, satırlar eşit yükseklikte, menü ekranda. en/de/ru, 384 ve 340 px.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const errs=[];
for(const w of [384,340]){const p=await(await b.newContext({viewport:{width:w,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
 await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
 const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),out={};
  for(const l of ['en','de','ru']){D.lang=l;D.words[l+':x']={w:'x',l,s:1,lv:1,tr:'anlam',en:'m',ex:'Örnek <b>x</b> cümlesi.',hint:'h',pos:'Noun',cfx:1,tags:'Siklik::3_x',imgs:['']};DV++;startRev('@L:'+l);await W(600);revFlagMenu();await W(250);
   const m=document.querySelector('.rv-menu'),q=m.getBoundingClientRect();
   out[l]={menu:[Math.round(q.left),Math.round(q.right)],rows:[...m.querySelectorAll('.fgrow')].map(x=>{const i=x.querySelector('.rvi svg').getBoundingClientRect(),t=x.children[1];return [Math.round(i.left),Math.round(t.getBoundingClientRect().left),Math.round(x.getBoundingClientRect().height),t.scrollWidth<=t.clientWidth]}),pole:[...m.querySelectorAll('.fgrow .rvi svg')].filter(s=>!s.matches('.fl2 svg+svg')).map(s=>{const p=s.querySelector('path'),fl=s.classList.contains('lx-fl'),c=p.getScreenCTM();return+(c.a*(fl?5.5:6)+c.e).toFixed(2)}),size:[...new Set([...m.querySelectorAll('.fgrow .rvi svg')].map(s=>s.getBoundingClientRect().width+'x'+s.getBoundingClientRect().height))],pad:Math.round(m.querySelector('.fgrow .rvi svg').getBoundingClientRect().left-q.left)};closeSheet();go('home');await W(150)}
  return out});
 for(const l of ['en','de','ru']){const x=r[l];assert.strictEqual(x.rows.length,9);/* v1107: + 'İkisi birden' */
  assert(x.rows.every(v=>v[0]===x.rows[0][0]),`${w}px ${l}: bayraklar aynı sütunda`);assert.equal(x.size.length,1,`${w}px ${l}: bayraklar aynı boyda ${x.size}`);assert(x.pole.every(v=>Math.abs(v-x.pole[0])<=.1),`${w}px ${l}: direkler aynı çizgide ${x.pole}`);assert(x.rows.every(v=>v[1]===x.rows[0][1]),`${w}px ${l}: yazılar aynı sol hizada`);
  assert(x.rows.every(v=>v[2]===x.rows[0][2]&&v[2]>=44),`${w}px ${l}: satırlar eşit ve en az 44 px`);assert(x.rows.every(v=>v[3]),`${w}px ${l}: yazı tek satırda, kesilmeden`);
  assert(x.rows[0][1]-x.rows[0][0]<=44&&x.pad<=24,`${w}px ${l}: bayrak solda, yazı hemen yanında (${x.pad}, ${x.rows[0][1]-x.rows[0][0]})`);assert(x.menu[0]>=0&&x.menu[1]<=w,`${w}px ${l}: menü ekranda`)}
 assert.deepStrictEqual(r.en,r.de);assert.deepStrictEqual(r.en,r.ru);await p.close()}
assert(!errs.length,errs.join());console.log('OK flag-menu-align');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
