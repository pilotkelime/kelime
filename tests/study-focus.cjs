const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const words={};for(let i=0;i<20;i++)words['en:word'+i]={w:'word'+i,s:1,tr:'anlam'+i};
const D={words,so:{ans:'mix',lang:'tr',img:true,pic:false,star:false,learnType:'wr',learnCount:12}};
const p={innerHTML:'',querySelectorAll(){return[]}},inp={value:'',focus(){}};
const ctx={D,p,all:Object.values(words),q:null,tab:'study',mode:'learn',studyDeck:'@L:en',cur:0,
 keyOf:w=>Object.keys(words).find(k=>words[k]===w),so:()=>D.so,mix:a=>a,sideFor:()=> 'term',studyHW:w=>w.w,studyTerm:w=>w.w,defOf:w=>w.tr,lxIcon:()=>'<svg></svg>',
 starBtn:()=>'',dictBtn:()=>'',promptHtml:w=>w.w,answerText:w=>w.w,esc:x=>String(x),fill(){},save(){},$:(s)=>s==='#la'?inp:{}};
vm.createContext(ctx);vm.runInContext(require('fs').readFileSync(__dirname+'/../langs.js','utf8'),ctx);/* v915: tek dil kaydı */
vm.runInContext(fs.readFileSync('quiz.js','utf8'),ctx);
vm.runInContext('learnPlay(p,all)',ctx);
assert.equal(vm.runInContext('q.round.length',ctx),12);assert.match(p.innerHTML,/id="la"/);
vm.runInContext('q.asked=q.limit;learnPlay(p,all)',ctx);
assert.match(p.innerHTML,/Tur bitti/,'the selected question limit ends the round even after wrong cards are requeued');
D.so.learnType='mc';ctx.q=null;vm.runInContext('learnPlay(p,all)',ctx);
assert.equal(vm.runInContext('q.round.length',ctx),12);assert.match(p.innerHTML,/class="opts"/);
D.so.learnType='both';D.so.learnCount=5;ctx.q=null;vm.runInContext('learnPlay(p,all)',ctx);
assert.equal(vm.runInContext('q.round.length',ctx),5);assert.match(p.innerHTML,/class="opts"/);
vm.runInContext('D.ls[lsId()].lv[q.cur]=1;q=null;learnPlay(p,all)',ctx);
assert.match(p.innerHTML,/id="la"/,'mixed mode switches to writing after a selected answer');
vm.runInContext(fs.readFileSync('study.js','utf8'),ctx);
const bar=vm.runInContext('soBar(all,true)',ctx);
assert.match(bar,/Öğren soru türleri/);assert.match(bar,/Turda soru sayısı/);
const html=fs.readFileSync('index.html','utf8'),css=fs.readFileSync('lexora-theme.css','utf8');
assert.match(html,/class="study-head"/);assert.match(html,/class="study-card-actions fc3/);
assert.match(css,/body\.study-card-mode #p \.study-card-actions/);assert.match(css,/body\.study-focus #brandbar\{display:none\}/);
console.log('PASS: selected Learn modes and question counts; focused card controls are pinned inside study view');
