// Playlist: LingQ sesli dersler kilit ekranında, ekran kapalıyken video dersine geçiş, ses hatası. Tarayıcısız: node tests/playlist-screenoff.cjs
const vm=require('vm'),fs=require('fs'),assert=require('assert');
function El(tag){this.tag=tag;this.style={};this.children=[];this.classList={s:new Set(),add:(...a)=>a.forEach(x=>this.classList.s.add(x)),remove:(...a)=>a.forEach(x=>this.classList.s.delete(x)),toggle:(x,f)=>{if(f===undefined)f=!this.classList.s.has(x);f?this.classList.s.add(x):this.classList.s.delete(x)},contains:x=>this.classList.s.has(x)};this.innerHTML='';this.textContent=''}
El.prototype.querySelector=function(){return new El('x')};El.prototype.appendChild=function(c){this.children.push(c);return c};El.prototype.append=El.prototype.appendChild;El.prototype.getBoundingClientRect=()=>({top:0,bottom:0});El.prototype.remove=()=>{};El.prototype.addEventListener=()=>{};El.prototype.setAttribute=function(k,v){this[k]=v};
const body=new El('body');body.contains=()=>true;
const audios=[];
class FakeAudio{constructor(){this.l={};this.paused=true;this.currentTime=0;this.duration=120;this.playbackRate=1;this._src='';audios.push(this)}
 set src(v){this._src=v}get src(){return this._src}addEventListener(n,f){(this.l[n]=this.l[n]||[]).push(f)}fire(n){(this.l[n]||[]).forEach(f=>f())}
 play(){this.paused=false;this.fire('play');return Promise.resolve()}pause(){this.paused=true;this.fire('pause')}}
const toasts=[],ms={handlers:{},pos:null};
const ctx={console,setTimeout,clearTimeout,setInterval:(f)=>{ctx.__tick=f;return 1},requestAnimationFrame:f=>f(),innerHeight:800,
 Blob,URL:{createObjectURL:()=>'blob:x'+Math.random(),revokeObjectURL:()=>{}},Audio:FakeAudio,
 localStorage:{m:{},getItem(k){return this.m[k]??null},setItem(k,v){this.m[k]=String(v)},removeItem(k){delete this.m[k]}},
 navigator:{mediaSession:{setActionHandler:(n,f)=>ms.handlers[n]=f,setPositionState:o=>ms.pos=o,metadata:null,playbackState:''}},MediaMetadata:function(o){Object.assign(this,o)},
 document:{hidden:false,body,createElement:t=>new El(t),getElementById:()=>null,querySelector:()=>null,activeElement:null,addEventListener:(n,f)=>{(ctx.__dl[n]=ctx.__dl[n]||[]).push(f)}},__dl:{},
 toast:m=>toasts.push(m),save:()=>{},tab:'home',draw:()=>{},esc:s=>s,lxIcon:()=>'<svg></svg>',thumbOf:()=>'',ytId:t=>t&&/youtu/.test(t.yt||'')?t.yt.slice(-11):'',lxMp4:x=>x&&/\.mp4$/.test(x.yt||'')?x.yt:'',
 aiCfg:()=>({key:ctx.__key||'',tts:'gemini-x-tts'}),aiSave:()=>{},lessonsOf:cid=>ctx.D.texts.filter(t=>t.c===cid).map(t=>[t]),sentsOf:t=>[[0,t.t.length]],
 gemFetch:async()=>{ctx.__gem=(ctx.__gem||0)+1;return{candidates:[{content:{parts:[{inlineData:{mimeType:'audio/L16;rate=24000',data:Buffer.from(new Uint8Array(100)).toString('base64')}}]}}]}},
 atob:s=>Buffer.from(s,'base64').toString('binary'),indexedDB:{open:()=>{const r={};setTimeout(()=>r.onerror&&r.onerror());return r}},
 addEventListener:()=>{},ytApi:()=>Promise.reject(new Error('no yt'))};
ctx.window=ctx;ctx.D={lang:'en',courses:[{id:'c1',l:'en',n:'LingQ A1'},{id:'c2',l:'de',n:'DE'}],texts:[
 {id:'a1',l:'en',c:'c1',n:'Audio 1',t:'Hello world. '.repeat(10),au:'https://cdn.example.org/a1.mp3'},
 {id:'v1',l:'en',c:'c1',n:'Video 1',t:'Some transcript text that is long enough to be read aloud.',yt:'https://youtu.be/aaaaaaaaaaa'},
 {id:'a2',l:'en',c:'c1',n:'Audio 2',t:'x',au:'https://cdn.example.org/a2.mp3'},
 {id:'d1',l:'de',c:'c2',n:'DE Audio',t:'Hallo',au:'https://cdn.example.org/d1.mp3'},
 {id:'m1',l:'en',c:'c3',n:'Mp4 1',t:'x',yt:'https://cdn.example.org/m1.mp4'},{id:'v2',l:'en',c:'c3',n:'Video 2',t:'y',yt:'https://youtu.be/bbbbbbbbbbb'},{id:'m2',l:'en',c:'c3',n:'Mp4 2',t:'x',yt:'https://cdn.example.org/m2.mp4'},{id:'v3',l:'en',c:'c3',n:'Video 3',t:'z',yt:'https://youtu.be/ccccccccccc'}]};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(process.argv[2]||require('path').join(__dirname,'..','playlist.js'),'utf8'),ctx);
const W=ctx,sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 W.plAddCourse('c1');assert.deepStrictEqual([...W.plCfg().ids],['a1','v1','a2']);
 // language separation
 W.D.lang='de';assert.strictEqual(W.plCfg().ids.length,0);W.plAddCourse('c2');assert.deepStrictEqual([...W.plCfg().ids],['d1']);W.D.lang='en';
 // own audio plays through <audio>, even in 'yt' engine
 await W.plPlay(0);await sleep(20);const A=audios[0];
 assert.strictEqual(A.src,'https://cdn.example.org/a1.mp3');assert(!A.paused);assert(W.__plDebug().T&&!A.paused);
 // lock-screen position
 A.currentTime=30;W.__tick();assert(ms.pos&&ms.pos.duration===120&&ms.pos.position===30,JSON.stringify(ms.pos));
 ms.handlers.seekto({seekTime:50});assert.strictEqual(A.currentTime,50);
 // end -> next is a YouTube lesson; screen off + Gemini key -> its text is read aloud instead of silence
 W.document.hidden=true;W.__key='k';A.currentTime=119;W.__tick();await sleep(20);assert(W.__gem>=1,'prefetch next TTS');
 A.fire('ended');await sleep(50);
 assert.strictEqual(W.plCfg().i,1);assert(/^blob:/.test(A.src),A.src+' '+toasts.join('|')+JSON.stringify(W.__plDebug()));
 // next: LingQ audio again
 A.fire('ended');await sleep(50);assert.strictEqual(W.plCfg().i,2);assert.strictEqual(A.src,'https://cdn.example.org/a2.mp3');
 // broken file -> skip with message
 A.fire('error');await sleep(400);assert.strictEqual(W.plCfg().i,0);assert(toasts.some(m=>/açılamadı/.test(m)),toasts.join('|'));
 // repeat one keeps same src
 W.plStop();W.plCfg().rep='one';await W.plPlay(0);await sleep(20);const s0=A.src;A.fire('ended');await sleep(20);assert.strictEqual(A.src,s0);assert.strictEqual(W.plCfg().i,0);
 // screen on + no key: video lesson does not try TTS
 W.document.hidden=false;W.__key='';assert.strictEqual(W.__plDebug().eng,'yt');
 // v1172: mp4 video dosyası kendi sesiyle <audio> üzerinden çalar (ekran kapalıyken de)
 W.plStop();W.plCfg().rep='all';W.plCfg().ids.splice(0);W.plCfg().i=0;W.plAddCourse('c3');assert.deepStrictEqual([...W.plCfg().ids],['m1','v2','m2','v3']);
 await W.plPlay(0);await sleep(20);assert.strictEqual(A.src,'https://cdn.example.org/m1.mp4');assert(!A.paused);
 // kilit ekranı: duraklat iki kez basılınca da durur (eskiden aç/kapa yapıyordu), oynat devam ettirir
 ms.handlers.pause();assert(A.paused);ms.handlers.pause();assert(A.paused,'pause twice stays paused');ms.handlers.play();assert(!A.paused);
 A.currentTime=10;ms.handlers.seekforward({});assert.strictEqual(A.currentTime,15);ms.handlers.seekbackward({seekOffset:10});assert.strictEqual(A.currentTime,5);
 assert(typeof ms.handlers.stop==='function');assert.strictEqual(ms.pos&&ms.pos.duration,120);
 // ekran kapalı, Gemini anahtarı yok: sıradaki YouTube videosu atlanır, kilitte çalabilen mp4'e geçilir
 W.document.hidden=true;W.__key='';A.fire('ended');await sleep(50);assert.strictEqual(W.plCfg().i,2,JSON.stringify(W.__plDebug())+toasts.join('|'));assert.strictEqual(A.src,'https://cdn.example.org/m2.mp4');
 // sonra yalnız YouTube kaldıysa beklenir; ekran açılınca o ders başlar
 W.plCfg().rep='off';A.fire('ended');await sleep(50);assert.strictEqual(W.plCfg().i,3);assert(!W.__plDebug().T,'audio stopped while waiting for screen');
 const n0=toasts.length;W.document.hidden=false;(W.__dl.visibilitychange||[]).forEach(f=>f());await sleep(50);assert(toasts.slice(n0).some(m=>/YouTube oynatıcısı/.test(m)),toasts.join('|'));
 console.log('OK',toasts);
})().catch(e=>{console.error('FAIL',e);process.exit(1)});
