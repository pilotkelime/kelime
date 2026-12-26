// v994 — O19: çevirinin başındaki çizgi ayardan kapanır (bütün okuma modları, iki ayar yeri). L6: ders sonu çalışmasında yalnız dersteki anlam ve onun resmi.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();for(const[W,H,l]of[[412,891,'en'],[360,640,'de']]){const p=await(await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const r=await p.evaluate(async l=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={},$=s=>document.querySelector(s);let Y;window.YT={PlayerState:{PLAYING:1},Player:function(id,q){const t=Y=this;t.t=0;t.s=2;Object.assign(t,{getCurrentTime:()=>t.t,seekTo:v=>{t.t=v},getPlayerState:()=>t.s,playVideo(){t.s=1},pauseVideo(){t.s=2},destroy(){},setPlaybackRate(){},getDuration:()=>20});setTimeout(()=>q.events.onReady&&q.events.onReady({target:t}),5)}};
  setAppLang(l);D.trFixV=2;D.vtr=true;D.readerPrefs={};applyReaderPrefs();const S=l==='de'?['Ich ging zur Bank.','Wir saßen auf der Bank im Park.']:['I went to the bank.','We sat on the river bank.'],TR=l==='de'?['Bankaya gittim.','Parkta sıranın üstünde oturduk.']:['Bankaya gittim.','Nehrin kıyısında oturduk.'],K=l+':bank';
  D.courses=[{id:'c',l,n:'K'}];D.words={[K]:{w:l==='de'?'Bank':'bank',l,tr:l==='de'?'banka / sıra':'banka / kıyı',en:'',s:1,imgs:['p0.png','p1.png']}};
  D.texts=[{id:'a',l,c:'c',n:'A',t:S[0],trs:{0:TR[0]}},{id:'b',l,c:'c',n:'B',t:S[1],trs:{0:TR[1]}},{id:'v',l,c:'c',n:'V',yt:'https://youtu.be/dQw4w9WgXcQ',t:S.join('\n'),cues:S.map((t,i)=>({a:i*5,b:i*5+5,t,tr:TR[i]}))}];
  const bar=sel=>{const e=$(sel);return e?parseFloat(getComputedStyle(e).borderLeftWidth):-1};
  // çizgi: metin dersi 3 mod + video 3 mod
  const probe=async()=>{const R={};for(const m of['read','scroll','sent']){D.rdMode0=m;openL(0,true);await w(300);R['t'+m]=Math.max(bar('#trb'),bar('#txt .rdtr:not([hidden])'),bar('#p .rdtr:not([hidden])'))}for(const m of['page','scroll','sent']){D.vlMode=m;openL(2);await w(400);R['v'+m]=Math.max(bar('#vls .vs .str:not([hidden])'),bar('#vsent .str:not([hidden])'),bar('#vpage .vps-tr:not([hidden])'))}return R};
  o.on=await probe();
  // ders içi ayar
  window.readerPrefTab='read';readerPrefsMenu();await w(200);const cb=[...document.querySelectorAll('#sh2 label.auto')].find(e=>/Çevirinin başında renkli çizgi/.test(e.textContent));o.inRow=!!cb;cb.querySelector('input').click();await w(250);o.stay=!!$('#sh2');o.pref=readerPrefs().trBar;o.cls=document.body.classList.contains('no-trbar');$('#sh2')?.remove();
  o.off=await probe();
  // genel ayarlarda aynı anahtar, varsayılana dönünce açılır
  o.def=(()=>{const[rp]=LX_LS_DEF.tr;return rp.includes('trBar')})();lxLSet('rp','trBar',true);await w(100);o.back=[readerPrefs().trBar,document.body.classList.contains('no-trbar')];
  // ders sonu çalışması: yalnız dersteki anlam
  const W0=D.words[K];tab='study';lessonWordStudy={lesson:D.texts[0]};o.s0=[studySenseOne(W0),studyField(W0,'tr'),(picsFor(W0).match(/<img /g)||[]).length,/p0\.png/.test(picsFor(W0))];
  DV++;lessonWordStudy={lesson:D.texts[1]};o.s1=[studySenseOne(W0),studyField(W0,'tr'),(picsFor(W0).match(/<img /g)||[]).length,/p1\.png/.test(picsFor(W0))];
  lessonWordStudy=null;o.s2=[studySenseOne(W0),studyField(W0,'tr'),(picsFor(W0).match(/<img /g)||[]).length];
  // derste anlam çözülemezse 1. anlam (v1008)
  DV++;D.texts.push({id:'u',l,c:'c',n:'U',t:S[0]});lessonWordStudy={lesson:D.texts[3]};o.s3=[studySenseOne(W0),studyField(W0,'tr')];lessonWordStudy=null;
  return o},l);
 const J=l+JSON.stringify(r);
 for(const k in r.on)assert(r.on[k]>=2,k+' çizgi açık '+J);assert(r.inRow&&r.stay&&r.pref===false&&r.cls,J);for(const k in r.off)assert.equal(r.off[k],0,k+' çizgi kapalı '+J);assert(r.def,J);assert.deepEqual(r.back,[true,false],J);
 assert.deepEqual(r.s0,[0,'banka',1,true],J);assert.equal(r.s1[0],1,J);assert.equal(r.s1[2],1,J);assert(r.s1[3]&&!/banka/.test(r.s1[1]),J);assert.deepEqual(r.s2.slice(0,1),[-1],J);assert(/banka/.test(r.s2[1])&&/\//.test(r.s2[1])&&r.s2[2]===2,J);assert.equal(r.s3[0],0,J);/* v1008: dersten çalışırken çözülemeyen anlamda da tek anlam (1.) */
 assert.deepEqual(er.filter(e=>!/allow-same-origin/.test(e)),[],J);await p.context().close()}await b.close();console.log('PASS trbar-lesson-sense-v994')})().catch(e=>{console.error(e);process.exit(1)});
