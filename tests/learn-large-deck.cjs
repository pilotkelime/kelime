const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const words={};for(let i=0;i<14273;i++)words['en:word'+i]={w:'word'+i,s:1,tr:'meaning'+i};
const p={innerHTML:'',querySelectorAll(){return[]}};
const ctx={D:{words},p,all:Object.values(words),q:null,tab:'study',studyDeck:'@L:en',cur:0,
 keyOf(){throw Error('The old linear word lookup froze Learn mode')},so:()=>({learnCount:7,learnType:'both'}),mix:x=>x,sideFor:()=> 'def',defOf:w=>w.tr,
 starBtn:()=>'',dictBtn:()=>'',promptHtml:w=>w.w,answerText:w=>w.tr,esc:x=>String(x),fill(){},save(){}};
vm.createContext(ctx);vm.runInContext(fs.readFileSync('quiz.js','utf8'),ctx);
const t=Date.now();vm.runInContext('learnPlay(p,all)',ctx);const elapsed=Date.now()-t;
assert.match(p.innerHTML,/class="opts"/);assert.equal(vm.runInContext('q.round.length',ctx),7);
assert.equal(vm.runInContext('q.queue.length',ctx),7);assert.ok(elapsed<2000,`Learn setup took ${elapsed} ms`);
console.log(`PASS: 14,273 cards enter Learn mode in ${elapsed} ms without repeated key scans`);
const anki=fs.readFileSync('anki.js','utf8');const size=anki.slice(anki.indexOf('function sizeFc()'),anki.indexOf('addEventListener("resize",sizeFc)'));
const frame={style:{height:''},getBoundingClientRect:()=>({top:300})};
const view={document:{querySelector:s=>s==='.fcf'?frame:null,body:{classList:{contains:x=>x==='study-focus'}}},innerHeight:844,tab:'study',mode:'fc'};
vm.createContext(view);vm.runInContext(size,view);vm.runInContext('sizeFc()',view);
assert.equal(frame.style.height,'');view.tab='lesson';vm.runInContext('sizeFc()',view);
assert.ok(parseInt(frame.style.height)>=560);assert.match(anki,/study-large/);
console.log('PASS: focused study iframe uses available space; lessons and Anki review retain separate sizing');
