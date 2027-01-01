// v921 (baştan sona kullanıcı testi bulguları), üç dil:
// 1) Ana sayfa > Günün kelimesi tek kart tekrarı: telefonun geri tuşu kartı kapatır, ana sayfada kalır, alt menü geri gelir.
// 2) Playlist düğmesi (#plToggle) yalnız Kitaplık'ta görünür (display:flex 'hidden'ı eziyordu).
// 3) Dersten açılan kelime çalışmasından telefonun geri tuşuyla çıkınca derse, kaldığın okuma modunda dönülür (ara ekran yok); sesli derste de.
// 4) Okuma modu düğmesi metin dersinde de üstte (.rd-pills), alt çubukta kopyası yok; menüde "Kaydırma Modu".
// 5) Ana sayfada "Tekrara başla" ve seviye yazıları kesilmez. 6) cardLang, dil alanı olmayan kayıtta da doğru. 7) 10 çalışma kutucuğu 5×2.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await(await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(e.message)});p.on('dialog',d=>d.dismiss().catch(()=>{}));const W=ms=>p.waitForTimeout(ms);
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);assert(await p.evaluate(()=>'CloseWatcher'in window));
const tapEl=async sel=>{const r=await p.evaluate(sel=>{const e=[...document.querySelectorAll(sel)].find(e=>e.getBoundingClientRect().width>0);if(!e)return null;e.scrollIntoView({block:'center'});const b=e.getBoundingClientRect();return[b.x+b.width/2,b.y+b.height/2]},sel);assert(r,'yok: '+sel);await p.touchscreen.tap(r[0],r[1]);await W(500)};
const TX={en:'The old keeper rarely spoke. Every evening he climbed the stairs. Ships relied on that flame.',de:'Der alte Wärter sprach selten. Jeden Abend stieg er die Treppe hinauf. Schiffe brauchten die Flamme.',ru:'Старый смотритель редко говорил. Каждый вечер он поднимался по лестнице. Корабли ждали пламя.'};
for(const l of ['en','de','ru']){
 await p.evaluate(([l,t])=>{D.lang=l;setAppLang(l);D.words={};const ws=t.replace(/[.]/g,'').split(' ').slice(0,12);ws.forEach((w,i)=>{D.words[l+':'+w.toLowerCase()]={w,l,s:1,lv:1+i%4,tr:'anlam '+i,en:'m '+i,ex:t.split('. ')[0]+'.',sc:{t:2,due:0,ivl:1,fac:2500,reps:1}}});D.words[l+':dilsiz']={w:'dilsiz',s:1,lv:1,tr:'x'};
  D.courses=[{id:'c',l,n:'K'}];const ss=t.split('. ').map(s=>s.replace(/\.$/,'')+'.');let a=0;D.texts=[{id:'t'+l,l,c:'c',n:'Metin',t},{id:'v'+l,l,c:'c',n:'Sesli',t,cues:ss.map(s=>{const q={a,b:a+4,t:s};a+=4;return q}),au:'https://localhost.invalid/a.mp3',dur:a}];DV++;save()},[l,TX[l]]);
 // 6
 assert.deepEqual(await p.evaluate(l=>[cardLang(D.words[l+':dilsiz']),cardLang(Object.values(D.words)[0]),cardLang({w:'yok'})],l),[l,l,'en'],l+' cardLang');
 // 2
 for(const[t,want]of[['dict','none'],['rev','none'],['settings','none']]){await p.evaluate(t=>go(t),t);await W(250);assert.equal(await p.evaluate(()=>getComputedStyle(document.getElementById('plToggle')).display),want,l+' plToggle '+t)}
 await p.evaluate(()=>goCourses());await W(300);assert.notEqual(await p.evaluate(()=>getComputedStyle(document.getElementById('plToggle')).display),'none',l+' plToggle kitaplık');
 // 1 + 5
 await p.evaluate(()=>go('home'));await W(400);
 const fit=await p.evaluate(()=>{const c=document.querySelector('.lx-plan-next[data-next=rev]')||document.querySelector('.lx-plan [data-plan=rev]'),s=c.querySelector('b'),e=document.querySelector('.lx-level-copy em');const r=s.getBoundingClientRect(),cr=c.getBoundingClientRect();return{cta:c.textContent.trim(),in:r.left>=cr.left-1&&r.right<=cr.right+1&&s.scrollWidth<=s.clientWidth+1,em:e?e.scrollWidth<=e.clientWidth+1:true}});
 assert(/Tekrar:? ?(\d+ kart bekliyor|Bugünün kartları bitti)/.test(fit.cta),l+' plan tekrar yazısı: '+fit.cta);assert(fit.in&&fit.em,l+' ana sayfa yazıları sığar '+JSON.stringify(fit));
 if(await p.evaluate(()=>!!document.querySelector('.lx-wotd-main'))){await tapEl('.lx-wotd-main');
  if(await p.evaluate(()=>document.body.classList.contains('reviewing'))){assert(await p.evaluate(()=>!!lxBackTarget()),l+' tek kart: geri hedefi');await p.keyboard.press('Escape');await W(300);
   assert.deepEqual(await p.evaluate(()=>[document.body.classList.contains('reviewing'),!!rv,getComputedStyle(document.getElementById('nav')).display!=='none',!!document.querySelector('.lx-wotd-main')]),[false,false,true,true],l+' tek karttan geri: ana sayfa + alt menü')}
  else{await p.evaluate(()=>document.querySelector('.lx-anki-modal')?.remove())}}
 // popstate yolu (CloseWatcher'sız tarayıcı): geçmişten gelen rota 'reviewing'i bırakmaz
 await p.evaluate(()=>{go('dict');go('home')});await W(300);await p.evaluate(()=>{const k=Object.keys(D.words)[0];revOne(k)});await W(200);await p.evaluate(()=>history.back());await W(500);
 assert.deepEqual(await p.evaluate(()=>[document.body.classList.contains('reviewing'),!!rv]),[false,false],l+' popstate: tek kart kapanır');
 // 4
 await p.evaluate(()=>{mode='read';openL(0,true)});await W(500);
 assert.deepEqual(await p.evaluate(()=>[document.querySelectorAll('.rd-pills .vl-mode-btn').length,document.querySelectorAll('.vctl .vl-mode-btn').length,document.querySelector('.rd-pills .vl-mode-btn').getAttribute('aria-label')]),[1,0,'Okuma modu: Sayfa'],l+' mod düğmesi üstte');
 await tapEl('.rd-pills .vl-mode-btn');assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('#vmm button')].slice(0,3).map(b=>b.textContent.trim())),['Sayfa Modu','Kaydırma Modu','Cümle Modu'],l+' menü adları');
 await p.evaluate(()=>[...document.querySelectorAll('#vmm button')][2].click());await W(400);assert.deepEqual(await p.evaluate(()=>[mode,document.querySelector('.rd-pills .vl-mode-btn').getAttribute('aria-label'),document.scrollingElement.scrollWidth<=innerWidth+1]),['sent','Okuma modu: Cümle',true],l+' cümle modu');
 // 7 + 3 (metin)
 await p.evaluate(()=>lqWords());await W(400);await tapEl('.lw-studybtn');
 const cols=await p.evaluate(()=>{const g=document.querySelector('.rp-study-modes');if(!g)return null;const bs=[...g.children],y0=bs[0].getBoundingClientRect().top;return[bs.length,bs.filter(b=>Math.abs(b.getBoundingClientRect().top-y0)<2).length,bs.every(b=>b.scrollWidth<=b.clientWidth+1)]});
 if(cols&&cols[0]===10)assert.deepEqual(cols,[10,5,true],l+' 10 kutucuk 5×2');
 await p.evaluate(()=>{const b=[...document.querySelectorAll('.rp-study-modes button')].find(b=>!b.disabled&&/Test/.test(b.textContent));b.click()});await W(500);assert.equal(await p.evaluate(()=>tab),'study',l+' çalışma açıldı');
 await p.evaluate(()=>history.back());await W(600);assert.deepEqual(await p.evaluate(()=>[tab,mode,!!document.querySelector('#p'),lessonWordStudy]),['lesson','sent',true,null],l+' geri: derse, cümle moduna');
 // 3 (sesli)
 await p.evaluate(()=>openL(1));await W(700);assert.equal(await p.evaluate(()=>document.querySelectorAll('.vsb .vl-mode-pill.vl-mode-btn').length>=1),true,l+' sesli derste mod düğmesi üstte');
 await p.evaluate(()=>vlLingqs());await W(400);await tapEl('.lw-studybtn');await p.evaluate(()=>{const b=[...document.querySelectorAll('.rp-study-modes button')].find(b=>!b.disabled&&/Test/.test(b.textContent));b.click()});await W(500);assert.equal(await p.evaluate(()=>tab),'study');
 await p.evaluate(()=>history.back());await W(700);assert.deepEqual(await p.evaluate(()=>[tab,lessonWordStudy]),['vlesson',null],l+' geri: sesli derse');
}
assert.deepEqual(er,[]);console.log('PASS nav-fixes-v921');await b.close()})().catch(e=>{console.error(String(e&&e.stack||e).slice(0,1500));process.exit(1)});
