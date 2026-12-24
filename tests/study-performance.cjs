// Real quiz/test/study routines; synthetic cards and DOM stubs only.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),{performance}=require('node:perf_hooks');
const root=__dirname+'/..',words={};
for(let i=0;i<14273;i++)words['en:word'+i]={w:'word'+i,s:1,tr:'meaning'+i+' / alternate',en:'english'+i};
const all=Object.values(words),p={innerHTML:'',querySelectorAll(){return[]}},ctx={D:{words},all,p,q:null,tab:'study',mode:'learn',studyDeck:'@L:en',cur:0,defCalls:0,meanCalls:0,
 mix:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},lxIcon:()=>'',pics:()=>'',conf:()=>({}),esc:x=>String(x),fill(){},save(){},keyOf(){throw Error('unnecessary linear word lookup')}};
vm.createContext(ctx);
for(const path of ['study.js','quiz.js','test.js'])vm.runInContext(fs.readFileSync(root+'/'+path,'utf8'),ctx);
vm.runInContext("const origDef=defOf,origMean=firstMean;defOf=w=>{defCalls++;return origDef(w)};firstMean=w=>{meanCalls++;return origMean(w)};so().learnCount=7;so().learnType='mc';so().ans='def'",ctx);
const calc=s=>vm.runInContext(s,ctx);
const start=performance.now();let qs=calc("makeTest(all,100,['mc'])"),elapsed=Math.round(performance.now()-start);
assert.equal(qs.length,100);assert.equal(new Set(qs.map(x=>x.w)).size,100);for(const x of qs){assert.equal(x.opts.length,4);assert.equal(new Set(x.opts).size,4);assert(x.opts.includes(x.w));assert(x.opts.filter(o=>o!==x.w).every(o=>o.tr!==x.w.tr))}
assert(ctx.meanCalls<=all.length+100,'first meanings calculated once per deck, not per question');assert.deepEqual(Object.values(words),all);
console.log('PASS: 100 MC questions from 14,273 cards in '+elapsed+' ms; '+ctx.meanCalls+' mean computations, valid distinct options.');
ctx.same=Array.from({length:1000},(_,i)=>({w:'same'+i,tr:'same'}));ctx.meanCalls=0;qs=calc("makeTest(same,100,['mc'])");assert(qs.every(x=>x.opts.length===1&&x.opts[0]===x.w));assert(ctx.meanCalls<=1100);qs=calc("makeTest(same,100,['tf'])");assert(qs.every(x=>x.truth&&x.shown===x.w));console.log('PASS: identical meanings terminate without invalid distractors or repeated full scans.');
qs=calc("so().ans='term';makeTest(all,20,['mc'])");for(const x of qs){assert.equal(x.opts.length,4);assert.equal(new Set(x.opts).size,4);assert(x.opts.includes(x.w))}
qs=calc("so().ans='mix';makeTest(all,12,['tf','mc','wr','mt'])");assert(qs.some(x=>x.t==='mt'));assert(qs.some(x=>x.t==='mc'));assert(qs.some(x=>x.t==='tf'));assert(qs.some(x=>x.t==='wr'));for(const x of qs.filter(x=>x.t==='tf'))assert.equal(x.truth,x.shown===x.w);assert.equal(qs.reduce((n,x)=>n+(x.t==='mt'?x.items.length:1),0),12);
console.log('PASS: existing mixed question types, answer direction and counts preserved.');
ctx.defCalls=0;calc("so().ans='def';lsState().lv['en:word4']=1;lsState().lv['en:word5']=2;learnPlay(p,all)");assert(calc("q.round.includes('en:word4')"));assert(!calc("q.round.includes('en:word5')"));assert.equal(calc("q.round.length"),7);assert(ctx.defCalls<20,'Learn distractor selection should not scan all definitions');assert.equal(calc('q.opts.length'),4);
console.log('PASS: Learn still prioritizes familiar cards and skips learned cards; definition calls bounded.');
const snapshot=all.slice();let sample=calc("studySample(all,50)");assert.equal(sample.length,50);assert.equal(new Set(sample).size,50);assert.deepEqual(all,snapshot);assert.equal(calc("studySample(all,5,()=>false).length"),0);assert.equal(calc("studySample(all,0).length"),0);assert.equal(calc("studySample([1,2],10).length"),2);
console.log('PASS: partial sampling is non-mutating, handles impossible filters and limited inputs.');
calc("q={test:true,phase:'run',qs:makeTest(all,10,['mc']),ans:{}};for(const x of q.qs){q.ans[x.id]=x.opts.indexOf(x.w)};q.ans[q.qs[0].id]=q.qs[0].opts.findIndex(o=>o!==q.qs[0].w)");const wrongKey=calc("studyResultKeys(D.words).get(q.qs[0].w)");calc("grade2();q.phase='done';testPlay(p,all)");assert.equal(calc('q.res.ok'),9);assert.equal(calc('q.res.total'),10);assert.equal(calc('q.res.wrong[0]'),wrongKey);assert.match(p.innerHTML,/Yanlışların|Doğruların/);assert.equal(calc('D.testLog.length'),1);
console.log('PASS: grading and result review preserve correct/wrong keys without per-row whole-deck lookup.');
ctx.noScan={filter(){throw Error('unexpected star scan')}};calc("mode='fc';q=null;soBar(noScan)");assert.match(calc("soBar(noScan)"),/study-settings-trigger/);calc("mode='test';q={test:true,phase:'run'};soBar(noScan)");ctx.dummy=[{tags:'marked'},{}];assert.match(calc("mode='learn';q=null;soBar(dummy,true)"),/Yıldızlılar \(1\)/);
console.log('PASS: collapsed settings skip star scan; expanded filter still counts stars.');
