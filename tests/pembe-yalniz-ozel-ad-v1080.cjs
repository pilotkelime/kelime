// v1080 (kılavuz O48, Pilot 27.12: "Civil War, United States niye pembe? Öz İngilizce, kullanışlı şeyler"): pembe yalnız gerçek özel addır.
// Sıradan kelimelerden kurulu ad (Civil War, Weißes Haus, Белый дом, Casa Blanca) öbek önerisidir: soluk mavi, altında tek anlam, listede + satırı; eklenince öbek olur, çekimli yazılışı da bulunur.
// İçinde gerçek ad olan (New Zealand, Chinesische Mauer, Советский Союз, Unión Europea) pembe kalır. Listede olmayan dizi (Emancipation Proclamation) çeviride çevrilmişse öneridir; çeviride aynen duruyorsa (Bill Gates, Golden Gate) addır.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert');
const C={en:['The long Civil War in the United States ended before they saw New Zealand again.','Civil War','Civil War','İç Savaş','New Zealand','He read about the Civil War yesterday evening.'],
 de:['Der Präsident wohnt im Weißen Haus und reist morgen zur Chinesischen Mauer.','Weißen Haus','Weißes Haus','Beyaz Saray','Chinesischen Mauer','Das Weiße Haus ist heute sehr schön.'],
 ru:['Президент живёт в Белом доме и родился в Советском Союзе.','Белом доме','Белый дом','Beyaz Saray','Советском Союзе','Сегодня Белый дом очень красив.'],
 es:['El presidente vive en la Casa Blanca y viaja mañana a la Unión Europea.','Casa Blanca','Casa Blanca','Beyaz Saray','Unión Europea','Hoy la Casa Blanca es muy bonita.']};
(async()=>{const b=await chromium.launch();
for(const l in C){const [S1,SF,CN,TR,NM,S2]=C[l],p=await(await b.newContext({viewport:{width:412,height:860},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox|allow-same-origin/i.test(e.message))er.push(e.message)});
 await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const r=await p.evaluate(async([l,S1,SF,CN,NM,S2])=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={};lxLangAdd(l);setAppLang(l);D.readerPrefs={...(D.readerPrefs||{}),gloss:'all',glossAi:false};D.words={};D.vtr=true;
  D.courses=[{id:'c',l,n:'K'}];D.texts=[{id:'a',l,c:'c',n:'a',t:S1+' '+S2,trs:{0:'Bir.',1:'İki.'}},{id:'v',l,c:'c',n:'v',t:S1+' '+S2,yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa',cues:[{a:0,b:3,t:S1,tr:'Bir.'},{a:4,b:7,t:S2,tr:'İki.'}]}];DV++;
  for(let i=0;i<40&&!lxPhSugReady(l);i++)await w(100);
  const see=(q)=>{const A=[...document.querySelectorAll(q+' .w')],ph=A.filter(e=>e.dataset.phs===CN),nm=A.filter(e=>e.dataset.nm);return{ph:ph.map(e=>e.textContent).join(' '),phPn:ph.some(e=>e.classList.contains('pn')||e.dataset.nm),gl:ph.map(e=>e.dataset.gl||'').filter(Boolean).join('|'),nm:[...new Set(nm.map(e=>e.dataset.nm))].join('|'),nmPn:nm.length>0&&nm.every(e=>e.classList.contains('pn'))}};
  D.rdMode0='sent';openL(0,true);await w(700);o.sent=see('#txt');o.rows=[...document.querySelectorAll('#p .vswr')].map(e=>(e.classList.contains('sug')?'+':'')+e.querySelector('b').textContent+'='+e.querySelector('small').textContent);
  for(const m of['page','scroll']){D.rdMode0=m;openL(0,true);await w(700);o[m]=see('#txt')}
  D.vlMode='sent';try{vlUiSet(false,false)}catch(_){}tab='lib';draw();openL(1,false);await w(900);o.vid=see('#vsent');o.vrows=[...document.querySelectorAll('#vsent .vswr.sug b')].map(e=>e.textContent);try{vlStop()}catch(_){}
  o.sugRows=lxPhSugRows(D.texts[0]).map(r=>r.t);o.names=lessonBlueRows(D.texts[0]).filter(r=>r.pur).map(r=>r.t);
  // + ile ekle: öbek olur, anlamı hazır, ikinci cümledeki öbür yazılış da bulunur
  tab='lib';draw();D.rdMode0='sent';openL(0,true);await w(700);const row=[...document.querySelectorAll('#p .vswr.sug')].find(e=>e.querySelector('b').textContent===CN);o.hasRow=!!row;if(row){row.querySelector('.lnew').click();await w(700)}
  const k=l+':'+CN.toLowerCase(),W=D.words[k];o.add=W?[W.s,W.tr]:null;D.rdMode0='scroll';openL(0,true);await w(800);const G=[...document.querySelectorAll('#txt .w')].filter(e=>e.dataset.ph===k);o.reg=G.map(e=>e.textContent).join(' ');o.regPn=G.some(e=>e.classList.contains('pn'));return o},[l,S1,SF,CN,NM,S2]);
 const J=l+JSON.stringify(r);
 for(const m of['sent','page','scroll','vid']){const x=r[m],want=m==='sent'||m==='vid'?SF:SF+' '+S2.match(new RegExp(CN.split(' ').map(()=>'\\S+').join(' ')+'(?= )|'+'x^'))?.[0];assert(x.ph.startsWith(SF),m+J);assert(!x.phPn,m+J);assert.equal(x.gl.split('|')[0],TR,m+J);assert(x.nm===NM||(l==='en'&&x.nm==='New Zealand'),m+J);assert(x.nmPn,m+J)}
 assert(r.rows.includes('+'+CN+'='+TR),J);assert(!r.rows.some(x=>x.startsWith(SF+'=')||x.startsWith(CN+'=')),J);assert(r.rows.some(x=>x.startsWith(NM+'=')),J);assert(r.vrows.includes(CN),J);
 assert(r.sugRows.includes(CN),J);assert(r.names.includes(NM)&&!r.names.some(n=>n.toLowerCase()===SF.toLowerCase()||n===CN),J);
 assert(r.hasRow,J);assert.deepEqual(r.add,[1,TR],J);assert.equal(r.reg.split(' ').length,CN.split(' ').length*2,J);assert(!r.regPn,J);assert.deepEqual(er,[],J);console.log(l,'tamam');await p.context().close()}
// listede olmayan dizi (en): çeviri karar verir
const p=await b.newPage();await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const q=await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));setAppLang('en');await lxCmnLoad('en');D.words={};const S='After many long years of work they finally read the Emancipation Proclamation again. Then we slowly walked over the Golden Gate Bridge in heavy rain. Later that evening my old friend met Bill Gates at dinner.';
 const f=()=>{const a=S.split(TOKRX),n=new Set();for(let i=1;i<a.length;i+=2){const x=lxNm('en',a,i);if(x)n.add(x.t)}return[[...n].join('|'),lxNmVoc('en',a).map(r=>r.t).join('|')]};
 D.texts=[{id:'u',l:'en',n:'u',t:S,trs:{0:'Uzun yıllar süren çalışmadan sonra sonunda Özgürlük Bildirisi’ni yeniden okudular.',1:'Sonra yoğun yağmurda yavaşça Golden Gate Köprüsü’nden yürüdük.',2:'O akşam eski arkadaşım yemekte Bill Gates ile tanıştı.'}},{id:'n',l:'en',n:'n',t:S}];DV++;cur=0;const a=f();cur=1;DV++;const b=f();
 D.pn={};D.words['en:emancipation proclamation']={w:'emancipation proclamation',l:'en',s:1,lv:3,tr:'Kurtuluş Bildirisi'};cur=0;DV++;const c=f();return[a,b,c]});
assert.deepEqual(q,[['Golden Gate Bridge|Bill Gates','Emancipation Proclamation'],['Emancipation Proclamation|Golden Gate Bridge|Bill Gates',''],['Golden Gate Bridge|Bill Gates','']],JSON.stringify(q));
await b.close();console.log('PASS pembe-yalniz-ozel-ad-v1080')})().catch(e=>{console.error(String(e&&e.stack||e).slice(0,1500));process.exit(1)});
