const fs=require('fs'),vm=require('vm'),assert=require('assert');const R=require('path').join(__dirname,'..')+'/';
const src=fs.readFileSync(R+'lingqlib.js','utf8');
// get LQ_COLLECT source by loading lingqlib in a stub ctx
const el=()=>{const o={style:{},children:[],appendChild(c){o.children.push(c)},querySelector(){return o.__q||(o.__q=el())},remove(){},set innerHTML(v){},textContent:''};return o};
const c1={console,URL,URLSearchParams,setTimeout,window:{},location:{search:'',origin:'https://pilotkelime.github.io',pathname:'/kelime/'},document:{createElement:el,head:{appendChild(){}},body:{classList:{add(){},remove(){}}},getElementById:()=>null},navigator:{},addEventListener(){},D:{texts:[],courses:[]},DV:1};
vm.createContext(c1);vm.runInContext('var window=this;'+src,c1);
const code='('+c1.LQ_COLLECT.toString()+')('+JSON.stringify({langs:['en'],mine:true,lib:true,per:2,maxL:50,lvFrom:1,lvTo:2,gap:1,target:'https://pilotkelime.github.io/kelime/'})+')';
const api={
 '/api/v3/en/collections/my/?page_size=100':{results:[{id:5,title:'My Course',level:'Intermediate 1',imageUrl:'https://img/c5.jpg'}],next:null},
 '/api/v3/en/search/?type=collection&level=1&sortBy=mostLiked&page_size=2':{results:[{id:7,title:'Who Is She?',level:'Beginner 1'},{id:5,title:'dup'}]},
 '/api/v3/en/search/?type=collection&level=2&sortBy=mostLiked&page_size=2':{results:[]},
 '/api/v3/en/collections/5/lessons/?page_size=100':{results:[{id:52,title:'B',pos:2},{id:51,title:'A',pos:1,percentCompleted:100}],next:'http://www.lingq.com/api/v3/en/collections/5/lessons/?page=2'},
 'https://www.lingq.com/api/v3/en/collections/5/lessons/?page=2':{results:[{id:53,title:'C',pos:3}],next:null},
 '/api/v3/en/collections/7/lessons/?page_size=100':[{id:71,title:'Who 1',pos:1}],
 '/api/v3/en/lessons/51/':{title:'A',audioUrl:'https://s3.amazonaws.com/media.lingq.com/a51.mp3',duration:33,level:'Intermediate 1',tags:['news']},
 '/api/v3/en/lessons/51/sentences/':[{index:0,text:'Hello world.',timestamp:[0,3],translations:[{language:'tr',text:'Merhaba dünya.'}]},{index:1,text:' ',timestamp:null},{index:2,text:'Bye now.',timestamp:[3,6]}],
 '/api/v3/en/lessons/52/':{title:'B',videoUrl:'https://www.youtube.com/watch?v=abcdefghijk',audioUrl:'//s3.amazonaws.com/x.mp3'},
 '/api/v3/en/lessons/52/sentences/':{results:[{text:'Video line.',timestamp:[1,2]}]},
 '/api/v3/en/lessons/53/':{title:'C'},'/api/v3/en/lessons/53/sentences/':[],
 '/api/v3/en/lessons/71/':{title:'Who 1',audioUrl:'https://s3.amazonaws.com/who1.mp3',duration:60},
 '/api/v3/en/lessons/71/sentences/':[{text:'Who is she?',timestamp:[0,2]}],
};let n429=0;const calls=[];
const fetch=async(u)=>{calls.push(u);if(u.includes('/lessons/71/')&&!u.includes('sent')&&n429++<1)return{status:429,ok:false,headers:{get:()=>'0'},json:async()=>({})};const j=api[u];if(!j)return{status:404,ok:false,headers:{get:()=>null},json:async()=>({})};return{status:200,ok:true,headers:{get:()=>null},json:async()=>JSON.parse(JSON.stringify(j))}};
const L=[];const opened=[];
const c2={console,URL,setTimeout:(f,ms)=>setTimeout(f,Math.min(ms,5)),fetch,alert:m=>{throw new Error('alert '+m)},location:{hostname:'www.lingq.com'},document:{createElement:el,body:{appendChild(){}}},Blob:class{},
 addEventListener:(t,f)=>L.push(f),removeEventListener(){},window:null};
c2.window=c2;c2.open=(u,n)=>{const w={u,msgs:[],postMessage(d,o){w.msgs.push([d,o])}};opened.push(w);return w};
vm.createContext(c2);vm.runInContext(code,c2);
(async()=>{for(let i=0;i<200&&!c2.__lexoraPack;i++)await new Promise(r=>setTimeout(r,20));
 const P=c2.__lexoraPack;assert(P,'no pack');
 assert.strictEqual(P.courses.length,2,JSON.stringify(P.courses.map(c=>c.n)));
 const my=P.courses.find(c=>c.lqid===5),who=P.courses.find(c=>c.lqid===7);
 assert.strictEqual(my.src,'lingq');assert.strictEqual(who.src,'lingq-lib');assert.strictEqual(who.lvl,'Beginner 1');
 assert.strictEqual(JSON.stringify(my.lessons.map(l=>l.n)),JSON.stringify(['A','B'])); // C has no content -> skipped
 const A=my.lessons[0];assert.strictEqual(A.au,'https://s3.amazonaws.com/media.lingq.com/a51.mp3');assert.strictEqual(A.sents.length,2);assert.strictEqual(A.sents[0][1],'Merhaba dünya.');assert.strictEqual(JSON.stringify(A.ts),"[[0,3],[3,6]]");assert.strictEqual(A.done,true);
 assert.strictEqual(my.lessons[1].au,'https://s3.amazonaws.com/x.mp3');assert.strictEqual(my.lessons[1].yt,'https://www.youtube.com/watch?v=abcdefghijk');
 assert.strictEqual(who.lessons[0].au,'https://s3.amazonaws.com/who1.mp3');
 // send flow
 c2.__lexoraSend();assert.strictEqual(opened[0].u,'https://pilotkelime.github.io/kelime/?lq=1');
 L.forEach(f=>f({origin:'https://evil.example',data:{kind:'lexora-ready'}}));assert.strictEqual(opened[0].msgs.length,0);
 L.forEach(f=>f({origin:'https://pilotkelime.github.io',data:{kind:'lexora-ready'}}));assert.strictEqual(opened[0].msgs.length,1);assert.strictEqual(opened[0].msgs[0][1],'https://pilotkelime.github.io');assert.strictEqual(opened[0].msgs[0][0].pack,P);
 // import into lexora stub
 c1.uid=p=>p+Math.random().toString(36).slice(2,8);c1.save=()=>{};c1.queueLessonCovers=()=>{};c1.packTrs=()=>({});
 const r=c1.importPackData(JSON.parse(JSON.stringify(P)));assert.strictEqual(r.nL,3);assert.strictEqual(r.nA,3);
 const a=c1.D.texts.find(t=>t.n==='A');assert.strictEqual(a.cues.length,2);assert.strictEqual(a.lvl,3);
 const lv=c1.D.courses.map(c=>[c.n,c.lvl]);console.log('levels',JSON.stringify(lv));
 console.log('OK collector',calls.length,'calls');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
