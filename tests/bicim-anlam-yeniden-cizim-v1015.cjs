// Kendi kartı olan biçimde (siehst → sehen, klingt → klingen) anlam seviye düğmeleri anlam listesinin HER yeniden çiziminde durur:
// ilk açılış, cümledeki anlam bulununca (kart açıldıktan az sonra), iğneye dokununca, anlam düzenlenince. (Pilot 26.12 17:16 siehst; v1012 yalnız ilk açılışı düzeltmişti.) Kılavuz K22, Y4.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const fs=require('fs');
(async()=>{const src=fs.readFileSync('lingq.js','utf8');
 // yapısal kural: anlam listesini çizen her yer seçenekleri lxSnOpts'tan alır; elle seçenek nesnesi ve noLv yok
 const calls=[...src.matchAll(/senseHtml\(([^;]{0,160})/g)].map(m=>m[1]).filter(x=>!/^tr,en,o\)\{/.test(x));
 assert(calls.length>=5,'çizim yerleri '+calls.length);for(const c of calls)assert(/lxSnOpts\(/.test(c)||/^w\.tr,w\.en\)/.test(c),'senseHtml seçenekleri lxSnOpts ile kurulmalı: '+c.slice(0,80));
 assert(!/noLv/.test(src.replace(/\/\/[^\n]*/g,'')),'noLv seçeneği kullanılmaz');
 const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:412,height:900},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
 await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const r=await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),K='de:',now=Date.now(),o={};D.lang='de';D.words={};
  D.words[K+'sehen']={w:'sehen',l:'de',s:1,lv:2,tr:'görmek / bakmak / görünmek',en:'to see / to look / to appear',pos:'Verb',addAt:now};
  D.words[K+'siehst']={w:'siehst',l:'de',s:1,lv:1,lem:K+'sehen',tr:'görüyorsun / görünüyorsun',en:'(you) see · erblickst / (you) look · wirkst',hint:'SIEHST',addAt:now};
  D.words[K+'klingen']={w:'klingen',l:'de',s:1,lv:1,tr:'kulağa gelmek / çınlamak',en:'to sound / to ring',sl:{0:1,1:3},pos:'Verb',addAt:now};
  D.words[K+'klingt']={w:'klingt',l:'de',s:1,lv:1,lem:K+'klingen',tr:'kulağa ... geliyor / çınlıyor',en:'sounds / rings',hint:'KLINGT',addAt:now};
  D.courses=[{id:'c',l:'de',n:'K'}];D.texts=[{id:'t',l:'de',c:'c',n:'T',t:'Du siehst toll aus! Das klingt gut.',trs:null}];DV++;D.rdMode0='read';openL(0,true);await w(700);
  localStorage.setItem('kelime-ai',JSON.stringify({key:'test',prov:'gemini'}));let asked=0;window.aiJson=async()=>{asked++;await w(250);return{match:2,tr:'',en:''}};
  const cnt=()=>document.querySelectorAll('#sh .slv button[data-l]').length,pin=()=>[...document.querySelectorAll('#sh .slv')].findIndex(x=>x.querySelector('.ctxp.on'));
  for(const [word,sent] of [['siehst','Du siehst toll aus!'],['klingt','Das klingt gut.']]){const q={};
   card(word,sent,'de');await w(120);q.open=cnt();await w(1200);q.afterCtx=cnt();q.pin=pin();q.rich=!!(window._sn&&window._sn.rich);
   const pb=document.querySelector('#sh .slv .ctxp[data-ci="0"]');if(pb){pb.click();await w(250)}q.afterPin=cnt();q.pin2=pin();
   const te=document.getElementById('tr');if(te){te.dispatchEvent(new Event('input'));await w(150)}q.afterEdit=cnt();
   document.querySelector('#sh .slv button[data-i="1"][data-l="3"]').click();await w(250);q.afterLv=cnt();q.root=[D.words[K+(word==='siehst'?'sehen':'klingen')].lv,JSON.stringify(D.words[K+(word==='siehst'?'sehen':'klingen')].sl||null)];q.ownSl=D.words[K+word].sl===undefined;
   o[word]=q;try{closeSheet()}catch(e){}await w(200)}
  o.asked=asked;return o});
 console.log(JSON.stringify(r));
 for(const k of ['siehst','klingt']){const q=r[k];assert(q.rich,k+' kendi kartı olan biçim');assert.deepStrictEqual([q.open,q.afterCtx,q.afterPin,q.afterEdit,q.afterLv],[10,10,10,10,10],k+' seviye düğmeleri her çizimde: '+JSON.stringify(q));assert.strictEqual(q.pin,1,k+' cümledeki anlam iğnelendi');assert.strictEqual(q.pin2,0);assert(q.ownSl,k+' biçimin kendi sl\'i yazılmaz')}
 /* v1026: anlam sayısı farklı olsa da anlamdan bağ kurulur: görünüyorsun → görünmek (kökün 3. anlamı); kökün öteki anlamları değişmez */assert.strictEqual(JSON.parse(r.siehst.root[1])[2],3,'bağlı kök anlamı değişir');assert.strictEqual(r.siehst.root[0],2,'kökün genel seviyesi en zayıf anlamdır');assert.strictEqual(JSON.parse(r.klingt.root[1])[1],3,'anlam sayısı aynı: kökün 2. anlamı');
 assert(r.asked>=1);assert.deepStrictEqual(er,[]);await b.close();console.log('bicim-anlam-yeniden-cizim OK')})().catch(e=>{console.error(e);process.exit(1)});
