// v834: kök bağı düzeltme dosyası (Drive) yalnız bağı değiştirir: yanlış kök doğrusuna bağlanır, türeme ayrılır, eksik bağ kurulur (kart kalır);
// resim, cümle, not, tekrar durumu aynen kalır; değişmiş bağ, elle ayrılmış kelime ve uygunsuz kök atlanır; geri alınabilir; güncel bağ listesi Drive'a konur. Üç dil.
const zlib=require('zlib');const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();const F=new Map();let id=0;const p=await(await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>Object.defineProperty(Navigator.prototype,'onLine',{configurable:true,get:()=>true}));/* ağ tümüyle test içinde taklit edilir; bilgisayar çevrimdışıysa da uygulama çevrimiçi sanmalı */await p.route(/^https?:\/\/(?!localhost)/,async r=>{const q=r.request(),u=new URL(q.url());if(!/googleapis\.com$/.test(u.host)||!/drive/.test(u.pathname))return r.abort();const H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});
 const js=o=>r.fulfill({status:200,headers:H,contentType:'application/json',body:JSON.stringify(o)}),rest=u.pathname.split('/files/')[1]||'',fid=rest.split('/')[0],Q=u.searchParams.get('q')||'';
 if(u.pathname.startsWith('/upload/')){const t=q.postDataBuffer().toString('latin1'),bd=q.headers()['content-type'].split('boundary=')[1],a=t.indexOf('\r\n\r\n')+4,e=t.indexOf('\r\n--'+bd,a),m=JSON.parse(Buffer.from(t.slice(a,e),'latin1').toString()),c=t.indexOf('\r\n\r\n',e)+4,i=fid||'f'+(++id),o=F.get(i)||{id:i,...m};o.body=Buffer.from(t.slice(c,t.lastIndexOf('\r\n--'+bd+'--')),'latin1');F.set(i,o);return js({id:i})}
 if(q.method()==='POST'){const m=JSON.parse(q.postData()),i='d'+(++id);F.set(i,{id:i,...m});return js({id:i})}
 if(q.method()==='PATCH'&&fid){const m=JSON.parse(q.postData());if(m.trashed)F.delete(fid);return js({id:fid})}
 if(fid){const f=F.get(fid);if(!f)return r.fulfill({status:404,headers:H,body:'x'});return u.searchParams.get('alt')?r.fulfill({status:200,headers:H,body:f.body}):js({id:f.id,name:f.name,mimeType:f.mimeType})}
 const pr=/'(\w+)' in parents/.exec(Q);if(pr)return js({files:[...F.values()].filter(f=>(f.parents||[])[0]===pr[1]).map(f=>({id:f.id,name:f.name,size:String((f.body||'').length),md5Checksum:f.id,mimeType:f.mimeType}))});
 const v=(/value='(\w+)'/.exec(Q)||[])[1];return js({files:v?[...F.values()].filter(f=>f.appProperties&&f.appProperties.lexoraGemOut===v).map(f=>({id:f.id,name:f.name})):[]})});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxTxt);
const card=(w,x={})=>({lemma:w,forms:w,pos:'Adverb',cefr:'B1',yds:false,freq:2,category:'Günlük',hint:'<b>x</b> ipucu',senses:[{tr:'bir',en:'one',def:'d',sentence:'The <b>'+w+'</b> 🏠 is here today again for us.',sentence_tr:'<b>Bir</b> burada.',image_prompt:'a',from:1},{tr:'iki',en:'two',def:'d',sentence:'Two <b>'+w+'</b> 🌳 are there now for us.',sentence_tr:'<b>İki</b> orada.',image_prompt:'b',from:2}],...x});
const L=['en','de','ru'];
await p.evaluate(()=>{for(const[k,t]of[['lexora-gemouttok','FILE'],['lexora-gemtok','RO']])localStorage.setItem(k,JSON.stringify({tok:t,exp:Date.now()+36e5}));localStorage.setItem('lexora-gclient','x');localStorage.setItem('lexora-gemdrive-on','1');D.words={};D.gemDrive={seen:{},last:Date.now()};
 const full={tr:'anlam',en:'syn',ex:'Bir cümle burada.',extr:'çeviri',img:'a.jpg',imgs:['a.jpg','b.jpg'],note:{mid:'m',f:['x','<img src="a.jpg">']},hint:'ipucu',cfx:1};
 for(const l of['en','de','ru']){const W=(w,x={})=>D.words[l+':'+w]={w,l,s:1,lv:1,tr:'anlam '+w,...x};
  W('not',full);W('note',full);W('mist',full);W('kok',full);
  W('noted',{of:l+':not'});W('mister',{...full,lem:l+':mist',sc:{t:2,ivl:9,due:5,reps:4,lapses:1,fac:2500,step:0}});W('ofsev',{of:l+':kok',lv:3});
  W('eksik',{sc:{t:2,ivl:12,due:7,reps:3,lapses:0,fac:2500,step:0},lv:3,ex:'Kendi cümlesi.'});W('degisen',{of:l+':kok'});W('elle',{nolink:1});W('kopuk',{of:l+':yokboyle'});W('bagli',{of:l+':kok'});W('zincir',{});W('kokcuk',{of:l+':zincir'});W('zincir2',{of:l+':kok'});
  D.words[l+':kok#1']={w:'kok',l,s:1,lv:1,of:l+':kok',sn:1,tr:'anlam'}}
 D.words['en:bosluk']={w:'bosluk',l:'en',s:1,lv:1,tr:'x',addAt:Date.now()};DV++;go('bak')});
const snap=()=>p.evaluate(()=>JSON.stringify(Object.fromEntries(Object.entries(D.words).map(([k,w])=>{const{of,lem,nolink,amod,stAt,addAt,lv,sc,...r}=w;return[k,r]}))));
const before=await snap(),links=()=>p.evaluate(()=>Object.fromEntries(Object.entries(D.words).filter(([k])=>!k.includes('#')).map(([k,w])=>[k,(w.of?'of>'+w.of:w.lem?'lem>'+w.lem:'')+(w.nolink?' n'+w.nolink:'')])));
assert(await p.evaluate(()=>lxTxt.send(true))>=1);
// güncel bağ listesi Drive'da (gzip)
const kf=[...F.values()].find(f=>/^kokler\.json/.test(f.name));assert(kf,'kokler dosyası');const K=JSON.parse(zlib.gunzipSync(kf.body).toString());assert.equal(K.format,'lexora-roots-v1');assert(!K.rows.some(r=>r[0].includes('#')));const row=K.rows.find(r=>r[0]==='de:noted');assert.deepEqual(row.slice(0,6),['de:noted','de:not',1,0,1,0]);assert.deepEqual(K.rows.find(r=>r[0]==='ru:mister').slice(1,3),['ru:mist',2]);
const inn=[...F.values()].find(f=>f.name==='Metni Tamamlananlar').id,put=(n,name,o)=>F.set(n,{id:n,name,parents:[inn],mimeType:'application/json',body:Buffer.from(JSON.stringify(o))});
const ops=[];for(const l of L)ops.push({k:l+':noted',from:l+':not',to:l+':note'},{k:l+':mister',from:l+':mist',to:''},{k:l+':ofsev',from:l+':kok',to:''},{k:l+':eksik',from:'',to:l+':kok'},{k:l+':degisen',from:l+':not',to:l+':note'},{k:l+':elle',from:'',to:l+':kok'},{k:l+':kopuk',from:l+':yokboyle',to:'',gone:1},{k:l+':degisen',from:l+':kok',to:'',gone:1},{k:l+':bagli',from:l+':kok',to:l+':noted'},{k:l+':zincir2',from:l+':kok',to:l+':yok'},{k:l+':kok#1',from:l+':kok',to:''},{k:l+':zincir',from:'',to:l+':eksik'},{k:l+':noted',from:l+':not',to:''});
put('k1','kok-20261223-1.json',{format:'lexora-root-fix-v1',ops});await p.evaluate(()=>lxTxt.take());
const A=await links();for(const l of L){assert.equal(A[l+':noted'],'of>'+l+':note',l);assert.equal(A[l+':mister'],' n2');assert.equal(A[l+':ofsev'],' n2');assert.equal(A[l+':eksik'],'lem>'+l+':kok');assert.equal(A[l+':degisen'],'of>'+l+':kok');assert.equal(A[l+':elle'],' n1');assert.equal(A[l+':kopuk'],' n2');assert.equal(A[l+':bagli'],'of>'+l+':kok');assert.equal(A[l+':zincir2'],'of>'+l+':kok')}
assert.equal(await snap(),before,'bağ dışında hiçbir alan değişmedi (resim, cümle, not, anlam)');
const st=await p.evaluate(()=>['en','de','ru'].map(l=>{const m=D.words[l+':mister'],e=D.words[l+':eksik'],o=D.words[l+':ofsev'];return[m.sc.ivl,m.sc.reps,isCard(m),e.sc.ivl,e.lv,isCard(e),o.lv,o.sc&&o.sc.t,isCard(o),isCard(D.words[l+':noted'])]}));for(const x of st)assert.deepEqual(x,[9,4,true,12,3,true,3,2,true,false]);
assert.match(await p.innerText('#lxTxtInfo'),/15 kök bağı düzeltildi\.(?!.*atlandı)/);assert.equal(await p.evaluate(()=>findLemma('en','mister')),null,'ayrılan kelime yeniden tahminle bağlanmaz');
// aynı dosya iki kez uygulanmaz; geri alma dosyası
assert.equal(await p.evaluate(()=>lxTxt.take()),0);await p.evaluate(()=>{D.words['en:kopuk'].lem='en:kok';delete D.words['en:kopuk'].nolink;DV++});
put('k2','kok-geri-al.json',{format:'lexora-root-fix-v1',undo:true});await p.evaluate(()=>lxTxt.take());const U=await links();
for(const l of L){assert.equal(U[l+':noted'],'of>'+l+':not');assert.equal(U[l+':mister'],'lem>'+l+':mist');assert.equal(U[l+':ofsev'],'of>'+l+':kok');assert.equal(U[l+':eksik'],'')}assert.equal(U['en:kopuk'],'lem>en:kok','sonradan elle değişen bağa dokunulmaz');assert.equal(U['de:kopuk'],'of>de:yokboyle');
assert.equal(await snap().then(x=>JSON.parse(x)['en:mister'].img),'a.jpg');
// v835: eşitleme sonrası döngü kutudaki dosyayı kendisi alır
put('k3','kok-3.json',{format:'lexora-root-fix-v1',ops:[{k:'ru:eksik',from:'',to:'ru:kok'}]});await p.evaluate(()=>lxAutoCycle());assert.equal((await links())['ru:eksik'],'lem>ru:kok');
// v836: kendi anlam kartları olan kelime atlanmaz; sıra önemsiz (kök henüz bağlıyken bekler, ayrılınca bağlanır); kökü sonradan gelen bağ kaybolmaz; "atlandı" yazmaz; düğmesiz alınır
await p.evaluate(()=>{for(const l of['en','de','ru']){const W=(w,x)=>D.words[l+':'+w]={w,l,s:1,lv:1,tr:'anlam '+w,...x};W('gehen',{of:l+':gang'});W('gang',{});W('geh',{});W('geht',{of:l+':geh'});W('ging',{of:l+':geht'});W('sonra',{});
 for(const i of[1,2])D.words[l+':geht#'+i]={w:'geht',l,s:1,lv:1,of:l+':geht',sn:i,tr:'a'+i}}DV++});
const o4=[];for(const l of L)o4.push({k:l+':geht',from:l+':geh',to:l+':gehen'},{k:l+':ging',from:l+':geht',to:l+':gehen'},{k:l+':gehen',from:l+':gang',to:''},{k:l+':sonra',from:'',to:l+':yenikok'});
put('k4','kok-4.json',{format:'lexora-root-fix-v1',ops:o4});await p.evaluate(()=>lxQuickTake());let Q=await links();for(const l of L){assert.equal(Q[l+':geht'],'of>'+l+':gehen');assert.equal(Q[l+':ging'],'of>'+l+':gehen');assert.equal(Q[l+':sonra'],'')}
assert.equal(await p.evaluate(()=>['en','de','ru'].every(l=>D.words[l+':geht#1'].of===l+':geht'&&D.words[l+':geht#2'].sn===2)),true);assert.match(await p.evaluate(()=>lxTxt.info()),/9 kök bağı düzeltildi\.(?!.*atlandı)/);
await p.evaluate(()=>{for(const l of['en','de','ru'])D.words[l+':yenikok']={w:'yenikok',l,s:1,lv:1,tr:'x'};DV++});put('k5','kok-5.json',{format:'lexora-root-fix-v1',ops:[]});await p.evaluate(()=>lxQuickTake());Q=await links();for(const l of L)assert.equal(Q[l+':sonra'],'lem>'+l+':yenikok');
// v842: kökten ayrılan kartta ipucu başka kelimenin ipucuyla birebir aynıysa kart metin denetimine girer; kendi ipucu olan ya da elle ayrılan girmez
const g2=await p.evaluate(async()=>{const W=(w,x)=>D.words['en:'+w]={w,l:'en',s:1,lv:1,tr:'anlam',en:'syn',...x};W('rub',{hint:'RUB → ovmak 🤲'});W('rubbly',{nolink:2,hint:'RUB → ovmak 🤲',pos:'Verb / Noun'});W('rapper',{nolink:2,hint:'💡 RAPPER → rapçi'});W('elleay',{nolink:1,hint:'RUB → ovmak 🤲'});DV++;const G=await lxTextGaps();return['rubbly','rapper','elleay'].map(w=>(G.get('en:'+w)||[]).filter(x=>/^Kök:/.test(x)).length)});assert.deepEqual(g2,[1,0,0]);
assert.deepEqual(er,[]);console.log('PASS root-fix-v834');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
