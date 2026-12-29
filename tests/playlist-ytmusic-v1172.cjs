// v1172 (L44): Playlist YouTube Music tarzı — simetrik oynatıcı, liste başlık kartı, küçük oynatıcı, seçenek sheet'i, mp4 kendi sesi
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const fs=require('fs');fs.mkdirSync('/tmp/t',{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>{window.__yt=[];window.YT={Player:function(id,o){this.o=o;window.__yt.push(this);this.loadVideoById=a=>{this.vid=a.videoId;o.events.onStateChange({data:1})};this.pauseVideo=()=>o.events.onStateChange({data:2});this.playVideo=()=>o.events.onStateChange({data:1});this.seekTo=()=>{};this.getCurrentTime=()=>65;this.getDuration=()=>600;this.setPlaybackRate=()=>{};setTimeout(()=>o.events.onReady(),20)}}});
const wav=(()=>{const n=8000*20,h=Buffer.alloc(44);h.write('RIFF',0);h.writeUInt32LE(36+n*2,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(8000,24);h.writeUInt32LE(16000,28);h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(n*2,40);return Buffer.concat([h,Buffer.alloc(n*2)])})();
await p.route('https://cdn.example.org/**',r=>r.fulfill({status:200,contentType:'audio/wav',body:wav}));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const W=ms=>p.waitForTimeout(ms),shot=n=>p.screenshot({path:`/tmp/t/ytm-${n}.png`});
await p.evaluate(()=>{window.ytApi=()=>Promise.resolve();D.lang='en';D.playlists={};D.courses=[{id:'cv',l:'en',n:'TED Talks'}];D.texts=[
 {id:'v0',l:'en',c:'cv',n:'How to speak so that people want to listen',t:'hello world one',yt:'https://youtu.be/eIho2S0ZahI'},
 {id:'a0',l:'en',c:'cv',n:'Sesli LingQ dersi',t:'hello world two '.repeat(5),au:'https://cdn.example.org/a0.mp3'},
 {id:'m0',l:'en',c:'cv',n:'Video dosyası dersi',t:'hello world three',yt:'https://cdn.example.org/m0.mp4'},
 {id:'v1',l:'en',c:'cv',n:'The power of vulnerability',t:'hello world four',yt:'https://youtu.be/iCvmsMzlF7o'}];save();plAddCourse('cv');tab='lib';libSet('playlist')});
await W(600);
const r0=await p.evaluate(()=>({rows:document.querySelectorAll('.plrow').length,kinds:[...document.querySelectorAll('.plk')].map(e=>e.textContent),hero:!!document.querySelector('.plhero'),btn:[...document.querySelectorAll('.plha button')].map(e=>{const r=e.getBoundingClientRect();return[e.textContent.trim(),Math.round(r.width),Math.round(r.left),Math.round(r.right)]}),vw:innerWidth}));
assert.strictEqual(r0.rows,4,JSON.stringify(r0));assert.deepStrictEqual([...r0.kinds].sort(),['Ses','Video dosyası','YouTube','YouTube'],JSON.stringify(r0.kinds));
assert(r0.hero&&r0.btn.length===2&&Math.abs(r0.btn[0][1]-r0.btn[1][1])<=1,'hero buttons equal '+JSON.stringify(r0.btn));
await shot('list');
// büyük oynatıcı: ana düğmeler ortalı ve simetrik
await p.evaluate(()=>plPlay(plCfg().ids.indexOf('v0')));await W(1300);
const g=await p.evaluate(()=>{const h=document.getElementById('plhost'),R=e=>{const r=e.getBoundingClientRect();return{l:r.left,r:r.right,t:r.top,w:r.width,c:(r.left+r.right)/2,vis:getComputedStyle(e).display!=='none'&&r.width>0}},q=s=>R(h.querySelector(s));return{cls:h.className,host:R(h),b5:q('.pl5'),pr:q('.plprev'),pp:q('.plpp'),nx:q('.plnext'),f5:q('.plf5'),x:q('.plx'),sz:q('.plsz'),chips:[...h.querySelectorAll('.plchips button')].map(R),chipOver:[...h.querySelectorAll('.plchips button')].filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1).map(e=>e.textContent),hp:getComputedStyle(document.querySelector('.plhp')).display,time:h.querySelector('.pltime').textContent}});
assert(/full/.test(g.cls),g.cls);
assert(Math.abs(g.pp.c-g.host.c)<=2,'play centred '+JSON.stringify([g.pp.c,g.host.c]));
assert(Math.abs((g.pp.l-g.pr.r)-(g.nx.l-g.pp.r))<=1&&Math.abs((g.pr.l-g.b5.r)-(g.f5.l-g.nx.r))<=1&&Math.abs(g.b5.w-g.f5.w)<=1&&Math.abs(g.pr.w-g.nx.w)<=1,'symmetric row '+JSON.stringify(g));
assert(Math.abs((g.x.l-g.host.l)-(g.host.r-g.sz.r))<=1&&Math.abs(g.x.t-g.sz.t)<=1,'close/minimise symmetric '+JSON.stringify([g.x,g.sz]));
assert(g.chips.length===3&&g.chips.every(c=>c.vis&&c.l>=g.host.l&&c.r<=g.host.r),'chips inside '+JSON.stringify(g.chips));
assert.deepStrictEqual(g.chipOver,[],'chip text fits');
assert.strictEqual(g.hp,'none','hero play hidden while player runs (no duplicate)');assert(/1:05/.test(g.time),g.time);
await shot('full');
// seçenekler: aynı yazılı iki düğme yok; anahtar değişince sheet açık kalır
await p.evaluate(()=>plOpts());await W(150);
const o1=await p.evaluate(()=>{const s=document.querySelector('#plsh .plsheet'),t=[...s.querySelectorAll('button')].map(b=>b.getAttribute('aria-label')||b.textContent.trim());const r=s.getBoundingClientRect(),top=document.elementFromPoint((r.left+r.right)/2,r.top+40);return{t,uniq:new Set(t).size===t.length,onTop:!!(top&&top.closest('#plsh')),sw:s.querySelector('.lw-tg').getAttribute('aria-checked')}});
assert(o1.uniq,JSON.stringify(o1.t));assert(o1.onTop,'options sheet above the player');await shot('opts');
await p.click('#plsh .lw-tg');await W(300);const o2=await p.evaluate(()=>({open:!!document.querySelector('#plsh .plsheet'),sw:document.querySelector('#plsh .lw-tg').getAttribute('aria-checked'),eng:plCfg().eng}));
assert(o2.open&&o2.sw!==o1.sw&&o2.eng==='tts',JSON.stringify([o1,o2]));
await p.click('#plsh .lw-tg');await W(300);await p.evaluate(()=>plsClose());assert.strictEqual(await p.evaluate(()=>plCfg().eng),'yt');
await p.evaluate(()=>plPlay(plCfg().ids.indexOf('v0')));await W(500);
// küçük oynatıcı: yalnız kapak, ad, oynat, sonraki, kapat; ekrandan taşmaz; ada dokununca büyük oynatıcıya döner
await p.evaluate(()=>goHome());await W(500);
const m=await p.evaluate(()=>{const h=document.getElementById('plhost'),vis=[...h.querySelectorAll('button')].filter(b=>getComputedStyle(b).display!=='none'&&b.getBoundingClientRect().width>0).map(b=>b.className.split(' ')[0]||b.id),r=h.getBoundingClientRect();return{cls:h.className,vis,r:r.right,l:r.left,vw:innerWidth}});
assert(/mini/.test(m.cls),m.cls);assert.deepStrictEqual(m.vis.sort(),['plnext','plpp','plt','plx'].sort(),JSON.stringify(m));assert(m.l>=0&&m.r<=m.vw,JSON.stringify(m));
await shot('mini');
await p.click('#plhost .plt');await W(700);
const e=await p.evaluate(()=>({tab,lv:libView,cls:document.getElementById('plhost').className}));assert(e.tab==='lib'&&e.lv==='playlist'&&/full/.test(e.cls),JSON.stringify(e));
// mp4 dersi kendi sesiyle <audio> üzerinden çalar
await p.evaluate(()=>plPlay(plCfg().ids.indexOf('m0')));await W(600);
const a=await p.evaluate(()=>({i:plCfg().i,m0:plCfg().ids.indexOf('m0'),dbg:__plDebug(),cls:document.getElementById('plhost').className,bg:document.getElementById('plbg').textContent}));
assert(a.i===a.m0&&a.dbg.T&&/tts/.test(a.cls)&&/kapalıyken de çalar/.test(a.bg),JSON.stringify(a));
// karanlık tema ve başka dil
await p.evaluate(()=>{document.documentElement.dataset.theme='dark';plPlay(plCfg().ids.indexOf('v0'))});await W(500);await shot('full-dark');
await p.evaluate(()=>{plStop();D.lang='de';draw()});await W(400);
const de=await p.evaluate(()=>({hero:!!document.querySelector('.plhero'),rows:document.querySelectorAll('.plrow').length}));assert(de.hero&&de.rows===0,JSON.stringify(de));
const bad=er.filter(x=>!/serviceWorker|ytimg|Failed to load/.test(x));assert.deepStrictEqual(bad,[]);
console.log('OK',JSON.stringify({kinds:r0.kinds,opts:o1.t}));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
