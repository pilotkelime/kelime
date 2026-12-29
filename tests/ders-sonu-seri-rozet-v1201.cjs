// v1201 (Pilot 29.12): ders sonunda seri kartında "Aylık ›" aynı kartta ay takvimini açar (alev / halka / ✕ / soluk gelecek, 2x), ‹ › ay değiştirir;
// rozetler kayıtlı veriden çıkar (seri, bilinen kelime, rütbe, aylık hedef), "Tümünü göster" dil rozetleri sayfasını açar; Devam her modda küçük, ortada, cevaptan aralıklı. en, de, ru.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();for(const l of['en','de','ru']){const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const r=await p.evaluate(async l=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),$=s=>document.querySelector(s),o={};speak=()=>{};setAppLang(l);D.log={};const g=cgoal();
  // 12 gün üst üste hedef (dün biter), bugün yarım, 13 gün önce boş, 14 gün önce 2 kat
  for(let i=0;i<=14;i++){const d=new Date();d.setDate(d.getDate()-i);const k=dkey(d);D.log[k]={};const v=i===0?Math.round(g/2):i<=12?g+1:i===13?0:g*2;if(v)D.log[k]['wv_'+l]=v}
  {const d=new Date();d.setDate(d.getDate()-45);D.log[dkey(d)]={['wv_'+l]:g+1}}D.courses=[{id:'c1',l,n:'K'}];D.texts=[{id:'x1',l,c:'c1',n:'A',t:'One two three four five six.'},{id:'x2',l,c:'c1',n:'B',t:'Seven eight.'}];openL(0);await w(300);rdFinish();await w(500);
  const wk=[...document.querySelectorAll('.lxfin .lxfin-days .lxs-m')].map(e=>e.className.replace('lxs-m ',''));o.wk=wk.join(',');
  const tg=$('.lxfin .lxs-tg');o.tg=tg&&tg.textContent.trim();tg.click();await w(100);const cells=[...document.querySelectorAll('.lxs-grid .lxs-c')];o.cells=cells.length%7===0&&cells.length>=28;o.today=cells.filter(c=>c.classList.contains('today')).length;
  o.marks=['ok','part','no','fut'].map(c=>document.querySelectorAll('.lxs-grid .lxs-m.'+c).length>0||c==='fut'&&new Date(new Date().getFullYear(),new Date().getMonth()+1,0).getDate()===new Date().getDate());o.x2=document.querySelectorAll('.lxs-grid .lxs-m.ok em').length>=0;
  o.tg2=tg.textContent.trim();const A=[...document.querySelectorAll('.lxs-ar')];o.next=A[1].disabled;const t0=$('.lxs-nav b').textContent;A[0].click();await w(80);o.prev=$('.lxs-nav b').textContent!==t0;
  const N=$('.lxs-nav'),R=e=>e.getBoundingClientRect(),[a1,a2]=[...N.querySelectorAll('.lxs-ar')].map(R),nr=R(N);o.sym=Math.abs((a1.left-nr.left)-(nr.right-a2.right))<=1&&a1.width===a2.width;
  tg.click();await w(80);o.back=!!$('.lxs-body .lxfin-days')&&tg.textContent.trim().startsWith('Aylık');
  o.row=[...document.querySelectorAll('.lxb-row .lxb')].map(e=>(e.classList.contains('lock')?'-':'+')+e.dataset.f+':'+e.querySelector('b').textContent);
  o.best=lxBestStreak(l);$('.lxb-hd .lxs-tg').click();await w(150);const S=$('#lxbsh');o.sheet=!!S&&[...S.querySelectorAll('h4')].length;o.s30=[...S.querySelectorAll('.lxb')].map(e=>e.textContent).find(t=>/30 gün seri/.test(t));o.title=S.querySelector('h3').textContent;S.remove();
  o.ox=document.documentElement.scrollWidth>innerWidth;
  // Devam
  D.words={};['aa','bb','cc','dd','ee','ff'].forEach((t,i)=>D.words[l+':'+t]={w:t,l,s:1,lv:1,tr:'t'+i,ex:'x <b>'+t+'</b> y.',sc:{t:2,due:0,ivl:1,fac:2500,reps:3,lapses:3}});DV++;studyDeck='@L:'+l;so().learnType='mc';so().img=false;delete so().autoNext;tab='study';mode='learn';q=null;draw();await w(200);
  const c=D.words[q.cur];document.querySelectorAll('#p .opt')[q.opts.indexOf(c)].click();await w(200);const k=$('button.lx-devam'),kr=R(k);o.devam=[Math.round(kr.width)<=200,Math.round(kr.height)>=44,Math.abs((kr.left+kr.right)/2-innerWidth/2)<=1];return o},l);
 const J=l+' '+JSON.stringify(r);console.log(J);
 assert.equal(r.wk.split(',').length,7,J);assert(r.wk.endsWith('part'),J);assert(/^Aylık/.test(r.tg)&&/^Haftalık/.test(r.tg2),J);assert(r.cells&&r.today===1,J);assert.deepEqual(r.marks,[true,true,true,true],J);
 assert(r.next&&r.prev&&r.sym&&r.back,J);assert.equal(r.best,12,J);assert.equal(r.row.length,4,J);assert(r.row[0]==='+seri:7 gün seri',J);assert(/^-kel/.test(r.row[1])&&/^\+ay|^-ay/.test(r.row[3]),J);
 assert(r.sheet>=4&&/12 \/ 30 gün/.test(r.s30)&&/rozetleri/.test(r.title),J);assert(!r.ox,J);assert.deepEqual(r.devam,[true,true,true],J);assert.deepEqual(er,[],J);await p.context().close()}
await b.close();console.log('PASS ders-sonu-seri-rozet-v1201')})().catch(e=>{console.error(e);process.exit(1)});
