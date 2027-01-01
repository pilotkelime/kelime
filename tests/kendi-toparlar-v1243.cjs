// v1243 (kılavuz K18): yinelenen ve boş kayıt için düğme ve soru yok; Lexora boş zamanda kendisi birleştirir ve siler. Kopyalar Çöp kutusu'nda; kök bağlı ve hazırlanan kelimeye dokunulmaz.
// (2) "Anlamı eksik" süzgecindeki düğme kelimeleri hazırlama sırasına alır: topluca bilinen olan kelime de girer, seviyesi değişmez (kılavuz S8, K18).
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();
for(const [W,th] of [[412,'light'],[360,'dark']]){const p=await(await b.newContext({viewport:{width:W,height:860},serviceWorkers:'block',isMobile:true,hasTouch:true})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
 await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxTidy&&window.lxTrGapsQueue);
 await p.evaluate(th=>{document.documentElement.dataset.theme=th;D.lang='en';D.words={
  'en:calamari':{w:'calamari',l:'en',s:1,lv:2,tr:'kalamar'},'en:cala\u00ADmari':{w:'cala\u00ADmari',l:'en',s:1,lv:1},
  'en:diameter':{w:'diameter',l:'en',s:1,lv:1,tr:'çap',img:'a.png',imgs:['a.png']},'en:diameter.':{w:'diameter.',l:'en',s:1,lv:3,tr:'çap, genişlik',img:'b.png',imgs:['b.png']},
  'en:runs':{w:'runs',l:'en',s:1,lv:1,of:'en:run'},'en:run':{w:'run',l:'en',s:1,lv:1,tr:'koşmak'},'en:runs.':{w:'runs.',l:'en',s:1,lv:1,of:'en:run'},
  'en:astonishments':{w:'astonishments',l:'en',s:2},'en:help with':{w:'help with',l:'en',s:1,lv:1,addAt:Date.now()}};
  D.keyNorm=1;tab='dict';DV++;draw()},th);await p.waitForTimeout(900);
 let s=await p.evaluate(()=>{const W=D.words,t0=Date.now();W['en:bosluk']={w:'bosluk',l:'en',s:0};W['en:yeniboş']={w:'yeniboş',l:'en',s:0,prep:1};W['en:diameter.'].sc={reps:4,ivl:9,t:1};W['en:diameter.'].ex='The diameter is big.';D.revlog=[{k:'en:diameter.',t:1}];DV++;
  const o={btn:/yinelenen|boş kaydı/.test(document.getElementById('dxtra').textContent),ui:typeof dedupUI};window.confirm=()=>{o.asked=1;return false};
  o.busyDict=lxTidyBusy();o.first=lxTidy(t0);o.still=!!W['en:bosluk'];o.second=lxTidy(t0+61000);o.third=lxTidy(t0+130000);
  o.cal=W['en:calamari'];o.soft=Object.keys(W).some(k=>k.includes('\u00AD'));o.d=W['en:diameter'];o.dot=!!W['en:diameter.'];o.bos=!!W['en:bosluk'];o.prep=!!W['en:yeniboş'];o.runs=!!W['en:runs']&&!!W['en:runs.']&&!!W['en:run'];o.rl=D.revlog[0].k;
  o.trash=D.trash.flatMap(e=>Object.keys(e.words||{}));o.sheet=!!document.querySelector('.msh');delete W['en:yeniboş'];D.revlog=[];return o});
 assert(!s.btn&&s.ui==='undefined'&&!s.asked&&!s.sheet,'düğme ve soru yok '+JSON.stringify(s));
 assert(s.busyDict,'sözlük ekranı açıkken çalışmaz');
 assert.deepStrictEqual([s.first,s.still,s.second,s.third],[{merged:2,empty:0},true,{merged:0,empty:1},{merged:0,empty:0}],'iki bakış');
 assert(s.cal.tr==='kalamar'&&s.cal.lv===2&&!s.soft,'boş kopya '+JSON.stringify(s.cal));
 assert(s.d&&s.d.w==='diameter'&&/genişlik/.test(s.d.tr)&&/çap/.test(s.d.tr)&&s.d.lv>=1&&s.d.sc.reps===4&&s.d.img==='b.png'&&!s.dot&&s.rl==='en:diameter','farklı kayıt: çalışılmış kart kalır '+JSON.stringify(s.d));
 assert(!s.bos&&s.prep&&s.runs,'boş gitti; hazırlanan ve kök bağlı kaldı '+JSON.stringify(s));
 assert(s.trash.includes('en:bosluk')&&s.trash.includes('en:diameter')&&s.trash.length===3,'kopyalar çöp kutusunda '+s.trash);
 // zamanlayıcı: ana sayfada, ekrana dokunulmazken kendiliğinden; ilk Drive eşitlemesi bitmeden çalışmaz (E10)
 s=await p.evaluate(async()=>{const z=ms=>new Promise(r=>setTimeout(r,ms)),L='lexora-gsynclast',go=async()=>{_tdAt=0;_ddAt=0;_warmSc=0;window.__lt=0;DV++;await z(6500);return!D.words['en:calamari.']};closeSheet();tab='home';draw();D.words['en:calamari.']={w:'calamari.',l:'en',s:1,lv:1};localStorage.removeItem(L);const no=await go();localStorage.setItem(L,Date.now());const yes=await go();localStorage.removeItem(L);tab='dict';draw();await z(500);return{no,yes,t:tab}});
 assert(!s.no&&s.yes,'zamanlayıcı '+JSON.stringify(s));
 // (2)
 await p.evaluate(()=>{window.__sent=[];lxSozluk.fill=async()=>false;lxTxt.send=async(a,b)=>{window.__sent.push([a,b]);return 1};dfo().chk='notr';DV++;draw()});await p.waitForTimeout(700);
 const q=p.locator('#dmisq button');assert.match(await q.textContent(),/2 kelimeyi tamamla/);assert.strictEqual(await p.evaluate(()=>lxFixRows('en').some(r=>r.key==='en:astonishments')),false,'S8: topluca bilinen sırada değil');
 await q.tap();await p.waitForTimeout(500);
 s=await p.evaluate(()=>({a:D.words['en:astonishments'],sent:window.__sent,rows:lxFixRows('en').map(r=>r.key).sort(),toast:document.querySelector('.toast,#toast')?.textContent||''}));
 assert(s.a.prep===1&&s.a.s==2&&JSON.stringify(s.sent)==='[[true,true]]'&&s.rows.includes('en:astonishments')&&s.rows.includes('en:help with'),'sıraya alma '+JSON.stringify(s));
 assert.deepStrictEqual(er,[]);console.log('ok',W,th,s.toast.slice(0,90));await p.context().close()}
await b.close();console.log('kendi-toparlar-v1243 OK')})().catch(e=>{console.error(e);process.exit(1)});
