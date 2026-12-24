// v769: eşitleme bildirimi (#syncbar) Tekrar/çalışma ekranlarında gizli; diğer ekranlarda dokunuşu alttaki düğmelere bırakır. en/de/ru, 384 px.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');await p.evaluate(()=>localStorage.setItem('lexora-gclient','x'));
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),out={};
 for(const l of ['en','de','ru'])for(let i=0;i<8;i++)D.words[l+':q'+l+i]={w:'q'+l+i,l,s:1,lv:1,tr:'anlam '+i,ex:'Ex '+i+'.',sc:{t:2,due:Date.now()-1000,ivl:3,fac:2500,reps:3,lapses:0,step:0}};save();DV++;
 // sync.js'in kurduğu çubukla aynı işaretleme (setMsg dışarı açık değil)
 const bar=document.createElement('div');bar.id='syncbar';bar.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:2px;z-index:99999;display:flex;pointer-events:none;max-width:86vw';bar.innerHTML='<span id="syncbar-t" style="pointer-events:auto;padding:3px 10px;font-size:11px;white-space:nowrap">☁️ Resimler: 16493/34902 · 18409 kaldı · ekran kapalıyken de sürer</span>';document.body.append(bar);
 const clear=()=>{const q=bar.getBoundingClientRect(),h=document.querySelector('#brandbar').getBoundingClientRect(),n=document.querySelector('#nav').getBoundingClientRect();return q.top>=h.bottom&&q.bottom<=n.top};const shown=()=>getComputedStyle(bar).display!=='none',through=()=>{const q=bar.getBoundingClientRect(),e=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !bar.contains(e)};
 for(const l of ['en','de','ru']){setAppLang(l);const o=out[l]={};
  startRev('@L:'+l);await W(600);o.rev=shown();go('dict');await W(400);o.dict=[shown(),through()];o.clear=clear();dictStudyGo();await W(400);o.study=shown();go('home');await W(300);o.home=[shown(),through()];go('bak');await W(300);o.bak=shown();{const m=document.getElementById('sm');o.sm=!!m}}
 return out});
console.log(JSON.stringify(r));
for(const [l,o] of Object.entries(r)){assert.strictEqual(o.rev,false,l+': Tekrar ekranında bildirim gizli');assert.strictEqual(o.study,false,l+': çalışma ekranında gizli');assert.deepStrictEqual(o.dict,[false,true],l+': v900 sözlükte görünmez');assert.deepStrictEqual(o.home,[false,true],l+': v900 ana sayfada görünmez');assert.strictEqual(o.bak,false);assert(o.sm,l+': yazı yalnız Veri Merkezi kartında')}
assert(!errs.length,errs.join());console.log('OK syncbar-quiet-v769');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
