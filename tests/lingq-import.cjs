const fs=require('fs'),vm=require('vm'),assert=require('assert');const R=require('path').join(__dirname,'..')+'/';
const lib=fs.readFileSync(R+'library.js','utf8'),imp=fs.readFileSync(R+'importer.js','utf8');
const grab=(src,name)=>{const i=src.indexOf('function '+name+'(');let d=0,j=src.indexOf('{',i);for(;j<src.length;j++){if(src[j]=='{')d++;else if(src[j]=='}'){d--;if(!d)break}}return src.slice(i,j+1)};
const el=()=>({style:{},appendChild(){},querySelector(){return el()},set innerHTML(v){},textContent:''});
const ctx={console,URL,URLSearchParams,setTimeout,clearTimeout,Blob:class{},window:{},location:{search:'',origin:'https://pilotkelime.github.io',pathname:'/kelime/',hostname:'pilotkelime.github.io'},
 document:{createElement:el,head:{appendChild(){}},body:{classList:{add(){},remove(){}},appendChild(){}},getElementById:()=>null},
 navigator:{},addEventListener(){},D:{texts:[],courses:[]},DV:1,snCache:{},n:0};
ctx.uid=p=>p+(++ctx.n);ctx.save=()=>{ctx.DV++};ctx.queueLessonCovers=()=>{};ctx.toast=()=>{};ctx.draw=()=>{};
vm.createContext(ctx);vm.runInContext(grab(lib,'sentsOf')+'\n'+grab(imp,'packTrs'),ctx);
vm.runInContext(fs.readFileSync(R+'langs.js','utf8'),ctx);/* v915: tek dil kaydı */vm.runInContext('var window=this;'+fs.readFileSync(R+'lingqlib.js','utf8'),ctx);
const W=ctx;const eq=(a,b,m)=>assert.strictEqual(JSON.stringify(a),JSON.stringify(b),m);
// levels
eq(['Beginner 1','beginner 2','Intermediate 1','Advanced 2',3,'B2','C1','x',null,7].map(W.lqLevel),[1,2,3,6,3,4,5,0,0,0]);
// pack with timestamps
const P={kind:'kelime-dersleri',courses:[{l:'en',n:'Who Is She?',lqid:11,lvl:'Beginner 1',src:'lingq-lib',cover:'https://x/c.jpg',lessons:[
 {n:'Lesson 1',lqid:101,pos:2,au:'https://s3.amazonaws.com/media.lingq.com/a.mp3',dur:30,sents:[['Hello there.','Merhaba.'],['How are you?','Nasılsın?'],['Fine.','']],ts:[[0,2.5],[2.5,6],[6,8]]},
 {n:'Lesson 0',lqid:100,pos:1,au:'http://insecure/a.mp3',dur:20,sents:[['One two three.','Bir iki üç.'],['Four five.','']],ts:[null,null]},
 {n:'Text only',lqid:102,pos:3,sents:[['Just text here.','']]}]}]};
let r=W.importPackData(P);eq([r.nL,r.nU,r.nA],[3,0,1]);
const c=W.D.courses[0],[l1,l0,l2]=W.D.texts;
assert.strictEqual(c.lvl,1);assert.strictEqual(c.lqid,11);assert.strictEqual(W.courseLevel(c),1);
assert.strictEqual(l1.au,'https://s3.amazonaws.com/media.lingq.com/a.mp3');assert.strictEqual(l1.cues.length,3);eq([l1.cues[1].a,l1.cues[1].b,l1.cues[1].tr],[2.5,6,'Nasılsın?']);assert(!l1.cueEst);
assert.strictEqual(l0.au,undefined,'http audio rejected');assert.strictEqual(l0.cues,null);
assert.strictEqual(l1.so,2);assert.strictEqual(JSON.stringify(l1.trs),JSON.stringify({0:'Merhaba.',1:'Nasılsın?'}));
assert.strictEqual(l2.cues,null);
// re-import: no duplicates, enrich existing old lesson that had no audio
W.D.texts.push({id:'old',l:'en',c:c.id,n:'Lesson 5',t:'A b c. D e f.',done:true,po:7,src:'lingq'});
r=W.importPackData({kind:'kelime-dersleri',courses:[{l:'en',n:'Who Is She?',lqid:11,lessons:[{n:'Lesson 5',lqid:105,au:'https://cdn/x.mp3',sents:[['A b c.',''],['D e f.','']],ts:[]},{n:'Lesson 1',lqid:101,au:'https://s3.amazonaws.com/media.lingq.com/a.mp3'}]}]});
eq([r.nL,r.nU],[0,1],JSON.stringify(r));const old=W.D.texts.find(t=>t.id==='old');
assert.strictEqual(old.au,'https://cdn/x.mp3');assert.strictEqual(old.done,true);assert.strictEqual(old.po,7);assert.strictEqual(old.cues.length,2);assert.strictEqual(old.cueEst,1);
assert(W.lqEstimate(old,40));eq([old.cues[0].a,old.cues[1].b],[0,40]);
// ms timestamps get scaled
const ms=W.lqApply({},{au:'https://a/b.mp3',dur:10,sents:[['Aa.',''],['Bb.','']],ts:[[0,4000],[4000,9000]]});
const o2={};W.lqApply(o2,{au:'https://a/b.mp3',dur:10,sents:[['Aa.',''],['Bb.','']],ts:[[0,4000],[4000,9000]]});eq([o2.cues[1].a,o2.cues[1].b],[4,9]);
// object timestamps
const o3={};W.lqApply(o3,{au:'https://a/b.mp3',sents:[['Aa.',''],['Bb.','']],ts:[{start:1,end:2},{start:2,end:3}]});eq(o3.cues.map(q=>q.a),[1,2]);
// levels view html & screen render without throwing
W.ccardHtml=c=>'<card '+c.n+'>';W.LNAME={en:'İngilizce',de:'Almanca'};W.courseOf=id=>W.D.courses.find(c=>c.id===id);
const h=W.lqLevelsView('en',W.D.courses);assert(/Başlangıç 1/.test(h)&&/card Who Is She/.test(h));
const v={};W.lqScreen(v);assert(/LingQ'dan ders getir/.test(v.innerHTML)&&/javascript:/.test(v.innerHTML));
console.log('OK unit');

// Reimport fills a missing video source and keeps the existing audio, cue times and progress.
vm.runInContext(grab(lib,'lxYoutubeId')+";var ytId=t=>lxYoutubeId(t.yt)",ctx);
const existing={yt:'',au:'https://audio.test/a.mp3',vt:42,cues:[{a:7,b:9,t:'Keep this example.'}]};
const previous=JSON.stringify(existing.cues);W.lqApply(existing,{videoUrl:'https://youtu.be/rRepnhXq33s'});
eq(existing.yt,'https://www.youtube.com/watch?v=rRepnhXq33s');eq(JSON.stringify(existing.cues),previous);eq(existing.vt,42);
W.lqApply(existing,{yt:'https://youtu.be/aaaaaaaaaaa'});eq(existing.yt,'https://www.youtube.com/watch?v=rRepnhXq33s');eq(existing.au,'https://audio.test/a.mp3');
console.log('OK existing lesson video recovery');
