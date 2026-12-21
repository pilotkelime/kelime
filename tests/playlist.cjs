// Playlist: ekleme, sıralı oynatma (sahte YouTube oynatıcı), mini/tam görünüm
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>{window.__yt=[];window.YT={Player:function(id,o){this.o=o;this.s=-1;window.__yt.push(this);this.loadVideoById=a=>{this.vid=a.videoId;this.s=1;o.events.onStateChange({data:1})};this.pauseVideo=()=>{this.s=2;o.events.onStateChange({data:2})};this.playVideo=()=>{this.s=1;o.events.onStateChange({data:1})};this.seekTo=()=>{};this.getCurrentTime=()=>5;this.getDuration=()=>100;this.setPlaybackRate=()=>{};setTimeout(()=>o.events.onReady(),20)}}});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
await p.evaluate(()=>{window.ytApi=()=>Promise.resolve();D.lang='en';D.courses=[{id:'cv',l:'en',n:'Video Kursu'}];D.texts=['aaaaaaaaaaa','bbbbbbbbbbb','ccccccccccc'].map((y,i)=>({id:'v'+i,l:'en',c:'cv',n:'Video '+i,t:'hello world '+i,yt:'https://youtu.be/'+y}));save();plAddCourse('cv');libSet('playlist')});
await p.waitForTimeout(500);
const a=await p.evaluate(()=>[document.querySelectorAll('.plrow').length,plCfg().ids.join()]);assert.strictEqual(a[0],3,JSON.stringify(a));
await p.evaluate(()=>plPlay(0));await p.waitForTimeout(400);
const c=await p.evaluate(()=>[window.__yt[0].vid,document.getElementById('plhost').className]);assert.strictEqual(c[0],'aaaaaaaaaaa',JSON.stringify(c));assert(/full/.test(c[1]),c[1]);
await p.screenshot({path:'/tmp/t/pl_full.png'});
// v336: küçült/büyüt + durdurunca boşluk kalmaz
{const h0=await p.evaluate(()=>document.getElementById('plslot').offsetHeight);assert(h0>100,'slot with player '+h0);
 await p.evaluate(()=>plSize());await p.waitForTimeout(300);const mn=await p.evaluate(()=>[document.getElementById('plhost').className,document.getElementById('plslot').offsetHeight]);assert(/mini/.test(mn[0])&&mn[1]===0,JSON.stringify(mn));
 await p.evaluate(()=>plSize());await p.waitForTimeout(300);assert(await p.evaluate(()=>/full/.test(document.getElementById('plhost').className)));
 await p.evaluate(()=>plStop());await p.waitForTimeout(300);const z=await p.evaluate(()=>document.getElementById('plslot').offsetHeight);assert.strictEqual(z,0,'blank after stop '+z);
 await p.evaluate(()=>plPlay(0));await p.waitForTimeout(400);}
await p.evaluate(()=>{window.__yt[0].o.events.onStateChange({data:0})});await p.waitForTimeout(400);
assert.strictEqual(await p.evaluate(()=>window.__yt[0].vid),'bbbbbbbbbbb');
await p.evaluate(()=>goHome());await p.waitForTimeout(400);
const m=await p.evaluate(()=>document.getElementById('plhost').className);assert(/mini/.test(m),m);await p.screenshot({path:'/tmp/t/pl_mini.png'});
await p.evaluate(()=>{D.curCourse='cv';tab='course';draw()});await p.waitForTimeout(400);
// v686: the per-lesson playlist toggle lives in the lesson's ⋯ menu
assert(await p.evaluate(()=>{const m=document.querySelector('.lx-lc-more');if(!m)return false;m.click();const ok=!!document.querySelector('#sh2 .lx-plbtn');document.getElementById('sh2')?.remove();return ok&&!!document.querySelector('.lx-pl-addall')}));

// Ekran kapalı mod: sahte Gemini ses yanıtı
await p.evaluate(()=>{plStop();plCfg().eng='tts';localStorage.setItem('kelime-ai',JSON.stringify({key:'k',tts:'gemini-x-tts'}));D.texts[0].t='Hello there. This is a test lesson with enough text to read aloud.';const pcm=new Int16Array(12000);let s='';const u=new Uint8Array(pcm.buffer);for(let i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);window.__tts=0;window.fetch=async()=>{window.__tts++;return{ok:true,json:async()=>({candidates:[{content:{parts:[{inlineData:{mimeType:'audio/L16;codec=pcm;rate=24000',data:btoa(s)}}]}}]})}};plCfg().i=0;plCfg().ids=D.texts.map(t=>t.id);plPlay(0)});
await p.waitForTimeout(1500);
const tt=await p.evaluate(()=>({n:window.__tts,dbg:__plDebug(),cls:document.getElementById('plhost').className,src:/^blob:/.test((document.querySelector('audio')||{}).src||'x')}));
assert(tt.n>=1&&tt.dbg.T&&/tts/.test(tt.cls),JSON.stringify(tt));
await p.evaluate(()=>plRowMenu(0));assert(await p.evaluate(()=>!!document.querySelector('#plsh .plsheet')));
console.log('TTS',JSON.stringify(tt));
const mig=await p.evaluate(()=>{D.lang='de';const n=plCfg().ids.length;D.lang='en';return[n,plCfg().ids.length]});assert.deepStrictEqual(mig,[0,3],JSON.stringify(mig));
console.log('OK',a,c,m,er.filter(e=>!/serviceWorker/.test(e)));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
