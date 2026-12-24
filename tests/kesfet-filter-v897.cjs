// v897 (Pilot 24.12): Keşfet aramasında LingQ'daki gibi süzgeçler: Kurslar / Dersler, tür (Video / Sesli / Okuma), süre (kısa / orta / uzun), sıralama (beğeni / A–Z / kısadan uzuna).
// Süzgeç düğmesi arama kutusunun yanında (kütüphanedekiyle aynı), pencere seçim değişince AÇIK kalır; en/de/ru/el, açık/koyu, 412 ve 384; yana taşma yok.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const SHOT=process.env.SHOT;
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
for(const W of[412,384]){const cx=await b.newContext({viewport:{width:W,height:915},hasTouch:true,isMobile:true,serviceWorkers:'block'}),p=await cx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.depoDebug);
for(const l of(process.env.LANGS||'en,de,ru,el').split(','))for(const th of['light','dark']){const id=[W,l,th].join('/');
 await p.evaluate(([l,th])=>{document.querySelector('#sh2')?.remove();document.documentElement.dataset.theme=th;D.lang=l;D.courses=[];D.texts=[];const cats=['Podcast','Kitaplar','Haber'];
  // 6 kurs: i. kursun 1. dersi türü i%3 (0 okuma, 1 sesli, 2 video), süresi 100+i*200 sn; 2. dersi sesli 1000 sn
  depoDebug.idx={v:2,courses:Array.from({length:6},(_,i)=>({k:l+':'+(100+i),l,n:'Course '+'FEDCBA'[i],lqid:100+i,lvl:1+i%6,cat:cats[i%3],cover:'',desc:'',nl:2,na:1,lk:i*5,p:'x',o:0,z:1,les:[[1000+i,'Lesson '+'zyxwvu'[i],100+i*200,i%3],[2000+i,'Long talk '+i,1000,1]]}))};window._lxDepoAsk=2;DV++;depoSet('clear');depoSet('q','');depoSet('lv',0);depoSet('hv',0);depoSet('cat','');tab='depo';draw()},[l,th]);
 await p.waitForSelector('#depoFbtn');await p.waitForTimeout(250);
 const g=()=>p.evaluate(()=>{const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return{l:r.left,r:r.right,t:r.top,b:r.bottom,w:r.width,h:r.height,cy:(r.top+r.bottom)/2}},q=s=>document.querySelector(s);
  return{sw:document.scrollingElement.scrollWidth,box:R(q('.depo .kf-q')),btn:R(q('#depoFbtn')),bn:q('#depoFbtn .lib-fn')?.textContent||'',cards:[...document.querySelectorAll('#depoList .kf-card b')].map(e=>e.textContent),rows:[...document.querySelectorAll('#depoList .kf-lrows .depo-l b')].map(e=>e.textContent),h:q('#depoList .kf-sec h3')?.textContent.trim(),rails:document.querySelectorAll('#depoList .kf-rail').length,
   sheet:!!q('#sh2 .kf-fs'),on:[...document.querySelectorAll('#sh2 .kf-fs .lfs-grid button.on b')].map(e=>e.textContent),go:q('#sh2 .lfs-go')?.textContent,grids:[...document.querySelectorAll('#sh2 .kf-fs .lfs-grid')].map(G=>{const bs=[...G.children].map(R);return{n:bs.length,eq:bs.every(x=>Math.abs(x.w-bs[0].w)<1&&x.h>=44),l:bs[0].l,r:bs[bs.length-1].r}}),sh:R(q('#sh2 .kf-fs')),x:R(q('#sh2 .kf-fs .depo-x')),rowsFit:[...document.querySelectorAll('#depoList .kf-lrows .depo-l')].every(e=>e.getBoundingClientRect().right<=innerWidth+.5)}});
 let m=await g();const J=()=>id+' '+JSON.stringify(m);
 assert(m.sw<=W,J());assert(m.btn.h>=44&&m.btn.r<=W&&m.btn.l>=m.box.r&&Math.abs(m.btn.cy-m.box.cy)<1.6,'süzgeç düğmesi kutunun yanında, aynı hizada '+J());assert.equal(m.bn,'');assert(m.rails>=1,'süzgeç yokken raflar '+J());
 await p.tap('#depoFbtn');await p.waitForSelector('#sh2 .kf-fs');m=await g();assert.deepEqual(m.on,['Kurslar','En beğenilen'],J());assert.equal(m.go,'6 kursu göster',J());
 assert.deepEqual(m.grids.map(x=>x.n),[2,3,3,3]);for(const G of m.grids){assert(G.eq,'düğmeler eşit ve dokunulabilir '+J());assert(Math.abs((G.l-m.sh.l)-(m.sh.r-G.r))<1.5,'satır ortalı '+J())}assert(m.x&&m.x.h>=44,J());
 // tür: Video → 2 kurs (i=2,5); pencere AÇIK kalır
 await p.evaluate(()=>[...document.querySelectorAll('#sh2 .lfs-grid button')].find(b=>b.textContent==='Video').click());await p.waitForTimeout(200);m=await g();assert(m.sheet,'seçimde pencere kapanmaz '+J());assert.deepEqual(m.on,['Kurslar','Video','En beğenilen'],J());assert.equal(m.go,'2 kursu göster',J());assert.deepEqual(m.cards,['Course A','Course D'],'beğeniye göre '+J());assert.equal(m.bn,'1');
 // A–Z
 await p.evaluate(()=>depoSet('sort','az'));await p.waitForTimeout(150);m=await g();assert.deepEqual(m.cards,['Course A','Course D'],J());await p.evaluate(()=>{depoSet('kind','v');depoSet('sort','az')});await p.waitForTimeout(150);m=await g();assert.deepEqual(m.cards,['Course A','Course B','Course C','Course D','Course E','Course F'],'A–Z '+J());
 // Dersler + Sesli + Uzun → yalnız 6 'Long talk'; kısadan uzuna sıralama; Dersler + Kısa → süre < 5 dk olanlar (100 ve 300 değil: 300 orta)
 await p.evaluate(()=>{depoSet('show','d');depoSet('kind','a');depoSet('len',3);depoSet('sort','lk')});await p.waitForTimeout(200);m=await g();assert.equal(m.rows.length,6,J());assert(m.rows.every(x=>/^Long talk/.test(x)),J());assert.equal(m.go,'6 dersi göster');assert.equal(m.bn,'3');assert.equal(m.h,'Dersler 6',J());
 await p.evaluate(()=>{depoSet('kind','a');depoSet('len',1);depoSet('sort','dur')});await p.waitForTimeout(200);m=await g();assert.deepEqual(m.rows,['Lesson z'],'kısa: yalnız 100 sn '+J());
 await p.evaluate(()=>depoSet('len',2));await p.waitForTimeout(150);m=await g();assert.deepEqual(m.rows,['Lesson y','Lesson x','Lesson w','Lesson v'],'orta, kısadan uzuna (300, 500, 700, 900) '+J());assert(m.rowsFit&&m.sw<=W,J());
 if(SHOT&&W===412&&l==='en')await p.screenshot({path:`${SHOT}/kf-${th}-sheet.png`});
 await p.tap('#sh2 .lfs-go');await p.waitForTimeout(200);m=await g();assert(!m.sheet);if(SHOT&&W===412&&l==='en')await p.screenshot({path:`${SHOT}/kf-${th}-rows.png`});
 // satıra dokununca ders önizlemesi; Temizle rafları geri getirir
 await p.evaluate(()=>document.querySelector('#depoList .kf-lrows .depo-l').click());await p.waitForSelector('#sh2 .dp-tt');assert.equal(await p.evaluate(()=>document.querySelector('#sh2 .dp-tt b').textContent),'Lesson y');await p.evaluate(()=>document.querySelector('#sh2').remove());
 await p.tap('#depoFbtn');await p.waitForSelector('#sh2 .lfs-clear');await p.waitForTimeout(450);await p.tap('#sh2 .lfs-clear');await p.waitForTimeout(200);m=await g();assert(m.sheet&&m.bn===''&&m.rails>=1&&m.rows.length===0,'temizle '+J());assert.deepEqual(m.on,['Kurslar','En beğenilen']);
 await p.tap('#sh2 .kf-fs .depo-x');await p.waitForTimeout(150);assert.equal(await p.$('#sh2'),null,'✕ kapatır')}
 assert.deepEqual(er,[]);await cx.close()}
console.log('PASS kesfet-filter-v897');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
