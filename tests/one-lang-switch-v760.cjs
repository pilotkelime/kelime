// v760: tek dil seçici (ortak bileşen: üst çubuk + ana sayfa; Kart onarımı ve Ayarlar'da ayrı liste yok) ve tek geri düğmesi stili. en/de/ru, 384 px.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),out={};
 // v767: ana sayfada (yalnız orada) kelime sayılı açılır dil menüsü; üç dil tek listeden
 go('home');await W(400);const seg=()=>document.querySelector('.lx-dash .lx-language');out.homeSeg=!!seg()&&!document.querySelector('.lx-dash .app-lang-wrap');out.homeBtns=[...seg().querySelectorAll('.lx-language-menu button[data-l]')].map(x=>x.dataset.l.toUpperCase());
 out.switch=[];for(const l of ['de','ru','en']){seg().open=true;[...seg().querySelectorAll('.lx-language-menu button[data-l]')].find(x=>x.dataset.l===l).click();await W(350);const on=seg().querySelector('.lx-language-menu button[data-l].selected');out.switch.push([D.lang,on&&on.dataset.l,on&&on.getAttribute('aria-pressed')])}
 seg().open=true;await W(50);const rr=seg().querySelector('.lx-language-menu').getBoundingClientRect();out.homeFit=rr.left>=0&&rr.right<=innerWidth&&document.scrollingElement.scrollWidth-innerWidth<=1;seg().open=false;
 // üst çubuk aynı bileşen sınıfı; diğer ekranlarda başka dil listesi yok
 const extra={};for(const s of ['repair','settings','dict','bak','stats']){go(s);await W(350);extra[s]=[document.querySelectorAll('.app-lang-wrap').length,document.querySelectorAll('#v .lx-rep-langs button,#v .lx-lang-options button,#v [onclick^="setAppLang"],#v .lx-language').length]}out.extra=extra;
 // geri düğmesi: her ekranda aynı ölçü, aynı simge
 const back={};for(const [s,run] of [['settings',()=>go('settings')],['stats',()=>go('stats')],['astats',()=>go('astats')],['export',()=>go('export')],['bak',()=>go('bak')],['repair',()=>go('repair')],['add',()=>{go('add');lxSetAddTab('text')}]]){run();await W(350);const e=document.querySelector('#v .phead>button:first-child,#v .lx-back');const q=e.getBoundingClientRect(),cs=getComputedStyle(e);back[s]=[Math.round(q.width),Math.round(q.height),cs.borderRadius,cs.borderTopWidth,!!e.querySelector('svg'),e.textContent.trim()]}out.back=back;return out});
console.log(JSON.stringify(r));
assert(r.homeSeg,'ana sayfada kelime sayılı açılır dil menüsü var (v767)');assert.deepStrictEqual(r.homeBtns,['EN','DE','RU']);
assert.deepStrictEqual(r.switch,[['de','de','true'],['ru','ru','true'],['en','en','true']],'üç dile geçiş ve işaret');assert(r.homeFit,'seçici ekranda');
for(const [s,[n,other]] of Object.entries(r.extra)){assert.strictEqual(n,1,s+': tek dil seçici');assert.strictEqual(other,0,s+': ekranda ikinci dil listesi yok')}
const first=JSON.stringify(r.back.settings);for(const [s,v] of Object.entries(r.back)){assert.strictEqual(JSON.stringify(v),first,s+': geri düğmesi aynı stil '+JSON.stringify(v));assert(v[0]===44&&v[1]===44&&v[4]&&v[5]==='',s+': 44 px, simge')}
assert(!errs.length,errs.join());console.log('OK one-lang-switch-v760');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
