// v734: the tap balloon always offers level buttons for a word that is being learned: also when the sense in this sentence is not certain
// (then they belong to the sense shown under the word), and for a form linked to a base word that has several senses. en/de/ru, video sentence mode.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:412,height:860},deviceScaleFactor:2})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route('**/www.youtube.com/**',r=>r.abort());await p.route('**/api.mymemory.translated.net/**',r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));localStorage.setItem('lexora-vl-col','0');D.vmini=true;D.vlMode='sent';D.courses=[{id:'c1',l:'de',n:'K'}];const out={};
 const C={de:['schmecken','Lasst es euch schmecken.','Afiyet olsun.','schmeckt','Das schmeckt.'],en:['matter','Does it matter.','Fark eder mi.','matters','It matters.'],ru:['идти','Надо идти.','Hadi.','идёт','Он идёт.']};
 for(const l of ['de','en','ru']){const [w,s1,t1,f,s2]=C[l];D.lang=l;D.words[l+':'+w]={w,l,s:1,lv:1,tr:'tadı … olmak / hoşuna gitmek, lezzetli bulmak',en:'x'};D.words[l+':'+f]={w:f,l,s:1,lv:2,of:l+':'+w};
  D.texts=[{id:'v'+l,l,c:'c1',n:'V',t:s1+' '+s2,cues:[{a:0,b:4,t:s1,tr:t1},{a:4,b:8,t:s2,tr:'Qqq.'}],yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'}];save();openL(0);await W(900);
  const tap=async word=>{const sp=[...document.querySelectorAll('#vsent .vt .w')].find(e=>e.textContent.trim().toLowerCase()===word.toLowerCase());sp.click();await W(350);const pk=document.querySelector('.lxpk');return pk};
  let pk=await tap(w);const o={ask:!!pk.querySelector('.lxpk-ask'),cap:(pk.querySelector('.lxpk-lvcap')||{}).textContent||'',btns:pk.querySelectorAll('.lxpk-lv [data-sq]').length};
  pk.querySelector('.lxpk-lv [data-sq="3"]').click();await W(400);o.sl=JSON.stringify(D.words[l+':'+w].sl);
  vlSentShow(1);await W(500);pk=await tap(f);o.formBtns=pk?pk.querySelectorAll('.lxpk-lv button[data-bq],.lxpk-lv button[data-sq]').length:-1;o.formMore=pk?!!pk.querySelector('.lxpk-more'):null;try{lxPeekClose()}catch(_){}out[l]=o}
 return out});
console.log(JSON.stringify(r),errs);
for(const l of ['de','en','ru']){const o=r[l];assert(o.ask,l+' sense not certain → still asks to pin');assert.strictEqual(o.btns,5,l+' level buttons shown although the sense is not certain');assert(/1\. anlamın seviyesi/.test(o.cap),l+' caption names the sense '+o.cap);assert.strictEqual(o.sl,'{"0":3,"1":1}',l+' level saved for the shown sense');assert.strictEqual(o.formBtns,5,l+' linked form also gets level buttons');assert.strictEqual(o.formMore,false)}
assert(!errs.length,errs.join());console.log('OK');await b.close()})();
