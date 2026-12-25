const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const s=fs.readFileSync('library.js','utf8');const c={URL,WeakMap};vm.createContext(c);
const vmap=fs.readFileSync('videomap.js','utf8');vm.runInContext(vmap.slice(vmap.indexOf('const LX_VIDMAP='),vmap.indexOf('const lxVidNorm=')),c);// v927: LingQ ses derslerinin video adayları (gerçek tablo)
vm.runInContext(s.slice(s.indexOf('function lxYoutubeId'),s.indexOf('function thumbOf')),c);
vm.runInContext('var vlSeeking=null,vlRenderId=1,_vlYpR=1,window=this;'+s.slice(s.indexOf('function vlPosNow('),s.indexOf('let _vlRmT=')),c);
for(const u of ['rRepnhXq33s','https://youtu.be/rRepnhXq33s?t=22','https://www.youtube.com/watch?v=rRepnhXq33s','https://m.youtube.com/live/rRepnhXq33s','https://www.youtube-nocookie.com/embed/rRepnhXq33s'])assert.equal(c.lxYoutubeId(u),'rRepnhXq33s');
for(const u of ['https://evil.test/?v=rRepnhXq33s','javascript:alert(1)','https://youtube.com.evil.test/watch?v=rRepnhXq33s','https://youtu.be/abc','https://youtube.com/watch?v=rRepnhXq33sx'])assert.equal(c.lxYoutubeId(u),'');
assert.equal(c.vlVideoId({n:'Julian Treasure: The 4 ways sound affects us',au:'a.mp3'}),'rRepnhXq33s');
assert.equal(c.vlVideoId({n:'The 4 ways sound affects us'}),'');
assert.equal(c.vlVideoId({n:'Julian Treasure: The 4 ways sound affects us',yt:'https://youtu.be/aaaaaaaaaaa'}),'aaaaaaaaaaa');
assert.equal(vm.runInContext("ytId({videoUrl:'https://youtu.be/rRepnhXq33s'})",c),'rRepnhXq33s');
console.log('PASS lesson source parsing, host checks and exact TED recovery');
const x={id:'video-1',yt:'rRepnhXq33s',au:'https://audio.test/a.mp3',cues:[{a:0,b:5,t:'Keep this.'}],vt:12};
c.D={texts:[x]};c.cur=0;c.tab='vlesson';let stopped=0,destroyed=0,drawn=0;
c.yp={getCurrentTime:()=>37,getPlayerState:()=>1,destroy:()=>destroyed++};c.vlStop=()=>stopped++;c.draw=()=>drawn++;
c.vlMediaToggle();assert.equal(c.vlCarry.time,37);assert.equal(c.vlCarry.playing,true);assert.equal(c.vlCarry.lessonId,'video-1');assert.equal(stopped,1);assert.equal(destroyed,1);assert.equal(drawn,1);assert.equal(x.vt,12);assert.equal(x.cues[0].t,'Keep this.');
assert.match(c.vlMediaBar(x),/Videoyu aç/);const status={textContent:''};c.document={getElementById:()=>status};c.vlMediaError(x);assert.match(status.textContent,/Video yüklenemedi\..*ses kaydına geç/);
// video açılamazsa ders kendiliğinden ses kaydına geçer (kaldığı yer korunur) ve bunu söyler
c.vlMediaToggle();assert.match(c.vlMediaBar(x),/Ses kaydını aç/);c.yp={getCurrentTime:()=>37,getPlayerState:()=>1,destroy(){}};let said='';c.toast=m=>said=m;status.textContent='';const d0=drawn;c.vlMediaError(x);assert.match(said,/ders sesiyle sürüyor/);assert.match(c.vlMediaBar(x),/Videoyu aç/);assert.equal(c.vlCarry.time,37);assert.equal(drawn,d0+1);assert.equal(status.textContent,'');
// Loading errors must reject and allow a retry, rather than leaving the player waiting indefinitely.
const index=fs.readFileSync('index.html','utf8');let script;
const z={window:{},setTimeout,clearTimeout,Promise,Error,document:{createElement:()=>({}),head:{append:s=>{script=s}}}};vm.createContext(z);vm.runInContext(index.slice(index.indexOf('let ytReady=null;'),index.indexOf('async function loadYT')),z);
(async()=>{const p=z.ytApi();assert.equal(z.ytApi(),p);script.onerror();await assert.rejects(p,/YouTube yüklenemedi/);const next=z.ytApi();z.window.onYouTubeIframeAPIReady();await next;console.log('PASS media switch continuity and API failure recovery')})().catch(e=>{console.error(e);process.exitCode=1});
