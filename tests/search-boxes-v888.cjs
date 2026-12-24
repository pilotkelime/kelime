// v888 (Pilot): arama olan HER yerde aynı kutu: solda büyüteç, ne yazılacağını söyleyen ipucu (sığmazsa akar), sağda mikrofon; yazınca aynı yerde ✕.
// Sesli arama sözü kutuya yazar ve aramayı çalıştırır. Kütüphane araması Keşfet'teki dersleri de bulur. en/de/ru, açık/koyu, 412×915.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const SHOT=process.env.SHOT;
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{}),cx=await b.newContext({viewport:{width:412,height:915},deviceScaleFactor:2,hasTouch:true,isMobile:true,serviceWorkers:'block'}),p=await cx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>{window.webkitSpeechRecognition=window.SpeechRecognition=function(){const me=this;window.__sr=me;this.start=()=>{};this.abort=()=>{me.onend&&me.onend()}}});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const SITES=[
 ['lib','#libq',()=>{go('lib');libSet('courses')}],
 ['cont','#lxcontq',()=>{go('lib');libSet('cont')}],
 ['depo','.depo .kf-q input',()=>{go('depo')}],
 ['feed','.fdsearch input',()=>{tab='lib';libSet('feed')}],
 ['move','.lx-mv .lxsq input',()=>{go('lib');libSet('courses');moveLessonMenu(0)}],
 ['words','.lw-sr input',()=>{openL(0);lessonWordsPanel()}],
 ['decks','#adq',()=>{go('rev');revPickAnki();adSearch()}],
 ['adset','#adsq',()=>{adSettings('')}],
 ['cards','#bq',()=>{document.querySelector('.adset')?.remove();tab='browse';br.so=true;br.q='';draw()}]];
const M=sel=>p.evaluate(sel=>{const i=document.querySelector(sel);if(!i)return null;const L=i.closest('.lxsq');if(!L)return{no:1};const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return{v:r.width>0&&r.height>0,l:r.left,r:r.right,t:r.top,b:r.bottom,cx:(r.left+r.right)/2,cy:(r.top+r.bottom)/2,w:r.width}},q=s=>L.querySelector(s),h=q('.lxsq-hint');
 return{box:R(L),lens:R(L.querySelector('.lxsq-lens,svg')),inp:R(i),hint:R(h),mic:R(q('.lxsq-mic')),clr:R(q('.lxsq-clr')),text:h.querySelector('i').textContent,one:h.querySelector('i').offsetWidth,go:h.classList.contains('go'),n:h.firstElementChild.children.length,anim:getComputedStyle(h.firstElementChild).animationName,val:i.value,sw:document.scrollingElement.scrollWidth}},sel);
for(const l of(process.env.LANGS||'en,de,ru').split(','))for(const th of['light','dark']){
 await p.evaluate(([l,th])=>{document.querySelector('#sh2')?.remove();document.querySelector('.adset')?.remove();document.documentElement.dataset.theme=th;D.lang=l;D.words={};for(let i=0;i<30;i++)D.words[l+':word'+i]={w:'word'+i,l,s:1,lv:1+i%4,tr:'anlam '+i,en:'syn',ex:'A word'+i+' here.',deck:'Deste',sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0}};
  D.courses=[];D.texts=[];for(let c=0;c<12;c++){D.courses.push({id:'c'+c,l,n:'Course '+c,cat:'Podcast'});for(let i=0;i<2;i++)D.texts.push({id:'t'+c+i,l,c:'c'+c,n:'Lesson '+c+'-'+i,t:'One word1 here. Two word2 there. Three things more.',op:Date.now()-i})}
  depoDebug.idx={v:2,courses:[{k:l+':1569440',l,n:'Lovely English Stories',lqid:1569440,lvl:3,cat:'Kitaplar',cover:'',desc:'',nl:2,na:2,lk:5,p:'x',o:0,z:1,les:[[27362853,'Living by the Sea☕ B1 - B2',738,2],[2,'A Day in the Park',300,1]]}]};window._lxDepoAsk=2;libQ='';lxContQ='';adQ=null;adFiltering=false;br.q='';br.so=false;depoSet('q','');DV++},[l,th]);
 for(const[name,sel,open]of SITES){const id=l+'/'+th+'/'+name;await p.evaluate(open);try{await p.waitForSelector(sel,{timeout:6000})}catch(e){if(name!=='feed')throw e}await p.waitForTimeout(350);
  const a=await M(sel);if(!a&&name==='feed'){console.log('not: '+id+' akış (ağ kapalı) hata ekranında, arama kutusu yok');continue}assert(a&&!a.no,id+': kutu kalıbı yok');const J=id+' '+JSON.stringify(a);
  assert(a.lens&&a.lens.v&&a.lens.r<=a.hint.l+1&&a.lens.l>=a.box.l,'büyüteç solda '+J);assert(Math.abs(a.lens.cy-a.box.cy)<1.6,'büyüteç dikey ortalı '+J);
  assert(a.mic.v&&!a.clr.v,'boşken mikrofon '+J);assert(a.mic.r<=a.box.r+.5&&a.mic.l>=a.hint.r-1&&a.mic.t>=a.box.t-3&&a.mic.b<=a.box.b+3,'mikrofon kutunun içinde, sağda '+J);assert(Math.abs(a.mic.cy-a.box.cy)<1.6,'mikrofon dikey ortalı '+J);
  assert(/yazın/.test(a.text)&&a.hint.v,'ipucu '+J);assert.equal(a.go,a.one>a.hint.w+1,'sığmazsa akar '+J);if(a.go){assert.equal(a.n,2,J);assert.equal(a.anim,'lxsqrun',J)}else assert.equal(a.n,1,J);
  assert(a.sw<=412,'yana taşma yok '+J);
  if(SHOT&&l==='en')await p.screenshot({path:`${SHOT}/sq-${th}-${name}.png`,clip:{x:0,y:Math.max(0,a.box.t-12),width:412,height:a.box.b-a.box.t+24}});
  // yazınca aynı yerde ✕; ipucu ve mikrofon gizli
  await p.tap(sel);await p.keyboard.type('wo');await p.waitForTimeout(450);const c=await M(sel);assert.equal(c.val,'wo',id);assert(c.clr.v&&!c.mic.v&&!c.hint.v,'yazınca ✕ '+id+JSON.stringify(c));assert(Math.abs((c.clr.cx-c.box.r)-(a.mic.cx-a.box.r))<.6&&Math.abs((c.clr.cy-c.box.cy)-(a.mic.cy-a.box.cy))<.6,'✕ mikrofonun yerinde (kutuya göre) '+id);
  await p.evaluate(sel=>document.querySelector(sel).closest('.lxsq').querySelector('.lxsq-clr').click(),sel);await p.waitForTimeout(450);const d=await M(sel);assert.equal(d.val,'',id);assert(d.mic.v&&!d.clr.v&&d.hint.v,'silince mikrofon '+id);
  // sesli arama: şerit ortada; söz kutuya yazılır
  await p.evaluate(sel=>document.querySelector(sel).closest('.lxsq').querySelector('.lxsq-mic').click(),sel);await p.waitForSelector('#lxsqv');
  const v=await p.evaluate(()=>{const r=document.getElementById('lxsqv').getBoundingClientRect(),bs=[...document.querySelectorAll('#lxsqv button')].map(b=>b.getBoundingClientRect());return{cx:(r.left+r.right)/2,l:r.left,r:r.right,t:document.getElementById('lxsqvt').textContent,bw:bs.map(x=>Math.round(x.width)),bcx:(bs[0].left+bs[1].right)/2,btn:document.querySelector('#lxsqv button').textContent}});
  assert(Math.abs(v.cx-206)<1&&v.l>=0&&v.r<=412&&Math.abs(v.bcx-206)<1,'şerit ortada '+id+JSON.stringify(v));assert(/Dinliyorum/.test(v.t)&&v.btn==='Türkçe söyle',id+JSON.stringify(v));
  if(SHOT&&l==='en'&&name==='lib')await p.screenshot({path:`${SHOT}/sq-${th}-voice.png`});
  if(name==='feed'){await p.evaluate(()=>lxSqVoiceStop());assert.equal(await p.$('#lxsqv'),null)}
  else{await p.evaluate(()=>__sr.onresult({results:[Object.assign([{transcript:'Word1.'}],{isFinal:true})]}));await p.waitForTimeout(450);assert.equal(await p.$('#lxsqv'),null,'şerit kapanır '+id);assert.equal((await M(sel)).val.toLowerCase(),'word1','söz kutuda '+id)}
  await p.evaluate(()=>{document.querySelector('#sh2')?.remove()})}
 // 'Türkçe söyle' dili değiştirir
 await p.evaluate(()=>{document.querySelector('.adset')?.remove();go('lib');libSet('courses')});await p.waitForSelector('#libq');await p.evaluate(()=>document.querySelector('#libq').closest('.lxsq').querySelector('.lxsq-mic').click());const l1=await p.evaluate(()=>__sr.lang);await p.evaluate(()=>document.querySelector('#lxsqv button').click());const l2=await p.evaluate(()=>[__sr.lang,document.querySelector('#lxsqv button').textContent]);assert.notEqual(l1,'tr-TR');assert.equal(l2[0],'tr-TR');assert(/söyle$/.test(l2[1])&&l2[1]!=='Türkçe söyle');await p.evaluate(()=>lxSqVoiceStop());
 // kütüphane araması: kendi dersleri + Keşfet'tekiler; dokununca önizleme açılır
 await p.tap('#libq');await p.keyboard.type('living by');await p.waitForTimeout(400);
 const r=await p.evaluate(()=>({h:[...document.querySelectorAll('#libres .sec h3')].map(x=>x.textContent.trim()),rows:[...document.querySelectorAll('#libres .lib-dhits .depo-l b')].map(x=>x.textContent),sw:document.scrollingElement.scrollWidth}));
 assert.deepEqual(r.rows,['Living by the Sea☕ B1 - B2'],l+th+JSON.stringify(r));assert(/Keşfet’te bulunanlar 1/.test(r.h.join('|')),JSON.stringify(r));assert(r.sw<=412);
 if(SHOT&&l==='en')await p.screenshot({path:`${SHOT}/sq-${th}-hits.png`});
 await p.tap('#libres .lib-dhits .depo-l');await p.waitForSelector('#sh2 .dp-tt');assert.equal(await p.evaluate(()=>document.querySelector('#sh2 .dp-tt b').textContent),'Living by the Sea☕ B1 - B2');await p.evaluate(()=>document.querySelector('#sh2').remove());
 await p.evaluate(()=>{const i=document.querySelector('#libq');i.value='lesson 3';i.dispatchEvent(new Event('input',{bubbles:true}))});await p.waitForTimeout(300);
 const o=await p.evaluate(()=>({h:[...document.querySelectorAll('#libres .sec h3')].map(x=>x.textContent.trim()),n:document.querySelectorAll('#libres .lgrid>*').length,d:document.querySelectorAll('#libres .lib-dhits').length}));assert.equal(o.n,2,JSON.stringify(o));assert.equal(o.d,0);assert(/^Sonuçlar/.test(o.h[0]),JSON.stringify(o));
 await p.evaluate(()=>{const i=document.querySelector('#libq');i.value='course';i.dispatchEvent(new Event('input',{bubbles:true}))});await p.waitForTimeout(300);
 await p.evaluate(()=>{const i=document.querySelector('#libq');i.value='lovely';i.dispatchEvent(new Event('input',{bubbles:true}))});await p.waitForTimeout(300);
 assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('#libres .lib-dhits .depo-l b')].map(x=>x.textContent)),['Lovely English Stories']);
 await p.tap('#libres .lib-dhits .depo-l');await p.waitForSelector('#sh2 .dp-hero');await p.evaluate(()=>{document.querySelector('#sh2').remove();document.querySelector('#libq').closest('.lxsq').querySelector('.lxsq-clr').click()});
 assert.equal(await p.evaluate(()=>document.querySelector('#libres').innerHTML),'')}
assert.deepEqual(er,[]);console.log('PASS search-boxes-v888');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
