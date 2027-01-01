// v894 (Pilot 24.12): ana sayfa "şimdi ne yapacağım?": başlık → kaldığın ders → bugünün özeti (Tekrara başla · N kart) → günün kelimesi → My Mistakes dersi → Sıradaki dersler → Son eklenenler.
// Playlist / Güncel kartları ve Kategoriler ana sayfada yok (gezinme kütüphanede). en/de/ru/el, açık/koyu, 412×915 ve 384; yana taşma yok, My Mistakes kartı ortalı ve simetrik.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const SHOT=process.env.SHOT;
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
for(const W of[412,384]){const cx=await b.newContext({viewport:{width:W,height:915},hasTouch:true,isMobile:true,serviceWorkers:'block'}),p=await cx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxHata);
for(const l of(process.env.LANGS||'en,de,ru,el').split(','))for(const th of['light','dark'])for(const hx of[1,0]){const id=[W,l,th,hx].join('/');
 await p.evaluate(([l,th,hx])=>{document.documentElement.dataset.theme=th;D.lang=l;D.words={};for(let i=0;i<40;i++)D.words[l+':word'+i]={w:'word'+i,l,s:1,lv:1+i%4,tr:'anlam '+i,en:'syn',ex:'A word'+i+' here.',deck:'Deste',sc:{t:2,due:Date.now()-1e6,ivl:3,fac:2.5,reps:2,lapses:0}};
  D.courses=[];D.texts=[];for(let c=0;c<4;c++){D.courses.push({id:'c'+c,l,n:'Course '+c,cat:'Podcast'});for(let i=0;i<5;i++)D.texts.push({id:'t'+c+i,l,c:'c'+c,n:'Lesson '+c+'-'+i,t:'One word1 here. Two word2 there.'})}
  D.recent=['t21'];D.last='t21';D.hatalar={v:1,items:{},seen:{}};
  if(hx){D.courses.push({id:'chx',l,n:'x',hx:1});D.texts.push({id:'thx',l,c:'chx',n:'My Mistakes · A very long December lesson title 24',t:'I got cut off.\nI would rather stay.',src:'hatalar',hxf:'lexora-hatalar-'+l+'-20261224',cues:[{t:'a',tr:'b'},{t:'c',tr:'d'}]})}
  DV++;tab='lib';libView='home';draw()},[l,th,hx]);await p.waitForTimeout(350);
 const m=await p.evaluate(()=>{const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return{t:r.top+scrollY,b:r.bottom+scrollY,l:r.left,r:r.right,w:r.width,h:r.height}},q=s=>document.querySelector(s),v=q('#v').getBoundingClientRect();
  return{sw:document.scrollingElement.scrollWidth,vl:v.left,vr:v.right,top:R(q('.lx-topbar')),cont:R(q('.lx-controw')),hero:R(q('.lx-hero')),hm:R(q('.lx-hm')),hmMain:R(q('.lx-hm-main')),hmPlay:R(q('.lx-hm-play')),hmSec:q('.lx-hm-sec h3')?.textContent,hmB:q('.lx-hm-tx b')?.textContent,next:R(q('.lx-next-sec')),rec:R(q('.lx-home-section')),
   cta:(q('.lx-plan-next[data-next=rev] b')||q('.lx-plan [data-plan=rev] small'))?.textContent.trim(),noCta:!q('.lx-cta'),stats:[...document.querySelectorAll('.lx-hero-stat')].map(e=>R(e)),pl:document.querySelectorAll('#v .lx-plcard').length,cats:document.querySelectorAll('#v .lx-cat').length,nextN:document.querySelectorAll('.lx-next-sec+.shelf .lcard').length,first:q('.lx-controw .hcont b')?.textContent}});
 const J=id+' '+JSON.stringify(m);assert(m.sw<=W,'yana taşma yok '+J);assert.equal(m.pl,0,'Playlist/Güncel kartı yok '+J);assert.equal(m.cats,0,'Kategoriler yok '+J);
 assert(m.top.b<=m.cont.t&&m.cont.b<=m.hero.t,'kaldığın ders özetin üstünde '+J);assert.equal(m.first,'Lesson 2-1',J);
 assert(/40 kart bekliyor$/.test(m.cta)&&m.noCta,'v1252 (M20): tekrar sayısı Bugünkü planda, özet kartında düğme yok '+J);assert.equal(m.stats.length,3,J);assert(Math.abs(m.stats[0].w-m.stats[2].w)<1&&Math.abs((m.stats[0].l-m.vl)-(m.vr-m.stats[2].r))<12,'üçlü özet eşit '+J);
 assert(m.hm&&m.hero.b<=m.hm.t&&m.hm.b<=m.next.t&&m.next.b<=m.rec.t,'sıra: özet → My Mistakes → sıradaki → son eklenen '+J);assert.equal(m.nextN,2,'2-2 üstte Sıradaki kartında; rafta 2-3, 2-4 '+J);
 assert.equal(m.hmSec,{en:'My Mistakes',de:'Meine Fehler',ru:'Мои ошибки',el:'Τα λάθη μου'}[l],J);assert(Math.abs(m.hmMain.l-m.stats[0].l)<16&&m.hmMain.h>=56,J);
 if(hx){assert.equal(m.hmB,'2 açık cümle',J);assert(m.hmPlay&&m.hmPlay.h>=44&&Math.abs(m.hmPlay.h-m.hmMain.h)<1&&m.hmPlay.r<=m.vr+.5,'dinle düğmesi kartla aynı boy, ekranda '+J);assert(Math.abs((m.hmMain.l-m.vl)-(m.vr-m.hmPlay.r))<2,'kart ortalı '+J)}
 else{assert(!m.hmPlay&&Math.abs((m.hmMain.l-m.vl)-(m.vr-m.hmMain.r))<2,'boş kart ortalı '+J)}
 if(SHOT&&W===412&&l==='en')await p.screenshot({path:`${SHOT}/home-${th}-${hx}.png`,fullPage:true})}
 // dokunma: ders dokümanı açılır; tekrar düğmesi Tekrar'a götürür
 await p.evaluate(()=>{const l=D.lang;D.courses.push({id:'chx',l,n:'x',hx:1});D.texts.push({id:'thx',l,c:'chx',n:'My Mistakes · December 24',t:'I got cut off.',src:'hatalar',hxf:'f',cues:[{t:'a',tr:'b'}]});DV++;tab='lib';libView='home';draw()});await p.waitForTimeout(300);
 await p.evaluate(()=>document.querySelector('.lx-hm-main').click());await p.waitForTimeout(500);assert.equal(await p.evaluate(()=>D.texts[cur]&&D.texts[cur].id),'thx','ders açılır');
 await p.evaluate(()=>{tab='lib';libView='home';draw()});await p.waitForTimeout(300);/* v1252 (M20): seviye kutusu istatistikleri açar, sözlüğü değil */await p.evaluate(()=>document.querySelector('.lx-level-chip').click());await p.waitForTimeout(300);assert.equal(await p.evaluate(()=>tab),'stats');await p.evaluate(()=>{tab='lib';libView='home';draw()});await p.waitForTimeout(300);await p.evaluate(()=>(document.querySelector('.lx-plan [data-plan=rev]')||document.querySelector('.lx-plan-next[data-next=rev] .lx-plan-start')).click());await p.waitForTimeout(300);assert.equal(await p.evaluate(()=>tab),'rev');
 assert.deepEqual(er,[]);await cx.close()}
console.log('PASS home-now-v894');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
