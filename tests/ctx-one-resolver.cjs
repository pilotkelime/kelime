// v709: one resolver for "the meaning in THIS sentence". Under-word gloss, the tap balloon, the sentence word list and the card's "📍 bu cümlede"
// agree; decisions come from (1) a stored decision (user pick in the card / AI), (2) the Turkish sentence translation, (3) first sense = unsure → asked to AI in ONE batch.
// The AI is stubbed (no network); the key in localStorage is a fake test value on localhost.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:412,height:860},deviceScaleFactor:2})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route('**/www.youtube.com/**',r=>r.abort());await p.route('**/api.mymemory.translated.net/**',r=>r.abort());await p.route('**/generativelanguage.googleapis.com/**',r=>r.abort());await p.route('**/translate.googleapis.com/**',r=>r.abort());
await p.addInitScript(()=>Object.defineProperty(navigator,'onLine',{get:()=>true}));/* ağ sahte (route); ağsız test makinesinde de uygulama çevrim içi sayılır */await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));localStorage.setItem('kelime-ai',JSON.stringify({key:'test-key-not-real',prov:'gemini'}));localStorage.removeItem('lexora-ctxai');localStorage.setItem('lexora-vl-col','0');
 const calls=[];aiSave({key:'test'});window.aiJsonOne=async prompt=>{if(!/known senses:/.test(prompt))throw new Error('not a ctx prompt');calls.push(prompt);const items=[];const re=/^(\d+)\. sentence: "([^"]*)".*\| target: "([^"]*)" \| known senses: (.*)$/gm;let m;while((m=re.exec(prompt))){const n=+m[1],s=m[2],t=m[3].toLowerCase();if(t==='well'&&/^Well,/.test(s))items.push({n,match:0,tr:'Şey'});else if(t==='well'&&/works well/.test(s))items.push({n,match:2,tr:'iyi'});else if(t==='stream')items.push({n,match:0,tr:'dere'});else items.push({n,match:1,tr:''})}return{items}};
 D.vmini=true;D.lang='en';D.vtr=false;D.vtrLang='en';D.vlMode='scroll';D.readerPrefs={...(D.readerPrefs||{}),gloss:'all',glossAi:true};D.courses=[{id:'c1',l:'en',n:'K'}];
 D.words['en:well']={w:'well',l:'en',s:1,lv:1,tr:'kuyu / iyi, güzel',en:'a deep hole for water / in a good way'};
 const C=[['He fell into the old well.','Eski kuyuya düştü.'],['She sings very well.','Çok güzel şarkı söylüyor.'],['Well, I did not see anything.','Şey, hiçbir şey görmedim.'],['The machine works well today.',''],['They crossed the stream slowly.','Dereyi yavaşça geçtiler.']];
 const T=['The well is deep.','It works well.','Well, that is all.'];
 D.texts=[{id:'v1',l:'en',c:'c1',n:'V',t:C.map(c=>c[0]).join(' '),cues:C.map((c,i)=>({a:i*4,b:i*4+4,t:c[0],tr:c[1]})),yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa',translations:{en:{cues:{0:'ENGLISH TARGET TEXT',1:'ENGLISH TARGET TEXT'},sentences:{}}}},
          {id:'t1',l:'en',c:'c1',n:'T',t:T.join(' '),trs:{0:'Kuyu derin.',1:'İyi çalışıyor.',2:'Peki, hepsi bu.'}}];save();
 const out={};const gl=()=>[...document.querySelectorAll('#vls .vs')].map(r=>{const s=[...r.querySelectorAll('.w')].find(e=>/^(well|stream)$/i.test(e.textContent.trim()));return s?(s.dataset.gl||''):null});
 openL(0);await W(900);try{lxDecorRefreshAll(document.getElementById('vls'))}catch(_){}await W(100);out.before=gl();
 await W(1600);await lxCtxFlushNow();await W(500);out.after=gl();out.calls=calls.length;out.items=(calls[0]||'').split('\n').filter(l=>/^\d+\. sentence/.test(l)).length;out.prompt=(calls[0]||'').slice(0,60);
 out.store=Object.values(D.ctxSense||{}).map(x=>x.m+':'+x.tr).sort().join('|');
 // balloon + card agree with the gloss
 const sp3=[...document.querySelectorAll('#vls .vs')][2].querySelector('.w');lxWordTap(sp3,document.getElementById('vls'),D.texts[0].cues[2].t,'en');await W(250);out.balloon=document.querySelector('#lxpk .lxpk-mean b')?.textContent||'';document.getElementById('lxpk')?.remove();
 // manual pick in the card: sentence 1 ("fell into the old well") → user says sense 2
 card('well',D.texts[0].cues[0].t,'en');await W(500);out.cardCi=window._sn.ctxI;out.pins=document.querySelectorAll('#sh .slv .ctxp').length;document.querySelector('#sh .slv .ctxp[data-ci="1"]').click();await W(300);out.cardCi2=window._sn.ctxI;out.badge=document.querySelectorAll('#sh .slv .ctxp.on').length;
 try{closeSheet()}catch(_){document.getElementById('sh')?.remove()}await W(300);out.afterPick=gl()[0];
 // Russian prompt names Russian
 out.ru=/Russian-Turkish/.test(ctxSensePrompt('слово','Это слово.',['kelime'],'ru'))&&/Russian-Turkish/.test(lxCtxBatchPrompt([{s:'a',word:'b',T:[]}],'ru'));
 // text reader: tapping the SECOND occurrence gives the second sentence as context
 openL(1,true);await W(600);setMode('read');await W(900);const ws=[...document.querySelectorAll('#txt .w')].filter(e=>/^well$/i.test(e.textContent.trim()));out.tgl=ws.map(e=>e.dataset.gl||'');
 cardAt(ws[1],document.getElementById('txt'),lxSpanSent(ws[1],D.texts[1].t),'en');await W(500);out.tCtxS=window._sn.ctxS;out.tCi=window._sn.ctxI;out.tTr=window._sn.ctxTr;try{closeSheet()}catch(_){document.getElementById('sh')?.remove()}
 await W(1600);await lxCtxFlushNow();await W(400);out.tgl2=[...document.querySelectorAll('#txt .w')].filter(e=>/^well$/i.test(e.textContent.trim())).map(e=>e.dataset.gl||'');out.calls2=calls.length;
 return out});
console.log(JSON.stringify(r,null,1),errs);
assert.deepStrictEqual(r.before.slice(0,2),['kuyu','güzel'],'translation decides');assert.strictEqual(r.before[2],'kuyu','unsure → first sense until AI answers');
assert.deepStrictEqual(r.after,['kuyu','güzel','şey','iyi','dere'],'AI fills the unsure ones');assert.strictEqual(r.calls,1,'one batched call');assert(r.items>=3,'batched items');assert(/English-Turkish/.test(r.prompt));
assert.strictEqual(r.balloon.toLocaleLowerCase('tr'),'şey','balloon agrees');assert.strictEqual(r.cardCi,0);assert(r.pins>=1);assert.strictEqual(r.cardCi2,1);assert.strictEqual(r.badge,1);assert(/^(iyi|güzel)$/.test(r.afterPick),'user pick wins over translation: '+r.afterPick);
assert(r.ru,'Russian named in prompts');
assert.deepStrictEqual(r.tgl.slice(0,2),['kuyu','iyi']);assert.strictEqual(r.tCtxS,'It works well.');assert.strictEqual(r.tCi,1);assert.strictEqual(r.tTr,'İyi çalışıyor.');assert.strictEqual(r.tgl2[2],'şey','text reader AI result');
assert(!errs.length,errs.join());console.log('OK');await b.close()})();
