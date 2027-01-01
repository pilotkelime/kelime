// v1206: İstatistikler'de "Bu hafta" kutusu (bu hafta Pzt–bugün, geçen haftanın aynı günlerine göre ▲▼). en/de, 360/412, açık/koyu; gramer cevabı gün kaydına yazılır, coin vermez.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const SHOT=process.env.SHOT;
const n0=r=>r.n;
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
for(const W of[360,412]){const cx=await b.newContext({viewport:{width:W,height:915},hasTouch:true,isMobile:true,serviceWorkers:'block'}),p=await cx.newPage(),er=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(e.message)});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
for(const l of['en','de'])for(const th of['light','dark']){const id=[W,l,th].join('/');
 const r=await p.evaluate(([l,th])=>{document.documentElement.dataset.theme=th;D.lang=l;D.log={};
  const A=lxWeekDays(0),B=lxWeekDays(1);A.forEach(k=>D.log[k]={['rt_'+l]:600,['rd_'+l]:500,['lt_'+l]:1200,['lq_'+l]:3,['ga_'+l]:10,['gc_'+l]:8,['r3_'+l]:20});
  B.forEach(k=>D.log[k]={['rt_'+l]:300,['rd_'+l]:500,['lt_'+l]:1800,['lq_'+l]:5});D.log[A[0]]['gu_'+l]=2;
  DV++;tab='stats';draw();const box=document.querySelector('.lx-week'),R=box.getBoundingClientRect(),cells=[...box.querySelectorAll('.sgrid>div')].map(d=>({v:d.querySelector('b').textContent,lab:d.querySelector('small').textContent,d:d.querySelector('.wk-d').textContent,c:d.querySelector('.wk-d').className}));
  const n=A.length,Z=s=>box.querySelector(s),vis={days:box.querySelectorAll('.st-days>div').length,cur:[...box.querySelectorAll('.st-days i.cur')].map(e=>Math.round(e.getBoundingClientRect().height)),vs:[...box.querySelectorAll('.st-vs')].map(v=>[...v.children].map(i=>parseFloat(i.style.width))),gram:[Z('.st-ring').textContent,Z('.st-gt').textContent,Z('.st-gd').textContent],dy:Z('.wk-dy').textContent,ic:box.querySelectorAll('.st-ic svg').length},prevBox=box.previousElementSibling;return{n,vis,cells,sub:box.textContent,sw:document.scrollingElement.scrollWidth,iw:innerWidth,l:R.left,r:R.right,after:prevBox&&prevBox.textContent.trim().startsWith('Bugün'),
   over:[...box.querySelectorAll('.sgrid>div')].some(d=>d.scrollWidth>d.clientWidth+1),labH:[...box.querySelectorAll('.sgrid>div>small')].map(s=>s.getBoundingClientRect().height)}},[l,th]);
 const c=Object.fromEntries(r.cells.map(x=>[x.lab,x])),n=r.n;
 assert(r.after,id+' Bugün kutusunun hemen altında');assert.equal(r.cells.length,6,id);/* v1255 (A35): altı görsel kutu, yedi günlük sütun, gramer halkası */assert.equal(r.vis.days,7,id);assert.equal(r.vis.ic,6,id);assert(r.vis.cur.slice(0,n0(r)).every(h=>h>=2),id);assert.deepEqual(r.vis.vs[1].map(Math.round),[67,100],id+' dinleme çubukları oranlı '+r.vis.vs[1]);
 assert.equal(c['okuma'].v,(10*n)+' dk'.replace(/^/,''),id+' okuma '+c['okuma'].v);assert.match(c['okuma'].d,/▲ \d+ dk/);assert.match(c['okuma'].c,/up/);
 assert.match(c['okunan kelime'].d,/aynı/);assert.match(c['dinleme'].c,/dn/);assert.match(c['yeni kelime'].d,new RegExp('▼ '+(2*n)));
 assert.equal(r.vis.gram[0],'%80');assert.match(r.vis.gram[1],new RegExp('^Gramer'+(10*n)+' soru, '+(8*n)+' doğru'));assert.match(r.vis.gram[2],new RegExp('▲ '+(10*n)+' soru'));assert.equal(c['kart çalışması'].v,String(20*n));
 assert.match(r.vis.dy,new RegExp('^'+n+' / '+n+' gün'));assert.match(r.sub,/2 kez konu seviyesi/);
 assert(Math.max(...r.labH)-Math.min(...r.labH)<2,id+' etiketler tek satır '+r.labH);assert(r.sw<=r.iw&&r.l>=0&&r.r<=r.iw&&!r.over,id+' taşma yok');
 if(SHOT&&W===360&&l==='de'){await p.evaluate(()=>{document.querySelectorAll('.toast,#toast').forEach(e=>e.remove());document.querySelector('.lx-week').scrollIntoView({block:'start'});scrollBy(0,-10)});await p.waitForTimeout(150);await p.screenshot({path:SHOT+'/hafta-'+th+'.png',clip:{x:0,y:0,width:W,height:360}})}
}
// boş hafta: çizgi ve "aynı"
const e=await p.evaluate(()=>{D.log={};DV++;draw();const b=document.querySelector('.lx-week');return{g:b.querySelector('.st-ring').textContent,d:b.querySelector('.wk-d').textContent}});
assert.equal(e.g,'–');assert.equal(e.d,'aynı');
// v1255: coin halkası dönem düğmesiyle değişir, yüzdeler toplamı ~100; diller çubuklu
const q=await p.evaluate(()=>{D.lang='en';D.log={};const d=new Date();d.setDate(d.getDate()-3);D.log[dkey()]={wv_en:30,rd_en:400};D.log[dkey(d)]={wv_en:100,wv_de:65};DV++;tab='stats';draw();const R=()=>({c:document.querySelector('.st-dw b').textContent,a:document.querySelectorAll('.st-dw circle:not(.bg)').length,p:[...document.querySelectorAll('.st-dl small')].reduce((a,e)=>a+(parseInt(e.textContent.slice(1))||0),0)}),a=R(),Y=scrollY;document.querySelectorAll('.st-seg button')[2].click();return{a,b:R(),y:scrollY===Y,on:document.querySelector('.st-seg .on').textContent,l:[...document.querySelectorAll('.st-lang .st-bar i')].map(e=>parseFloat(e.style.width)),bw:document.querySelector('.st-seg button').getBoundingClientRect().height}});
assert(q.a.a>=1&&Math.abs(q.a.p-100)<=2,JSON.stringify(q));assert(parseInt(q.b.c)>=parseInt(q.a.c)+100,JSON.stringify(q));assert(q.y&&q.on==='Toplam'&&q.bw>=44,JSON.stringify(q));assert(q.l.length===2&&q.l[0]===100&&q.l[1]<100,JSON.stringify(q));
// gramer cevabı ga/gc yazar, coin değişmez
const g=await p.evaluate(()=>{D.lang='en';D.log={};D.gram={};const c0=coinsF(dkey(),'en');studyDeckOpen(encodeURIComponent('@L:en'));mode='gram';q=null;draw();const ok=q.opt.indexOf(q.cur.ans);gramAns(ok);return{ga:dayVal(dkey(),'ga','en'),gc:dayVal(dkey(),'gc','en'),dc:coinsF(dkey(),'en')-c0}});
assert.deepEqual([g.ga,g.gc,g.dc],[1,1,0],'gramer gün kaydı '+JSON.stringify(g));
assert.deepEqual(er,[],JSON.stringify(er));await cx.close()}
await b.close();console.log('haftalik-ozet-v1206 ok')})().catch(e=>{console.error(e);process.exit(1)});
