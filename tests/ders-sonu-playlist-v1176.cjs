// v1176 (L44): ders sonunda beğen düğmelerinin sağında Playlist düğmesi; yoksa ekler, varsa "Playlist'te", yeniden dokununca çıkarır; satırda hizalı, taşmaz; her dilde ve ders türünde aynı
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const fs=require('fs');fs.mkdirSync('/tmp/t',{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const L of ['de','en'])for(const kind of ['ses','metin','video'])for(const W of [360,412]){
const p=await(await b.newContext({viewport:{width:W,height:860},hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))errs.push(e.message)});
await p.addInitScript(()=>{window.YT={Player:function(id,o){this.loadVideoById=()=>{};this.cueVideoById=()=>{};this.pauseVideo=()=>{};this.playVideo=()=>{};this.seekTo=()=>{};this.getCurrentTime=()=>0;this.getDuration=()=>100;this.setPlaybackRate=()=>{};this.getPlayerState=()=>2;this.destroy=()=>{};setTimeout(()=>o.events&&o.events.onReady&&o.events.onReady({target:this}),20)}}});
await p.route(/translate|wiktionary|youtube|googleapis|ytimg|wikipedia|mymemory|x\.test/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
await p.evaluate(([L,kind])=>{D.lang=L;D.playlists={};const t='house garden window court statute liability provision expose disclosure verdict tribunal clause ruling appeal witness.';D.courses=[{id:'c1',l:L,n:'Kurs'}];D.texts=[0,1].map(i=>({id:'t'+i,l:L,c:'c1',n:'Nicos Weg A1 – 20 Andere Länder '+i,t,so:i,...(kind==='ses'?{au:'https://x.test/a.mp3',cues:[{a:0,b:2,t},{a:2,b:4,t}]}:kind==='video'?{yt:'https://youtu.be/eIho2S0ZahI',cues:[{a:0,b:2,t},{a:2,b:4,t}]}:{})}));save();go('lib');openC('c1')},[L,kind]);await p.waitForTimeout(400);
await p.evaluate(k=>openL(0,k==='metin'),kind);await p.waitForTimeout(600);
await p.evaluate(k=>{D.rdAutoKnown=false;k==='metin'?lessonDone(0):vlFinish()},kind);await p.waitForTimeout(500);
const tag=`${L} ${kind} ${W}`;
const g=()=>p.evaluate(()=>{const r=document.querySelector('.lxfin-like'),b=r.querySelector('.lxfin-pl'),u=r.querySelector('.up'),d=r.querySelector('.dn'),s=r.querySelector(':scope>span'),R=e=>e.getBoundingClientRect(),rr=R(r),br=b&&R(b),ur=R(u),dr=R(d),sp=b&&b.querySelector('span');
 return{has:!!b,txt:b&&b.textContent.trim(),on:b&&b.classList.contains('on'),n:r.querySelectorAll('.lxfin-pl').length,order:b&&ur.right<=dr.left&&dr.right<=br.left,inRow:b&&br.right<=rr.right+0.5&&br.left>=rr.left,vw:innerWidth,right:b&&br.right,h:[ur.height,dr.height,br&&br.height].map(Math.round),cy:[ur.top+ur.height/2,dr.top+dr.height/2,br&&br.top+br.height/2].map(Math.round),spanOk:s.scrollWidth<=s.clientWidth+1&&R(s).right<=ur.left,sw:[s.scrollWidth,s.clientWidth,Math.round(R(s).right),Math.round(ur.left),Math.round(br.width)],lblOk:sp&&sp.scrollWidth<=sp.clientWidth+1&&R(sp).right<=br.right,inPl:plHas(D.texts[cur])}});
let a=await g();
if(kind==='ses'&&W===360)await p.screenshot({path:`/tmp/t/ytm-fin-ses360-${L}.png`});
assert(a.has&&a.n===1&&a.txt==="Playlist'e ekle"&&!a.on&&!a.inPl,tag+' '+JSON.stringify(a));
assert(a.order&&a.inRow&&a.right<=a.vw-8&&a.spanOk&&a.lblOk,tag+' layout '+JSON.stringify(a));
assert(new Set(a.h).size===1&&Math.max(...a.cy)-Math.min(...a.cy)<=1,tag+' aligned '+JSON.stringify(a));
if(kind==='video'&&W===360)await p.screenshot({path:`/tmp/t/ytm-fin-${L}.png`});
await p.locator('.lxfin-like .lxfin-pl').click();await p.waitForTimeout(250);
a=await g();assert(a.txt==="Playlist'te"&&a.on&&a.inPl&&a.n===1&&a.lblOk,tag+' added '+JSON.stringify(a)+JSON.stringify(errs)+await p.evaluate(()=>{try{const r=[D.lang,plHas(D.texts[cur]),cur,D.texts[cur]&&D.texts[cur].id,JSON.stringify(D.playlists)];plFinAdd();return r.join('|')+'|after:'+JSON.stringify(D.playlists)+'|'+document.querySelector('.lxfin-pl').outerHTML.slice(0,80)+'|'+(document.querySelector('.toast,#toast')||{}).textContent}catch(e){return 'ERR '+e.message}}));
const ids=await p.evaluate(()=>plCfg().ids.slice());assert.deepStrictEqual(ids,['t0']);
assert(await p.evaluate(()=>!!document.querySelector('.lxfin-like')),'finish page stays');
if(kind==='video'&&W===360)await p.screenshot({path:`/tmp/t/ytm-fin-on-${L}.png`});
// beğen düğmesi hâlâ çalışır
await p.locator('.lxfin-like .up').click();assert.equal(await p.evaluate(()=>D.texts[cur].lk),1);
// yeniden dokununca çıkar
await p.locator('.lxfin-like .lxfin-pl').click();await p.waitForTimeout(250);
a=await g();assert(a.txt==="Playlist'e ekle"&&!a.on&&!a.inPl,tag+' removed '+JSON.stringify(a));
// ders başka yoldan zaten playlist'teyse açılışta "Playlist'te"
await p.evaluate(()=>{plCfg().ids.push(D.texts[cur].id);save();document.getElementById('sh2')?.remove()});await p.evaluate(k=>{k==='metin'?lessonDone(0):vlFinish()},kind);await p.waitForTimeout(500);
a=await g();assert(a.txt==="Playlist'te"&&a.on,tag+' preset '+JSON.stringify(a));
assert.deepStrictEqual(errs,[],tag);await p.close()}
console.log('OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
