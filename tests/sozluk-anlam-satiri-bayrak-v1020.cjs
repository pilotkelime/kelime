// v1020: Sözlük listesinde anlam satırları (kök#n) bayrağı ve yıldızı doğru gösterir (Pilot 26.12 18:04, knock out).
// Anlam bayrağı kökün fy/fr listesinde de olsa satırda görünür; kökteki yıldız iki anlam satırında da görünür; kartta değişince liste yeniden çizilmeden yenilenir; bayrak süzgeci de aynı hesabı kullanır.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:412,height:900},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={},K='en:knock out';D.lang='en';D.words={};
 D.words[K]={w:'knock out',l:'en',s:1,lv:2,tr:'bayıltmak / devre dışı bırakmak, kesmek',en:'render unconscious / disable',pos:'Phrasal verb',fy:[1]};
 D.words[K+'#1']={w:'knock out',l:'en',s:1,lv:2,of:K,sn:1,tr:'bayıltmak',flag:2};D.words[K+'#2']={w:'knock out',l:'en',s:1,lv:2,of:K,sn:2,tr:'devre dışı bırakmak, kesmek'};
 D.words['en:plain']={w:'plain',l:'en',s:1,lv:1,tr:'sade'};tab='dict';DV++;draw();await w(900);
 const row=k=>document.querySelector('#dlist .drow[data-k="'+CSS.escape(k)+'"]'),st=k=>{const e=row(k);return e?{f:(e.querySelector('.dflag')||{className:''}).className.replace('dflag','').trim(),star:!!e.querySelector('.dstar')}:null};
 o.rows=[...document.querySelectorAll('#dlist .drow')].map(e=>e.dataset.k);o.a=[st(K+'#1'),st(K+'#2'),st('en:plain')];
 // kartta yıldız: liste yeniden çizilmeden iki anlam satırında da görünür
 card('knock out','','en');await w(400);document.querySelector('#sh .lx-cstar').click();await w(300);o.b=[st(K+'#1'),st(K+'#2')];o.rootStar=/marked/.test(D.words[K].tags||'');
 // kartta 2. anlamın sarı bayrağını kaldır, 1. anlama kırmızı koy
 lxSenseFlagSet(K,1,2);await w(200);o.c=[st(K+'#1'),st(K+'#2')];lxSenseFlagSet(K,1,1);await w(200);o.d=st(K+'#2');lxSenseFlagSet(K,1,1);
 // kartın tamamı bayrağı: bayrağı olmayan anlam satırında da görünür
 lxFlagSet(K,2);await w(200);o.e=[st(K+'#1'),st(K+'#2')];lxFlagSet(K,2);await w(200);o.f=st(K+'#2');
 try{closeSheet()}catch(e){}D.words[K].fy=[1];DV++;o.match=[lxFlagMatch(D.words[K+'#1'],'yel'),lxFlagMatch(D.words[K+'#2'],'yel'),lxFlagMatch(D.words[K+'#2'],'red'),lxFlagMatch(D.words['en:plain'],'yel'),lxFlagMatch(D.words[K+'#2'],'star')];return o});
console.log(JSON.stringify(r));
assert(r.rows.includes('en:knock out#1')&&r.rows.includes('en:knock out#2'),'anlam satırları listede');
assert.deepStrictEqual(r.a,[{f:'f2',star:false},{f:'f2',star:false},{f:'',star:false}],'iki anlam satırında da sarı bayrak');
assert(r.rootStar&&r.b[0].star&&r.b[1].star,'yıldız iki satırda, hemen');assert.deepStrictEqual([r.c[0].f,r.c[1].f],['f2',''],'2. anlamın bayrağı kalkınca satırdan kalkar');assert.strictEqual(r.d.f,'f1');
assert.deepStrictEqual([r.e[0].f,r.e[1].f,r.f.f],['f2','f2',''],'kartın tamamı bayrağı');assert.deepStrictEqual(r.match,[true,true,false,false,true],'bayrak süzgeci');
assert.deepStrictEqual(er,[]);await b.close();console.log('sozluk-anlam-satiri-bayrak OK')})().catch(e=>{console.error(e);process.exit(1)});
