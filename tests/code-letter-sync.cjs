// v729: one rule for code letters ("A1-060"): the under-word gloss, the tap balloon, the sentence word list (video + text sentence mode)
// and the resolver all agree — the letter is not treated as a word of the sentence; a real word "A" elsewhere still works.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:412,height:860},deviceScaleFactor:2})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route('**/www.youtube.com/**',r=>r.abort());await p.route('**/api.mymemory.translated.net/**',r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));localStorage.setItem('lexora-vl-col','0');D.vmini=true;D.lang='de';D.vlMode='sent';D.readerPrefs={...(D.readerPrefs||{}),gloss:'all'};D.courses=[{id:'c1',l:'de',n:'K'}];
 D.words['de:a']={w:'A',l:'de',s:1,lv:4,tr:'A harfi / la notası / otoyol (kısaltma)',en:'x / y / z',sl:{0:3,1:2,2:4}};D.words['de:weg']={w:'Weg',l:'de',s:1,lv:4,tr:'yol'};
 const S='A1-060 Nicos Weg 50.',TR='A1-060 Nicos Yolu, otoyol 50.',S2='Die A ist gesperrt.',TR2='Otoyol kapalı.';
 D.texts=[{id:'v',l:'de',c:'c1',n:'V',t:S+' '+S2,cues:[{a:0,b:4,t:S,tr:TR},{a:4,b:8,t:S2,tr:TR2}],yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'},{id:'t',l:'de',c:'c1',n:'T',t:S+' '+S2,trs:{0:TR,1:TR2}}];save();const o={};
 o.res=JSON.stringify([lxCtx('de','A',D.words['de:a'],S,TR).src,lxCtx('de','A',D.words['de:a'],S,TR).i,lxCtx('de','A',D.words['de:a'],S2,TR2).i]);
 o.helpers=[ctxMean(D.words['de:a'],TR,{l:'de',word:'A',s:S}),ctxLv(D.words['de:a'],TR,{l:'de',word:'A',s:S}),ctxMean(D.words['de:a'],TR2,{l:'de',word:'A',s:S2})].join('|');
 const list=sel=>[...document.querySelectorAll(sel+' .vswr')].map(e=>e.dataset.t).join(',');
 openL(0);await W(900);vlSentShow(0);await W(300);o.vList=list('#vsent');const sp=[...document.querySelectorAll('#vsent .w')].find(e=>e.textContent.trim()==='A');o.vGl=sp?(sp.dataset.gl||''):'nospan';lxWordTap(sp,document.querySelector('#vsent .vt'),S,'de');await W(300);o.vPk=document.querySelector('#lxpk .lxpk-mean b').textContent+'/'+!!document.querySelector('#lxpk .lxpk-pin');lxPeekClose();
 vlSentShow(1);await W(300);o.vList2=list('#vsent')+' → '+[...document.querySelectorAll('#vsent .vswr')].filter(e=>e.dataset.t==='A').map(e=>e.querySelector('small').textContent).join();
 openL(1,true);await W(600);setMode('sent');await W(500);D.texts[1].si=0;sentMode(D.texts[1]);await W(400);o.tList=list('#p');D.texts[1].si=1;sentMode(D.texts[1]);await W(400);o.tList2=list('#p')+' → '+[...document.querySelectorAll('#p .vswr')].filter(e=>e.dataset.t==='A').map(e=>e.querySelector('small').textContent).join();return o});
console.log(JSON.stringify(r,null,1),errs);
assert.strictEqual(r.res,'["code",0,2]','resolver: code letter → first sense; real word → sentence sense');assert.strictEqual(r.helpers,'A harfi|3|otoyol (kısaltma)');
assert(!/(^|,)A(,|$)/.test(r.vList)&&/Weg/.test(r.vList),'video list has no code letter: '+r.vList);assert.strictEqual(r.vGl,'');assert.strictEqual(r.vPk,'A harfi/false');
assert(/(^|,)A(,| )/.test(r.vList2)&&/otoyol/.test(r.vList2),'real word A still listed with its sentence sense: '+r.vList2);
assert(!/(^|,)A(,|$)/.test(r.tList)&&/Weg/.test(r.tList),'text list has no code letter: '+r.tList);assert(/otoyol/.test(r.tList2),r.tList2);assert(!errs.length,errs.join());console.log('OK');await b.close()})();
