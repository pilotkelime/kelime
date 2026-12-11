// Playlist: ekleme, sıralı oynatma (sahte YouTube oynatıcı), mini/tam görünüm
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>{window.__yt=[];window.YT={Player:function(id,o){this.o=o;this.s=-1;window.__yt.push(this);this.loadVideoById=a=>{this.vid=a.videoId;this.s=1;o.events.onStateChange({data:1})};this.pauseVideo=()=>{this.s=2;o.events.onStateChange({data:2})};this.playVideo=()=>{this.s=1;o.events.onStateChange({data:1})};this.seekTo=()=>{};this.getCurrentTime=()=>5;this.getDuration=()=>100;this.setPlaybackRate=()=>{};setTimeout(()=>o.events.onReady(),20)}}});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
await p.evaluate(()=>{window.ytApi=()=>Promise.resolve();D.lang='en';D.courses=[{id:'cv',l:'en',n:'Video Kursu'}];D.texts=['aaaaaaaaaaa','bbbbbbbbbbb','ccccccccccc'].map((y,i)=>({id:'v'+i,l:'en',c:'cv',n:'Video '+i,t:'hello world '+i,yt:'https://youtu.be/'+y}));save();plAddCourse('cv');libSet('playlist')});
await p.waitForTimeout(500);
const a=await p.evaluate(()=>[document.querySelectorAll('.plrow').length,D.playlist.ids.join()]);assert.strictEqual(a[0],3,JSON.stringify(a));
await p.evaluate(()=>plPlay(0));await p.waitForTimeout(400);
const c=await p.evaluate(()=>[window.__yt[0].vid,document.getElementById('plhost').className]);assert.strictEqual(c[0],'aaaaaaaaaaa',JSON.stringify(c));assert(/full/.test(c[1]),c[1]);
await p.screenshot({path:'/tmp/t/pl_full.png'});
await p.evaluate(()=>{window.__yt[0].o.events.onStateChange({data:0})});await p.waitForTimeout(400);
assert.strictEqual(await p.evaluate(()=>window.__yt[0].vid),'bbbbbbbbbbb');
await p.evaluate(()=>goHome());await p.waitForTimeout(400);
const m=await p.evaluate(()=>document.getElementById('plhost').className);assert(/mini/.test(m),m);await p.screenshot({path:'/tmp/t/pl_mini.png'});
await p.evaluate(()=>{D.curCourse='cv';tab='course';draw()});await p.waitForTimeout(400);
assert(await p.evaluate(()=>!!document.querySelector('.lx-plbtn')&&!!document.querySelector('.lx-pl-addall')));
console.log('OK',a,c,m,er.filter(e=>!/serviceWorker/.test(e)));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
