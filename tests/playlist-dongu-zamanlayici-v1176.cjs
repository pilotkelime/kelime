// v1176 (L44, O17): Playlist Döngü (Kapalı / Bu ders / Bütün liste + tur sayısı) ve Zamanlayıcı (15–60 dk, Ders bitince, sesi kısarak durma) seçim sayfaları
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const fs=require('fs');fs.mkdirSync('/tmp/t',{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>{window.__yt=[];window.__vol=[];window.YT={Player:function(id,o){this.o=o;window.__yt.push(this);this.n=0;this.v=100;this.loadVideoById=a=>{this.vid=a.videoId;this.n++;o.events.onStateChange({data:1})};this.pauseVideo=()=>{this.paused=1;o.events.onStateChange({data:2})};this.playVideo=()=>{this.paused=0;this.plays=(this.plays||0)+1;o.events.onStateChange({data:1})};this.seekTo=()=>{};this.getCurrentTime=()=>65;this.getDuration=()=>600;this.setPlaybackRate=()=>{};this.getVolume=()=>this.v;this.setVolume=v=>{this.v=v;window.__vol.push(v)};setTimeout(()=>o.events.onReady(),20)}}});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const W=ms=>p.waitForTimeout(ms),shot=n=>p.screenshot({path:`/tmp/t/dz-${n}.png`});
const setup=lang=>p.evaluate(lang=>{window.ytApi=()=>Promise.resolve();D.lang=lang;D.playlists={};D.courses=[{id:'c'+lang,l:lang,n:'Kurs '+lang}];D.texts=['aaaaaaaaaaa','bbbbbbbbbbb','ccccccccccc'].map((y,i)=>({id:lang+i,l:lang,c:'c'+lang,n:'Ders '+i,t:'hello world '+i,yt:'https://youtu.be/'+y}));save();plAddCourse('c'+lang);tab='lib';libSet('playlist')},lang);
const yt=()=>p.evaluate(()=>{const y=window.__yt[window.__yt.length-1];return{vid:y.vid,n:y.n,plays:y.plays||0,v:y.v,i:plCfg().i}});
const end=()=>p.evaluate(()=>{const y=window.__yt[window.__yt.length-1],x=D.texts.find(t=>t.id===plCfg().ids[plCfg().i]);x.hs=400;y.o.events.onStateChange({data:0})});
const seg=()=>p.evaluate(()=>{const s=document.querySelector('#plsh .plsheet');return{k:document.getElementById('plsh').dataset.k,rows:[...s.querySelectorAll('.plseg')].map(g=>[...g.querySelectorAll('button')].map(b=>{const r=b.getBoundingClientRect();return{t:b.textContent,on:b.getAttribute('aria-pressed'),dis:b.disabled,w:Math.round(r.width),l:r.left,r:r.right}})),sr:s.getBoundingClientRect().right,sl:s.getBoundingClientRect().left,over:[...s.querySelectorAll('.plseg button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)}});
const chips=()=>p.evaluate(()=>[...document.querySelectorAll('#plhost .plchips button')].map(e=>e.textContent));
for(const lang of ['en','de']){
await setup(lang);await W(500);await p.evaluate(()=>plPlay(0));await W(500);
// --- Zamanlayıcı sayfası
await p.click('#plsleep');await W(200);let z=await seg();
assert.strictEqual(z.k,'sleep');assert.deepStrictEqual(z.rows[0].map(x=>x.t),['Kapalı','15 dk','30 dk','45 dk','60 dk','Ders bitince']);
assert(z.rows[0].every(x=>Math.abs(x.w-z.rows[0][0].w)<=1&&x.l>=z.sl&&x.r<=z.sr),'equal, inside '+JSON.stringify(z));assert.deepStrictEqual(z.over,[]);
assert(Math.abs((z.rows[0][0].l-z.sl)-(z.sr-z.rows[0][2].r))<=1,'centred grid');
await p.click('#plsh .plseg button:nth-child(3)');await W(200);z=await seg();
assert(z.k==='sleep'&&z.rows[0][2].on==='true'&&z.rows[0].filter(x=>x.on==='true').length===1,'sheet stays open, 30 chosen '+JSON.stringify(z.rows));
assert(/30 dk kaldı/.test((await chips())[2]),JSON.stringify(await chips()));
assert(/30 dk sonra duracak/.test(await p.evaluate(()=>document.getElementById('plslpk').textContent)));
if(lang==='en')await shot('sleep-sheet');
await p.evaluate(()=>plsClose());await p.evaluate(()=>goHome());await W(400);
const mini=await p.evaluate(()=>{const h=document.getElementById('plhost'),e=h.querySelector('#plslp'),r=e.getBoundingClientRect();return{cls:h.className,txt:e.textContent,vis:!e.hidden&&r.width>0,r:r.right,vw:innerWidth,btn:[...h.querySelectorAll('button')].filter(b=>getComputedStyle(b).display!=='none'&&b.getBoundingClientRect().width>0).map(b=>b.className.split(' ')[0]||b.id).sort()}});
assert(/mini/.test(mini.cls)&&mini.vis&&/30 dk kaldı/.test(mini.txt)&&mini.r<=mini.vw,'mini shows remaining '+JSON.stringify(mini));
assert.deepStrictEqual(mini.btn,['plnext','plpp','plt','plx'].sort());if(lang==='en')await shot('mini-timer');
// süre dolunca ses kısılır, durur, ses düzeyi geri gelir
await p.evaluate(()=>{const r=Date.now.bind(Date);window.__off=31*60000;Date.now=()=>r()+window.__off});await W(4000);const mid=await p.evaluate(()=>document.querySelector("#plsleep").textContent);assert.strictEqual(mid,"Ses kısılıyor");await W(6000);
const f=await p.evaluate(()=>{const y=window.__yt[window.__yt.length-1];return{paused:y.paused,v:y.v,vol:window.__vol.slice(),chip:document.querySelector('#plsleep').textContent,hid:document.getElementById('plslp').hidden}});
assert(f.paused===1&&f.v===100&&f.vol.some(v=>v>0&&v<100)&&f.chip==='Zamanlayıcı'&&f.hid,'fade then stop '+JSON.stringify(f));
await p.evaluate(()=>{window.__vol.length=0;window.__off=0});
// Ders bitince: ders sonunda durur, sıradaki ders hazır bekler, oynatınca sıradaki başlar
await p.evaluate(()=>{tab='lib';libSet('playlist');plPlay(0)});await W(400);await p.evaluate(()=>{plSleep();plSleepSet('end')});await W(200);
assert(/Ders bitince/.test((await chips())[2]));await p.evaluate(()=>plsClose());
const n0=(await yt()).n;await end();await W(400);let y=await yt();
assert(y.n===n0&&y.i===1&&(await p.evaluate(()=>document.querySelector('#plsleep').textContent))==='Zamanlayıcı','end of lesson holds '+JSON.stringify(y));
await p.evaluate(()=>plToggle());await W(400);y=await yt();assert(y.n===n0+1&&y.vid==='bbbbbbbbbbb',JSON.stringify(y));
// --- Döngü sayfası
await p.evaluate(()=>plRep());await W(200);let d=await seg();
assert.strictEqual(d.k,'rep');assert.deepStrictEqual(d.rows.map(r=>r.map(x=>x.t)),[['Kapalı','Bu ders','Bütün liste'],['Sınırsız','2 tur','3 tur','5 tur']]);
assert(d.rows.every(r=>r.every(x=>Math.abs(x.w-r[0].w)<=1)),'equal '+JSON.stringify(d.rows));assert(d.rows[0][2].on==='true','default all');
await p.locator('#plsh .plseg').first().locator('button').first().click();await W(150);d=await seg();assert(d.k==='rep'&&d.rows[0][0].on==='true'&&d.rows[1].every(x=>x.dis),'off disables rounds '+JSON.stringify(d.rows));
await p.evaluate(()=>{plRepSet('one');plRepN(2)});await W(150);d=await seg();assert(d.rows[0][1].on==='true'&&d.rows[1][1].on==='true'&&!d.rows[1][1].dis,JSON.stringify(d.rows));
if(lang==='en')await shot('loop-sheet');
assert(/Döngü: Bu ders · 2 tur/.test((await chips())[0]),JSON.stringify(await chips()));
await p.evaluate(()=>plsClose());
// Bu ders × 2: ders iki kez çalar, her tam dinleme sayaca +1 (O17), sonra sıradaki
const ln=()=>p.evaluate(()=>{const x=D.texts.find(t=>t.id===plCfg().ids[1]);return +x.ln||0});
let s0=await yt(),l0=await ln();await end();await W(300);let s1=await yt();assert(s1.i===1&&s1.plays===s0.plays+1&&s1.n===s0.n,'replays same '+JSON.stringify([s0,s1]));
await end();await W(300);let s2=await yt();assert(s2.i===2&&s2.n===s0.n+1,'then next '+JSON.stringify(s2));assert.strictEqual(await ln(),l0+2,'each full listen counted');
// son ders de iki kez çalınca durur
await end();await W(300);await end();await W(300);let s3=await yt();assert(s3.i===2&&s3.n===s2.n,'stops after last lesson '+JSON.stringify(s3));
// Bütün liste × 2: liste iki tur çalar, sonra durur
await p.evaluate(()=>{plRepSet('all');plRepN(2);plsClose();plPlay(0)});await W(300);const a0=(await yt()).n;
for(let k=0;k<6;k++){await end();await W(250)}let a1=await yt();assert(a1.n===a0+5&&a1.i===2,'two passes then stop '+JSON.stringify([a0,a1]));
// sınırsız liste döngüsü sürer
await p.evaluate(()=>{plRepN(0);plsClose();plPlay(2)});await W(300);await end();await W(300);assert.strictEqual((await yt()).i,0,'unlimited wraps');
await p.evaluate(()=>{document.documentElement.dataset.theme='dark';plRep()});await W(200);if(lang==='en')await shot('loop-sheet-dark');
await p.evaluate(()=>{plsClose();plStop();document.documentElement.dataset.theme=''});
}
const bad=er.filter(x=>!/serviceWorker|ytimg|Failed to load/.test(x));assert.deepStrictEqual(bad,[]);
console.log('OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
