// v1175 (L44): Sıradaki başlığı, tutamakla sürükleyip taşıma, Sırala menüsü, biten dersten sonra sıradaki, daha uzun küçük oynatıcı, Playlist sayfasında alt menü gizli
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const fs=require('fs');fs.mkdirSync('/tmp/t',{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',hasTouch:false})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>{window.__yt=[];window.YT={Player:function(id,o){this.o=o;window.__yt.push(this);this.loadVideoById=a=>{this.vid=a.videoId;o.events.onStateChange({data:1})};this.pauseVideo=()=>o.events.onStateChange({data:2});this.playVideo=()=>o.events.onStateChange({data:1});this.seekTo=()=>{};this.getCurrentTime=()=>65;this.getDuration=()=>600;this.setPlaybackRate=()=>{};setTimeout(()=>o.events.onReady(),20)}}});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const W=ms=>p.waitForTimeout(ms),shot=n=>p.screenshot({path:`/tmp/t/ytm-q-${n}.png`});
const V=['eIho2S0ZahI','iCvmsMzlF7o','arj7oStGLkU','8KkKuTCFvzI','Unzc731iCUY','H14bBuluwB8'];
await p.evaluate(V=>{window.ytApi=()=>Promise.resolve();D.lang='de';D.playlists={};D.courses=[{id:'nw',l:'de',n:'Nicos Weg A1'},{id:'ab',l:'de',n:'Alltag'}];D.texts=V.map((v,i)=>({id:'n'+i,l:'de',c:i===4?'ab':'nw',n:['Nicos Weg A1 – 0'+(i+1)+' '+['Hallo!','Kein Problem!','Tschüss!','Wie geht es?','Im Café','Familie'][i]][0],t:'hallo welt '+i,yt:'https://youtu.be/'+v}));save();plAddCourse('nw');plAddCourse('ab');tab='lib';libSet('playlist')},V);
await W(600);
const ids=()=>p.evaluate(()=>plCfg().ids.slice());
const q=await p.evaluate(()=>({h:!!document.querySelector('.plqh'),sort:!!document.querySelector('.plqh .plsort'),grips:document.querySelectorAll('#pllist .plgrip').length,rows:document.querySelectorAll('#pllist .plrow').length,nav:getComputedStyle(document.getElementById('nav')).display}));
assert(q.h&&q.sort&&q.rows===6&&q.grips===6,JSON.stringify(q));assert.notStrictEqual(q.nav,'none','nav stays while nothing plays');
const i0=await ids();
// tutamakla sürükle: 1. satır 3. satırın altına
await p.evaluate(()=>{document.querySelector("#pllist .plrow").scrollIntoView({block:"center"})});await W(200);
const g=await p.evaluate(()=>{const r=[...document.querySelectorAll('#pllist .plrow')].map(x=>x.getBoundingClientRect()),gb=document.querySelectorAll('#pllist .plgrip')[0].getBoundingClientRect();return{x:gb.left+gb.width/2,y:gb.top+gb.height/2,h:r[1].top-r[0].top}});
await p.mouse.move(g.x,g.y);await p.mouse.down();for(let k=1;k<=10;k++){await p.mouse.move(g.x,g.y+g.h*2.2*k/10);await W(20)}await p.mouse.up();await W(300);
const i1=await ids();assert.deepStrictEqual(i1,[i0[1],i0[2],i0[0],...i0.slice(3)],'drag moves row '+JSON.stringify([i0,i1]));
const dom=await p.evaluate(()=>[...document.querySelectorAll('#pllist .plrow .plnm b')].map(b=>b.textContent));assert(/Kein Problem/.test(dom[0])&&/Hallo/.test(dom[2]),JSON.stringify(dom));
// çal: biten ders sonra sıradaki kendiliğinden başlar
await p.evaluate(()=>plPlay(1));await W(500);
let s=await p.evaluate(()=>({i:plCfg().i,vid:__yt[0]&&__yt[0].vid}));assert.strictEqual(s.i,1);
await p.evaluate(()=>__yt[0].o.events.onStateChange({data:0}));await W(400);
s=await p.evaluate(()=>({i:plCfg().i,id:plCfg().ids[plCfg().i],vid:__yt[0].vid}));assert.strictEqual(s.i,2,'next starts after end '+JSON.stringify(s));
const curId=s.id;
// Playlist sayfası, büyük oynatıcı: alt menü gizli
let n=await p.evaluate(()=>({nav:getComputedStyle(document.getElementById('nav')).display,cls:document.getElementById('plhost').className}));assert(/full/.test(n.cls)&&n.nav==='none',JSON.stringify(n));
await shot('list');
// Sırala menüsü: ✕ var, aynı yazılı iki seçenek yok; sıralayınca çalan ders yerinde kalır
await p.click('.plqh .plsort');await W(250);
const sm=await p.evaluate(()=>{const s=document.querySelector('#plsh .plsheet'),t=[...s.querySelectorAll('button')].map(b=>b.getAttribute('aria-label')||b.textContent.trim()),r=s.getBoundingClientRect(),top=document.elementFromPoint((r.left+r.right)/2,r.top+40);return{t,x:!!s.querySelector('.rp-close'),onTop:!!(top&&top.closest('#plsh'))}});
assert(sm.x&&sm.onTop&&new Set(sm.t).size===sm.t.length&&sm.t.includes('Ada göre (A–Z)')&&sm.t.includes('Karıştır'),JSON.stringify(sm));await shot('sort');
await p.evaluate(()=>plSort('name'));await W(300);
let a=await p.evaluate(()=>({ids:plCfg().ids.slice(),i:plCfg().i,open:!!document.getElementById('plsh'),names:plCfg().ids.map(id=>D.texts.find(t=>t.id===id).n)}));
assert.deepStrictEqual(a.names,[...a.names].sort((x,y)=>x.localeCompare(y,'tr',{numeric:true})),'sorted by name');assert.strictEqual(a.ids[a.i],curId,'current stays');
await p.evaluate(()=>plSort('rev'));await W(200);a=await p.evaluate(()=>({ids:plCfg().ids.slice(),i:plCfg().i}));assert.strictEqual(a.ids[a.i],curId);
await p.evaluate(()=>plSort('next'));await W(200);a=await p.evaluate(()=>({ids:plCfg().ids.slice(),i:plCfg().i}));assert(a.i===0&&a.ids[0]===curId,JSON.stringify(a));
await p.evaluate(()=>plSort('shuf'));await W(200);a=await p.evaluate(()=>({ids:plCfg().ids.slice(),i:plCfg().i}));assert(a.ids[a.i]===curId&&new Set(a.ids).size===6,JSON.stringify(a));
// küçük oynatıcı Playlist sayfasında: daha uzun, en altta, alt menü gizli
await p.evaluate(()=>plSize());await W(400);
const mp=await p.evaluate(()=>{const h=document.getElementById('plhost').getBoundingClientRect();return{cls:document.getElementById('plhost').className,h:h.height,b:h.bottom,vh:innerHeight,nav:getComputedStyle(document.getElementById('nav')).display}});
assert(/mini/.test(mp.cls)&&mp.h>=84&&mp.nav==='none'&&mp.vh-mp.b<=30,JSON.stringify(mp));await shot('mini');
// ana sayfada alt menü yerinde, küçük oynatıcı onun üstünde
await p.evaluate(()=>goHome());await W(500);
const hm=await p.evaluate(()=>{const h=document.getElementById('plhost').getBoundingClientRect(),nv=document.getElementById('nav'),r=nv.getBoundingClientRect();return{nav:getComputedStyle(nv).display,mb:h.bottom,nt:r.top,h:h.height}});
assert(hm.nav!=='none'&&hm.mb<=hm.nt+1&&hm.h>=84,JSON.stringify(hm));
// tek dersli listede tutamak yok
await p.evaluate(()=>{plStop();const pp=plCfg();pp.ids.splice(1);save();tab='lib';libSet('playlist')});await W(400);
const one=await p.evaluate(()=>({g:document.querySelectorAll('#pllist .plgrip').length,h:!!document.querySelector('.plqh')}));assert(one.g===0&&!one.h,JSON.stringify(one));
const bad=er.filter(x=>!/serviceWorker|ytimg|Failed to load/.test(x));assert.deepStrictEqual(bad,[]);
console.log('OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
