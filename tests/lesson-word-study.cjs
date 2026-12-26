const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync('library.js','utf8'),html=fs.readFileSync('index.html','utf8');
const words={'de:kommt':{w:'kommt',s:1,of:'de:kommen'},'de:kommen':{w:'kommen',s:1,lv:2,tr:'gelmek'},'de:hier':{w:'hier',s:1,lv:3,tr:'burada'},'de:blank':{w:'blank',s:1},'de:known':{w:'known',s:2,tr:'bilinen'},'de:ignored':{w:'ignored',s:3,tr:'yok say'},'de:outside':{w:'outside',s:1,tr:'dışarı'}};
const lesson={id:'test',l:'de',t:'unrelated',cues:[{t:'kommt kommen hier blank known ignored'},{t:'kommt hier'}],vt:0};let saved=0,draws=0,opened=null;
const c={lxPhOf:()=>null,lxAcr:()=>null,M:{learn:'Öğren',fc:'Kart',cloze:'Boşluk',match:'Eşleştir',test:'Test',write:'Yaz',dict:'Dikte',fast:'Hızlı',weak:'Zayıf',read:'Okuma',sent:'Cümle'},D:{words,texts:[lesson]},cur:0,tab:'vlesson',mode:'read',q:{},onlyKeys:new Set(['de:outside']),mean:w=>w.tr||w.en||'',lvW:w=>words[w.of]||w,lxEffS:w=>!w?0:w.s==3?3:((words[w.of]||w).s||0),document:{getElementById:()=>null,querySelector:()=>null},yp:{getCurrentTime:()=>43.25,getPlayerState:()=>1},save(){saved++},vlStop(){},rdStop(){},draw(){draws++},scrollTo(){},toast(){},openL(i,read){opened={i,read}},setMode(){},go(){}};c.window=c;
vm.createContext(c);
// v851: liste kelimenin o cümledeki anlamını gösterir; gerçek yardımcılar kaynaktan yüklenir
const lingq=fs.readFileSync('lingq.js','utf8'),study=fs.readFileSync('study.js','utf8');
const real=(s,n)=>{const L=s.split('\n'),i=L.findIndex(l=>new RegExp('^(?:function '+n+'\\(|(?:const|let) '+n+'\\b)').test(l));assert(i>=0,n+' kaynakta yok');for(let j=i+1;j<=i+40;j++){const t=L.slice(i,j).join('\n');try{new vm.Script(t);return t}catch(e){}}throw new Error(n+' okunamadı')};
for(const [s,n] of [[src,'lxMeanRec'],[src,'lessonTranslation'],[src,'lessonSentCtx'],[lingq,'ctxSi'],[lingq,'ctxLv'],[lingq,'ctxKnown'],[study,'cleanM']])vm.runInContext(real(s,n),c);
vm.runInContext(src.slice(src.indexOf('let lessonWordStudy='),src.indexOf('function lqWords()')),c);
const rows=c.lessonWordRows(lesson);assert.deepEqual(Array.from(rows,r=>r.key),['de:kommen','de:hier','de:blank']);
c.startLessonWordStudy('fc',rows.filter(r=>c.mean(r.w)).map(r=>r.key));assert.equal(c.tab,'study');assert.equal(c.onlyKeys,null);assert.equal(lesson.vt,43.25);
vm.runInContext(html.slice(html.indexOf('function setMode('),html.indexOf('function pool0(')),c);
for(const mode of ['learn','fc','cloze','match','test','write','dict','fast','weak']){c.setMode(mode);assert.deepEqual(Array.from(c.lessonWordPool(lesson),w=>w.w),['kommen','hier']);}
assert.equal(c.lessonWordPool({id:'other'}),null,'scope must not leak to another lesson');
words['de:hier'].s=2;assert.equal(c.lessonWordPool(lesson).length,2,'current study snapshot survives level updates');
c.returnFromWordStudy();assert.deepEqual(opened,{i:0,read:false});assert.equal(c.vlCarry.time,43.25);assert.equal(c.vlCarry.playing,true);assert.equal(c.lessonWordPool(lesson),null);
for(const f of fs.readdirSync('.').filter(f=>f.endsWith('.js')))new Function(fs.readFileSync(f,'utf8'));
for(const m of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))new Function(m[1]);
console.log('PASS: linked forms deduplicate; outside/known/ignored excluded; all nine modes share scope (new study screen); no cross-lesson leakage; levels preserved; video return time; all scripts parse');
