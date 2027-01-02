// v1251 (M19): en üstte "Sıradaki adım" (tek öneri, Başla, Başka öner); öneri olan iş aşağıdaki satırlarda yeniden yazmaz.
// v1205 (M17): ana sayfada "Bugünkü plan": Tekrar, Ders (yalnız durum), Gramer zayıf konu ve Dünkü hatalar (dokununca açılır). en/de, 360 ve 412, açık/koyu.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const SHOT=process.env.SHOT;
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
for(const W of[360,412]){const cx=await b.newContext({viewport:{width:W,height:915},hasTouch:true,isMobile:true,serviceWorkers:'block'}),p=await cx.newPage(),er=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(e.message)});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
for(const l of['en','de'])for(const th of['light','dark']){const id=[W,l,th].join('/');
 const setup=async(o)=>p.evaluate(([l,th,o])=>{document.documentElement.dataset.theme=th;D.lang=l;D.words={};const now=Date.now(),d0=new Date();d0.setHours(0,0,0,0);const t0=d0.getTime(),y=t0-5*3600e3;
  for(let i=0;i<12;i++)D.words[l+':word'+i]={w:'word'+i,l,s:1,lv:1+i%4,tr:'anlam '+i,en:'syn',ex:'A word'+i+' here.',deck:'Deste',sc:{t:2,due:o.due?now-1e6:now+9e8,ivl:3,fac:2.5,reps:2,lapses:0,lr:y}};
  D.revlog=[{t:y-864e5,k:l+':word9',e:1},{t:y,k:l+':word1',e:1},{t:y+1,k:l+':word2',e:1},{t:y+2,k:l+':word3',e:1},{t:y+3,k:l+':word4',e:3},{t:y+4,k:'xx:word5',e:1}];
  if(o.again)D.revlog.push({t:Date.now()-1000,k:l+':word1',e:3});
  D.gram={};if(o.gram){const S=grSt(l);S.t[GR[l][2][0]]={lv:1,c:0,n:6,gap:1};S.t[GR[l][3][0]]={lv:2,c:0,n:8};if(o.gramDone)S.dd=dkey()}
  D.log={};D.courses=[{id:'c',l,n:'K'}];D.texts=[{id:'t',l,c:'c',n:'Lesson',t:'One word1 here.'}];D.recent=['t'];D.last='t';
  DV++;tab='lib';libView='home';draw()},[l,th,o]);
 await setup({due:true,gram:true});await p.waitForTimeout(300);
 const m=await p.evaluate(()=>{const q=s=>document.querySelector(s),R=e=>e&&e.getBoundingClientRect(),pl=q('.lx-plan'),hero=q('.lx-hero'),wo=q('.lx-wotd');
  return{has:!!pl,after:!!(pl&&hero&&(hero.compareDocumentPosition(pl)&Node.DOCUMENT_POSITION_FOLLOWING)),before:!wo||!!(pl.compareDocumentPosition(wo)&Node.DOCUMENT_POSITION_FOLLOWING),
   nx:q('.lx-plan-next')?[q('.lx-plan-next').dataset.next,q('.lx-plan-next b').textContent,!!q('.lx-plan-start'),!!q('.lx-plan-other'),R(q('.lx-plan-start')).height]:null,head:q('.lx-plan-h').textContent,rows:[...document.querySelectorAll('.lx-plan-row')].map(r=>[r.tagName,r.classList.contains('done'),r.textContent.trim().replace(/\s+/g,' ')]),
   sw:document.scrollingElement.scrollWidth,pr:R(pl).right,pl:R(pl).left,iw:innerWidth,rh:[...document.querySelectorAll('.lx-plan-row')].map(r=>R(r).height)}});
 assert(m.has&&m.after&&m.before,id+' plan kartı: özetten sonra, günün kelimesinden önce');
 assert.deepEqual(m.nx.slice(0,4),['rev','Tekrar: 12 kart bekliyor',true,true],id+' sıradaki adım: '+JSON.stringify(m.nx));assert(m.nx[4]>=44,id+' Başla düğmesi yüksekliği');assert.equal(m.rows.length,3,id+' öneri olan iş satırlarda yeniden yazmaz');assert.match(m.head,/Bugünkü plan\s*0 \/ 4/,id+' başlık '+m.head);
 assert.deepEqual(m.rows.map(r=>r[0]),['BUTTON','BUTTON','BUTTON'],id+' v1252 (M20): yapılmamış her satır dokununca açılır');
 assert.match(m.rows[0][2],/Ders\s*Dersin: Lesson/);
 assert.match(m.rows[1][2],/Zayıf konu: /,id+' gramer: '+m.rows[1][2]);assert.match(m.rows[2][2],/3 kelime yeniden/,id+' dünkü hatalar: '+m.rows[2][2]);
 assert(m.sw<=m.iw&&m.pl>=0&&m.pr<=m.iw,id+' taşma yok');assert(m.rh.every(h=>h>=44),id+' satır yüksekliği');
 if(SHOT&&W===360&&l==='de'){await p.evaluate(()=>{document.querySelectorAll('.toast,#toast').forEach(e=>e.remove());document.querySelector('.lx-plan').scrollIntoView({block:'start'});scrollBy(0,-12)});await p.waitForTimeout(150);await p.screenshot({path:SHOT+'/plan-'+th+'.png',clip:{x:0,y:0,width:W,height:330}})}
 if(th==='dark')continue;
 // Başka öner: sıradaki yapılmamış işe geçer (tekrar → dünkü hatalar → gramer → ders → yine tekrar), plan sayısı değişmez
 {const seq=[];for(let i=0;i<4;i++){await p.click('.lx-plan-other');await p.waitForTimeout(120);seq.push(await p.evaluate(()=>document.querySelector('.lx-plan-next').dataset.next+'/'+document.querySelectorAll('.lx-plan-row').length))}assert.deepEqual(seq,['mist/3','gram/3','les/3','rev/3'],id+' '+seq)}
 // Başla: tekrar açılır
 await p.click('.lx-plan-start');await p.waitForTimeout(300);assert.equal(await p.evaluate(()=>tab),'rev',id+' Başla tekrarı açar');await setup({due:true,gram:true});await p.waitForTimeout(250);
 // dünkü hatalara dokun: yalnız o kelimeler
 await p.click('.lx-plan-row[data-plan=mist]');await p.waitForTimeout(400);
 const st=await p.evaluate(()=>({tab,mode,pool:pool().map(w=>w.w).sort(),deck:studyDeck}));
 assert.equal(st.tab,'study');assert.equal(st.mode,'learn');assert.equal(st.deck,'@L:'+l);assert.deepEqual(st.pool,['word1','word2','word3'],id+' yalnız dünkü hatalar');
 // başka deste açılınca süzgeç biter
 await p.evaluate(l=>studyDeckOpen(encodeURIComponent('@L:'+l)),l);assert.equal(await p.evaluate(()=>pool().length),12,id+' süzgeç kalktı');
 // gramer: zayıf konuyla başlar
 await setup({due:true,gram:true});await p.waitForTimeout(200);
 await p.click('.lx-plan-row[data-plan=gram]');await p.waitForTimeout(500);
 const g=await p.evaluate(l=>({mode,tps:[...new Set((q&&q.list||[]).map(x=>x.tp))],want:GR[l][2][0]}),l);
 assert.equal(g.mode,'gram');assert.deepEqual(g.tps,[g.want],id+' gramer turu zayıf konuyla: '+g.tps);
 // gramer cevabı bugünü işaretler
 await p.evaluate(()=>{gramAns(0)});assert.equal(await p.evaluate(l=>grSt(l).dd,l),await p.evaluate(()=>dkey()));
 // hepsi bitti hâli
 await setup({due:false,gram:true,gramDone:true,again:true});await p.evaluate(()=>{D.log[dkey()]={['rd_'+D.lang]:40};DV++;draw()});await p.waitForTimeout(250);
 const z=await p.evaluate(()=>({head:document.querySelector('.lx-plan-h').textContent,rows:[...document.querySelectorAll('.lx-plan-row')].map(r=>[r.tagName,r.classList.contains('done'),r.textContent.trim().replace(/\s+/g,' ')])}));
 assert.deepEqual(z.rows.map(r=>r[1]),[true,true,true],id+' üçü bitti '+JSON.stringify(z.rows));assert.match(await p.evaluate(()=>document.querySelector('.lx-plan-next').dataset.next+' '+document.querySelector('.lx-plan-next b').textContent+' '+!!document.querySelector('.lx-plan-other')),/^mist Dünkü hatalar: 2 kelime.* false$/,id+' kalan tek iş öneridir, Başka öner yok');
 await p.evaluate(()=>{D.revlog.push({t:Date.now()-500,k:D.lang+':word2',e:3},{t:Date.now()-400,k:D.lang+':word3',e:1});DV++;draw()});await p.waitForTimeout(200);
 const z2=await p.evaluate(()=>({head:document.querySelector('.lx-plan-h').textContent,last:document.querySelectorAll('.lx-plan-row')[3].textContent}));
 assert.match(z2.head,/Bugünkü plan tamam\s*4 \/ 4/,id+' '+z2.head);assert.match(z2.last,/Hepsini bugün yeniden çalıştın/);assert.match(await p.evaluate(()=>document.querySelector('.lx-plan-next').textContent),/İstersen devam et.*Lesson/,id+' plan bitince isteğe bağlı ders');
 // gramer olmayan dil: üç satır
}
await p.evaluate(()=>{D.lang='ru';D.words={};D.revlog=[];DV++;tab='lib';libView='home';draw()});await p.waitForTimeout(250);
assert.equal(await p.evaluate(()=>document.querySelectorAll('.lx-plan-row').length+(document.querySelector('.lx-plan-next')?1:0)),3,'gramer sorusu olmayan dilde gramer satırı yok');
assert.match(await p.evaluate(()=>[...document.querySelectorAll('.lx-plan-row')].pop().textContent),/Çalışmaya başlayınca gelir/);
// yarım ders ilk öneridir; özel hikâye varsa plana girer ve açılır
const h=await p.evaluate(async()=>{const l='en';D.lang=l;D.words={};D.revlog=[];D.gram={};D.log={};D.courses=[{id:'c',l,n:'K'}];D.texts=[{id:'t',l,c:'c',n:'Lesson',t:'One two three. Four five six.',si:1},{id:'h',l,c:'c',n:'My Words · 1 Jan',t:'A short story here.',src:'hikaye',at:Date.now()}];D.recent=['t'];D.last='t';window._lxPlanSkip=null;DV++;tab='lib';libView='home';draw();const q=s=>document.querySelector(s),o={};o.n1=q('.lx-plan-next').dataset.next+' '+q('.lx-plan-next b').textContent;o.head=q('.lx-plan-h').textContent;o.rows=[...document.querySelectorAll('.lx-plan-row')].map(r=>r.textContent.trim().replace(/\s+/g,' '));q('.lx-plan-row[data-plan=story]').click();await new Promise(r=>setTimeout(r,400));o.open=[tab,D.texts[cur]&&D.texts[cur].id];return o});
assert.match(h.n1,/^les Ders: Kaldığın yerden: Lesson$/,JSON.stringify(h));assert.match(h.head,/\/ 3/,h.head);assert(h.rows.some(r=>/Sana özel hikâye.*My Words/.test(r)),JSON.stringify(h.rows));assert.deepEqual(h.open,['lesson','h'],JSON.stringify(h.open));
assert.deepEqual(er,[],JSON.stringify(er));await cx.close()}
await b.close();console.log('gunluk-plan-v1205 ok')})().catch(e=>{console.error(e);process.exit(1)});
