const fs=require('fs'),vm=require('vm'),assert=require('assert');const R=require('path').join(__dirname,'..')+'/';
class FA{constructor(){this.L={};this.paused=true;this.ended=false;this.readyState=0;this.currentTime=0;this.duration=NaN;this.playbackRate=1}addEventListener(t,f){(this.L[t]=this.L[t]||[]).push(f)}fire(t){(this.L[t]||[]).forEach(f=>f())}
 play(){this.paused=false;this.readyState=4;this.fire('playing');return Promise.resolve()}pause(){this.paused=true;this.fire('pause')}load(){}removeAttribute(){}}
const box={innerHTML:''};const cls=new Set();let drew=0;
const ctx={console,setTimeout,Audio:FA,window:{},location:{search:''},document:{createElement:()=>({style:{}}),head:{appendChild(){}},body:{classList:{add:c=>cls.add(c),remove:c=>cls.delete(c)}},getElementById:id=>id==='vlp'?box:null},navigator:{},addEventListener(){},D:{texts:[],courses:[{id:'c1',n:'Kurs'}],vspd:1.25},DV:1,tab:'vlesson',save(){},draw(){drew++},toast(){},thumbOf:()=>'https://img/x.jpg'};
ctx.courseOf=id=>ctx.D.courses.find(c=>c.id===id);vm.createContext(ctx);vm.runInContext('var window=this;'+fs.readFileSync(R+'lingqlib.js','utf8'),ctx);
const x={id:'t1',c:'c1',n:'Ders 1',au:'https://a/1.mp3',dur:10,cueEst:10,cues:[{a:0,b:5,t:'Hello there.'},{a:5,b:10,t:'Bye.'}]};const st=[];let readyN=0;
const P=ctx.lqAudioPlayer('vlp',x,{start:4,events:{onReady:()=>readyN++,onStateChange:e=>st.push(e.data)}});
assert(/Ders 1/.test(box.innerHTML)&&/img\/x.jpg/.test(box.innerHTML));assert(cls.has('vl-audio'));
const a=P.audio;assert.strictEqual(a.src,'https://a/1.mp3');assert.strictEqual(a.playbackRate,1.25);
a.duration=60;a.readyState=1;a.fire('loadedmetadata');assert.strictEqual(x.dur,60);assert.strictEqual(x.cueEst,60);assert.strictEqual(x.cues[1].b,60);assert.strictEqual(drew,1);
// redraw creates a new player; metadata again -> ready, seek to start
const P2=ctx.lqAudioPlayer('vlp',x,{start:4,events:{onReady:()=>readyN++,onStateChange:e=>st.push(e.data)}});const b=P2.audio;b.duration=60;b.readyState=1;b.fire('loadedmetadata');
assert.strictEqual(readyN,1);assert.strictEqual(b.currentTime,4);assert.strictEqual(drew,1);
assert.strictEqual(P2.getPlayerState(),-1);P2.playVideo();assert.strictEqual(P2.getPlayerState(),1);P2.pauseVideo();assert.strictEqual(P2.getPlayerState(),2);
P2.seekTo(30);assert.strictEqual(P2.getCurrentTime(),30);b.ended=true;b.fire('ended');assert.strictEqual(st[st.length-1],0);assert.strictEqual(String(st),'1,2,0');
P2.destroy();assert(!cls.has('vl-audio'));console.log('OK audio adapter');
