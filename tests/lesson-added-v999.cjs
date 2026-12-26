// v999: (1) Güncel'de "Ekleniyor" düğmesi kendi boyunda kalır (eski 'busy' sınıfı tam ekran katmanla çakışıp kartın üstünü kaplıyordu).
// (2) Ders eklenince "Ders eklendi" kartı çıkar: "Dersi aç" dersi açar, ✕ kapatır; kendiliğinden kapanmaz, ders açılınca kalkar (kılavuz L19).
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();
for(const [W,th] of [[412,'light'],[360,'dark'],[320,'light']]){const p=await(await b.newContext({viewport:{width:W,height:860},serviceWorkers:'block',isMobile:true,hasTouch:true,deviceScaleFactor:2})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
 await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxLessonAdded);
 await p.evaluate(th=>{document.documentElement.dataset.theme=th;D.lang='en';D.texts=[{id:'t1',l:'en',n:'Old lesson',t:'One two three.'},{id:'t2',l:'en',n:'Rescuers search for survivors after deadly Ecuador landslides',t:'At least 17 people have been killed. Rescuers are searching.'}];tab='lib';DV++;draw()},th);await p.waitForTimeout(500);
 const s1=await p.evaluate(()=>{const h=document.createElement('div');h.innerHTML='<div class="fdc"><div class="fdb"><b>Explosions in Kyiv</b><p>text</p></div><button type="button" class="fdadd adding" disabled aria-label="Ekleniyor"><span class="fdspin"></span><small>Ekleniyor</small></button></div>';document.querySelector('#v').append(h);const x=h.querySelector('.fdadd'),r=x.getBoundingClientRect(),c=getComputedStyle(x);const o={w:r.width,h:r.height,pos:c.position};h.remove();return o});
 assert(s1.pos!=='fixed'&&s1.w<=90&&s1.h<=90&&s1.w>=52,'Ekleniyor düğmesi '+JSON.stringify(s1));
 assert(!/class="fdadd busy"/.test(require('fs').readFileSync('feed.js','utf8')),'busy sınıfı kullanılmaz');
 await p.evaluate(()=>lxLessonAdded(D.texts[1]));await p.waitForTimeout(400);
 let s=await p.evaluate(()=>{const R=x=>x.getBoundingClientRect(),el=document.getElementById('lxAdded'),r=R(el),go=R(el.querySelector('.la-go')),x=R(el.querySelector('.la-x')),nav=document.querySelector('#nav,.bottomnav'),nr=nav&&getComputedStyle(nav).display!=='none'?R(nav):null,t=el.querySelector('.la-t b');
  return{t:el.textContent,in:r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight,sym:Math.abs(r.left-(innerWidth-r.right))<2,go:[go.width,go.height],x:[x.width,x.height],mid:Math.abs((go.top+go.height/2)-(x.top+x.height/2))<1.5,clearNav:!nr||r.bottom<=nr.top+1,tw:R(t).width,ov:document.documentElement.scrollWidth>innerWidth,inside:go.right<=x.left&&x.right<=r.right}});
 assert(/Ders eklendi/.test(s.t)&&/Rescuers search/.test(s.t)&&/Dersi aç/.test(s.t)&&s.in&&s.sym&&s.go[1]===48&&s.x[0]===44&&s.x[1]===44&&s.mid&&s.clearNav&&s.tw>=70&&!s.ov&&s.inside,'kart '+W+' '+JSON.stringify(s));
 await p.screenshot({path:`/home/claude/shots/added-${W}.png`});
 await p.waitForTimeout(5200);assert(await p.evaluate(()=>!!document.getElementById('lxAdded')),'kendiliğinden kapanmaz');
 await p.locator('#lxAdded .la-x').tap();assert(await p.evaluate(()=>!document.getElementById('lxAdded')),'✕ kapatır');
 await p.evaluate(()=>lxLessonAdded(D.texts[1],3));assert.match(await p.locator('#lxAdded small').textContent(),/3 ders eklendi/);
 await p.locator('#lxAdded .la-go').tap();await p.waitForTimeout(700);
 s=await p.evaluate(()=>({tab,cur,card:!!document.getElementById('lxAdded')}));assert(/lesson/.test(s.tab)&&s.cur===1&&!s.card,'Dersi aç '+JSON.stringify(s));
 await p.evaluate(()=>lxLessonAdded(D.texts[0]));await p.waitForTimeout(900);assert(await p.evaluate(()=>!document.getElementById('lxAdded')),'ders açıkken kart durmaz');
 assert.deepStrictEqual(er,[]);console.log('ok',W,th);await p.context().close()}
await b.close();console.log('lesson-added-v999 OK')})().catch(e=>{console.error(e);process.exit(1)});
