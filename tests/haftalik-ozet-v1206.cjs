// v1206: İstatistikler'de "Bu hafta" kutusu (bu hafta Pzt–bugün, geçen haftanın aynı günlerine göre ▲▼). en/de, 360/412, açık/koyu; gramer cevabı gün kaydına yazılır, coin vermez.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const SHOT=process.env.SHOT;
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
for(const W of[360,412]){const cx=await b.newContext({viewport:{width:W,height:915},hasTouch:true,isMobile:true,serviceWorkers:'block'}),p=await cx.newPage(),er=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(e.message)});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
for(const l of['en','de'])for(const th of['light','dark']){const id=[W,l,th].join('/');
 const r=await p.evaluate(([l,th])=>{document.documentElement.dataset.theme=th;D.lang=l;D.log={};
  const A=lxWeekDays(0),B=lxWeekDays(1);A.forEach(k=>D.log[k]={['rt_'+l]:600,['rd_'+l]:500,['lt_'+l]:1200,['lq_'+l]:3,['ga_'+l]:10,['gc_'+l]:8,['r3_'+l]:20});
  B.forEach(k=>D.log[k]={['rt_'+l]:300,['rd_'+l]:500,['lt_'+l]:1800,['lq_'+l]:5});D.log[A[0]]['gu_'+l]=2;
  DV++;tab='stats';draw();const box=document.querySelector('.lx-week'),R=box.getBoundingClientRect(),cells=[...box.querySelectorAll('.sgrid>div')].map(d=>({v:d.querySelector('b').textContent,lab:d.querySelector('small').textContent,d:d.querySelector('.wk-d').textContent,c:d.querySelector('.wk-d').className}));
  const n=A.length,prevBox=box.previousElementSibling;return{n,cells,sub:box.textContent,sw:document.scrollingElement.scrollWidth,iw:innerWidth,l:R.left,r:R.right,after:prevBox&&prevBox.textContent.trim().startsWith('Bugün'),
   over:[...box.querySelectorAll('.sgrid>div')].some(d=>d.scrollWidth>d.clientWidth+1),labH:[...box.querySelectorAll('.sgrid>div>small')].map(s=>s.getBoundingClientRect().height)}},[l,th]);
 const c=Object.fromEntries(r.cells.map(x=>[x.lab,x])),n=r.n;
 assert(r.after,id+' Bugün kutusunun hemen altında');assert.equal(r.cells.length,9,id);
 assert.equal(c['okuma'].v,(10*n)+' dk'.replace(/^/,''),id+' okuma '+c['okuma'].v);assert.match(c['okuma'].d,/▲ \d+ dk/);assert.match(c['okuma'].c,/up/);
 assert.match(c['okunan kelime'].d,/aynı/);assert.match(c['dinleme'].c,/dn/);assert.match(c['yeni kelime'].d,new RegExp('▼ '+(2*n)));
 assert.equal(c['gramer sorusu'].v,String(10*n));assert.equal(c['gramer doğru'].v,'%80');assert.equal(c['kart çalışması'].v,String(20*n));
 assert.match(c['çalışılan gün'].v,new RegExp('^'+n+' / '+n+'$'));assert.match(r.sub,/2 kez konu seviyesi/);
 assert(Math.max(...r.labH)-Math.min(...r.labH)<2,id+' etiketler tek satır '+r.labH);assert(r.sw<=r.iw&&r.l>=0&&r.r<=r.iw&&!r.over,id+' taşma yok');
 if(SHOT&&W===360&&l==='de'){await p.evaluate(()=>{document.querySelectorAll('.toast,#toast').forEach(e=>e.remove());document.querySelector('.lx-week').scrollIntoView({block:'start'});scrollBy(0,-10)});await p.waitForTimeout(150);await p.screenshot({path:SHOT+'/hafta-'+th+'.png',clip:{x:0,y:0,width:W,height:360}})}
}
// boş hafta: çizgi ve "aynı"
const e=await p.evaluate(()=>{D.log={};DV++;draw();const b=document.querySelector('.lx-week');return{g:[...b.querySelectorAll('.sgrid>div')][7].querySelector('b').textContent,d:b.querySelector('.wk-d').textContent}});
assert.equal(e.g,'–');assert.equal(e.d,'aynı');
// gramer cevabı ga/gc yazar, coin değişmez
const g=await p.evaluate(()=>{D.lang='en';D.log={};D.gram={};const c0=coinsF(dkey(),'en');studyDeckOpen(encodeURIComponent('@L:en'));mode='gram';q=null;draw();const ok=q.opt.indexOf(q.cur.ans);gramAns(ok);return{ga:dayVal(dkey(),'ga','en'),gc:dayVal(dkey(),'gc','en'),dc:coinsF(dkey(),'en')-c0}});
assert.deepEqual([g.ga,g.gc,g.dc],[1,1,0],'gramer gün kaydı '+JSON.stringify(g));
assert.deepEqual(er,[],JSON.stringify(er));await cx.close()}
await b.close();console.log('haftalik-ozet-v1206 ok')})().catch(e=>{console.error(e);process.exit(1)});
