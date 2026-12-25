const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const anki=fs.readFileSync('anki.js','utf8'),study=fs.readFileSync('study.js','utf8'),html=fs.readFileSync('index.html','utf8'),css=fs.readFileSync('lexora-theme.css','utf8');
const c={autoSound:false,ttsFront:true,ttsBack:true};let draws=0,saves=0;
const D={so:{ans:'mix',lang:'tr',img:true,pic:false,star:false},words:{},soOpen:true};
const ctx={D,tab:'study',mode:'fc',q:{list:[1],i:0},conf:()=>c,save:()=>saves++,draw:()=>draws++,lxIcon:()=>'<svg></svg>',learnType:()=> 'both',learnCount:()=>7};
vm.createContext(ctx);vm.runInContext(require('fs').readFileSync(__dirname+'/../langs.js','utf8'),ctx);/* v915: tek dil kaydı */
vm.runInContext(study,ctx);
assert.match(vm.runInContext('soBar([],true)',ctx),/Kart sesini otomatik oynat/);
assert.match(vm.runInContext('soBar([])',ctx),/study-settings-trigger/);
vm.runInContext('toggleStudyAutoSound(true)',ctx);assert.equal(c.autoSound,true);
vm.runInContext('toggleStudyAutoSound(false)',ctx);assert.equal(c.autoSound,false);
assert.equal(draws,2);assert.equal(saves,2);assert.deepEqual(ctx.q,{list:[1],i:0});
const model={css:'',tmpls:[{qfmt:'<div class="sent">Example</div><div class="word">word</div>',afmt:'{{FrontSide}}<hr id="answer"><div class="tr">anlam</div>'}]};
Object.assign(ctx,{pairField:()=>null,normFront:(q,a)=>[q,a],fieldsOf:()=>[model,{}],tmpl:(s,f,front)=>s.replace('{{FrontSide}}',front||''),getComputedStyle:()=>({getPropertyValue:()=>'',colorScheme:'light'}),document:{documentElement:{},body:{}},cardLang:()=> 'en',imgData:async()=>''});
vm.runInContext(anki.slice(anki.indexOf('function lxAutoSeq('),anki.indexOf('\n',anki.indexOf('function lxAutoSeq('))),ctx);
vm.runInContext(anki.slice(anki.indexOf('function lxSpeakClean('),anki.indexOf('\n',anki.indexOf('function lxSpeakClean('))),ctx);/* v911 */
vm.runInContext(anki.slice(anki.indexOf('async function cardHtml('),anki.indexOf('addEventListener("message",e=>')),ctx);
(async()=>{
 c.autoSound=false;let back=await vm.runInContext('cardHtml({},true,true)',ctx),front=await vm.runInContext('cardHtml({},false,true)',ctx);
 // v604: otomatik ses sırası data-seq (ana anahtar kapalıysa hiçbir yüz çalmaz)
 assert.doesNotMatch(back,/<body[^>]*data-seq/);assert.doesNotMatch(front,/<body[^>]*data-seq/);
 c.autoSound=true;back=await vm.runInContext('cardHtml({},true,true)',ctx);front=await vm.runInContext('cardHtml({},false,true)',ctx);
 assert.match(back,/<body[^>]*data-seq="sent"/);assert.match(front,/<body[^>]*data-seq="word"/);
 c.autoFW=false;front=await vm.runInContext('cardHtml({},false,true)',ctx);assert.doesNotMatch(front,/<body[^>]*data-seq/);
 assert.match(html,/class="study-modes" id="studyModes" role="group"/);assert.match(html,/onclick="toggleStudyAutoSound\(\)"/);
 assert.match(anki,/const STUDY_ICON='<svg/);assert.match(anki,/class="rev-landing"/);
 assert.match(css,/#v \.rev-landing \.deckrow \.st svg/);assert.match(css,/#v \.study-modes button\.on/);
 console.log('PASS: audio toggle preserves card, gates both faces, and study navigation/icon markup is present');
})().catch(e=>{console.error(e);process.exitCode=1});
