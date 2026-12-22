// v757: the Gemini picture pack follows the STUDY order (Anki mode), not pure importance:
// reviews due today first, then new cards in the exact new-card queue order (max 3 phrases per 20, spread), then the rest by importance. EN + DE + RU.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route(/translate|wiktionary|youtube|googleapis|ytimg|wikipedia|mymemory/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const out={};
 for(const [l,W,P] of [['en',['the','house','water','time','people','because','music','apple','dog','zebra'],['give up','look after']],['de',['und','haus','wasser','zeit','leute','weil','musik','apfel','hund','zug'],['auf jeden fall','zum beispiel']],['ru',['и','дом','вода','время','люди','потому','музыка','яблоко','собака','зебра'],['на самом деле','как дела']]]){
  D.words={};conf().new.perDay=20;conf().senseCards=true;
  const mk=(w,x={})=>D.words[l+':'+w]={w,l,s:1,lv:1,tr:'anlam '+w,en:'m',ex:'Örnek '+w+'.',extr:'ç',hint:'h',pos:'Noun',cfx:1,tags:'Siklik::3_Cok_sik',imgs:[''],...x};
  W.forEach(w=>mk(w));P.forEach(w=>mk(w,{pos:'Phrase'}));
  // an already studied card that is due today and has no picture: must come first
  mk('zzdue',{sc:{t:2,due:Date.now()-1000,ivl:3,fac:2500,reps:3,lapses:0,step:0}});
  // a studied card due in 30 days: after the first days' new cards
  mk('zzlate',{sc:{t:2,due:Date.now()+30*864e5,ivl:40,fac:2500,reps:5,lapses:0,step:0}});
  // suspended card: not in the study queue → last
  mk('aasusp',{susp:true});
  // two-sense word: sense cards
  mk('zwei',{tr:'bir / iki',en:'a / b',aiSenses:[{ex:'Örnek bir.',tr:'ç'},{ex:'Örnek iki.',tr:'ç'}],imgs:[]});
  window.NPV=(window.NPV||0)+1;DV++;await fqLoad(l);senseSyncLazy();
  const cs=cards('@L:'+l),nq=newOrdered(cs).map(x=>x[1].sn?x[1].of+'@'+(x[1].sn-1):x[0]+'@0');
  const list=lxSlotList(l,'act').list.map(x=>x[0]),all=lxSlotList(l).list.map(x=>x[0]);
  out[l]={list,nq,all,first:list[0],late:list.indexOf(l+':zzlate@0'),n:list.length}
 }
 return out});
for(const l of ['en','de','ru']){const x=r[l];console.log(l,x.list.join(' '));
 assert.strictEqual(x.first,l+':zzdue@0',l+': card due today is first');
 const news=x.list.filter(k=>x.nq.includes(k));assert.deepStrictEqual(news,x.nq,l+': new cards in exactly the new-card queue order');
 assert(x.nq.length>=14,l+': new queue has the words, phrases and both sense cards '+x.nq.length);
 assert(x.nq.includes(l+':zwei@0')&&x.nq.includes(l+':zwei@1'),l+': sense cards map to their own boxes');
 assert.strictEqual(x.late,x.n-1,l+': a card due in 30 days comes after the first day’s cards');
 assert.strictEqual(x.all[x.all.length-1],l+':aasusp@0',l+': a card outside the study queue comes last')}
assert(!errs.length,errs.join());console.log('OK gemini-export-study-order');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
