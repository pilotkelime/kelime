// v1186–v1187 (L47): kelimelerinden sesli hikâye. Telefon zayıf kelimeleri ve açık My Mistakes cümlelerini günde bir kez "Metni Düzeltilecek"e yazar (hikaye-is-<dil>.json, tek dosya);
// gece görevinin yazdığı lexora-hikaye-<dil>-<tarih>.json ders olur: ad dersin dilinde ("My Words · 30 Dec", "Meine Wörter · 30. Dez."), metin yalnız hedef dil,
// Türkçe cümle çevirisi; telefonun sesiyle okunan metin dersi (ElevenLabs yok, v1187); NotebookLM sesi ayrı dinleme dersi; ★ özel "My Words" kursu (depoya gitmez), Eklediklerim'de görünür, Playlist'in "My Words" listesine girer; ses cümle cümle ElevenLabs ile,
// zamanlar gerçek sürelerden; aynı dosya iki kez ders olmaz, silinen ders geri gelmez; bozuk/kısa dosya ders olmaz. EN ve DE aynı.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'/opt/node-tools/node_modules/playwright');const assert=require('assert');
const EN=[['Tom finally decided to book a ticket to Lisbon.','Tom sonunda Lizbon’a bilet ayırtmaya karar verdi.'],['He had put it off for weeks, because the prices kept going up.','Fiyatlar sürekli arttığı için haftalarca ertelemişti.'],['On the plane, the pilot announced a short delay.','Uçakta pilot kısa bir gecikme duyurdu.',1],['Tom did not mind; he would rather wait than rush.','Tom aldırmadı; acele etmektense beklemeyi tercih ederdi.'],['When they landed, the sun was shining over the river bank.','İndiklerinde güneş nehir kıyısının üzerinde parlıyordu.'],['He walked along the old streets and felt completely at ease.','Eski sokaklarda yürüdü ve kendini tamamen rahat hissetti.'],['In the evening he called his daughter, but the line cut off twice.','Akşam kızını aradı ama hat iki kez kesildi.'],['She laughed and said that the signal in the mountains is always weak.','Kız güldü ve dağlarda sinyalin hep zayıf olduğunu söyledi.']];
const DE=[['Anna hat endlich eine Reise nach Wien gebucht.','Anna sonunda Viyana’ya bir yolculuk ayırttı.'],['Sie hatte es lange aufgeschoben, weil die Preise ständig gestiegen sind.','Fiyatlar sürekli arttığı için uzun süre ertelemişti.'],['Im Zug hat der Schaffner eine kurze Verspätung angekündigt.','Trende kondüktör kısa bir gecikme duyurdu.',1],['Anna war das egal, denn sie wartet lieber, als sich zu beeilen.','Anna’nın umurunda değildi, çünkü acele etmektense beklemeyi tercih eder.'],['Als sie ankam, schien die Sonne über dem Fluss.','Vardığında güneş nehrin üzerinde parlıyordu.'],['Sie ist durch die alten Gassen gegangen und war ganz entspannt.','Eski sokaklarda yürüdü ve tamamen rahattı.'],['Am Abend hat sie ihre Tochter angerufen, aber die Verbindung ist zweimal abgebrochen.','Akşam kızını aradı ama bağlantı iki kez koptu.']];
const S=a=>a.map(([t,tr,p])=>p?{t,tr,p:1}:{t,tr});
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const F=new Map();
F.set('h1',{name:'lexora-hikaye-en-20261230.json',body:{format:'lexora-hikaye-v1',l:'en',at:'2026-12-30T00:10:00Z',title:'A trip to Lisbon',s:S(EN),words:['book','put off']}});
F.set('h2',{name:'lexora-hikaye-de-20261230.json',body:{format:'lexora-hikaye-v1',l:'de',at:'2026-12-30T00:10:00Z',s:S(DE)}});
F.set('h3',{name:'lexora-hikaye-en-20261229.json',body:{format:'lexora-hikaye-v1',l:'en',s:[{t:'Too short.',tr:'Çok kısa.'}]}});
const WAV=()=>{const R=8000,n=R*2,b=Buffer.alloc(44+n*2);b.write('RIFF',0);b.writeUInt32LE(36+n*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(R,24);b.writeUInt32LE(R*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);for(let i=0;i<n;i++)b.writeInt16LE(Math.round(Math.sin(i/5)*6000),44+i*2);return b};
const AU=new Map([['a1',{name:'My Words Lisbon trip.wav',mimeType:'audio/wav',parent:'INN',createdTime:'2099-01-01T00:00:00Z'}],['a2',{name:'lexora-hikaye-de-20261230.wav',mimeType:'audio/wav',parent:'X',createdTime:'2099-01-01T00:00:00Z'}]]);
F.set('h4',{name:'lexora-hikaye-en-20261228.json',body:{format:'lexora-hatalar-v1',l:'en',items:[]}});
for(const W of[360,412]){const ctx=await b.newContext({viewport:{width:W,height:915},isMobile:true,hasTouch:true,serviceWorkers:'block'}),p=await ctx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,async r=>{const q=r.request(),u=new URL(q.url());if(!/googleapis\.com$/.test(u.host)||!/drive/.test(u.pathname))return r.abort();const H={'access-control-allow-origin':'*','access-control-allow-headers':'*'};
 if(q.method()!=='GET')return r.fulfill({status:500,headers:H,body:'no writes here'});
 const js=o=>r.fulfill({status:200,headers:H,contentType:'application/json',body:JSON.stringify(o)}),fid=(u.pathname.split('/files/')[1]||'').split('/')[0],Q=u.searchParams.get('q')||'';
 if(fid){if(AU.has(fid))return r.fulfill({status:200,headers:H,contentType:'audio/wav',body:WAV()});const f=F.get(fid);return f?js(f.body):r.fulfill({status:404,headers:H,body:'x'})}
 if(/in parents/.test(Q)){const m=/'([^']+)' in parents/.exec(Q);return js({files:[...AU].filter(([,a])=>a.parent===m[1]).map(([id,a])=>({id,name:a.name,mimeType:a.mimeType,createdTime:a.createdTime,size:'40000'}))})}
 if(/mimeType contains 'audio\/'/.test(Q))return js({files:[...AU].filter(([,a])=>/lexora-hikaye-/.test(a.name)).map(([id,a])=>({id,name:a.name,mimeType:a.mimeType,createdTime:a.createdTime,size:'40000'}))});
 if(/name contains 'lexora-hikaye-'/.test(Q))return js({files:[...F].map(([id,f])=>({id,name:f.name,modifiedTime:'m1'}))});return js({files:[]})});
await p.addInitScript(()=>Object.defineProperty(navigator,'onLine',{get:()=>true}));await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxHikaye&&window.lxHata);
const r=await p.evaluate(async()=>{const tone=sec=>{const R=24000,n=Math.round(R*sec),dv=new DataView(new ArrayBuffer(44+n*2)),w=(x,s)=>{for(let i=0;i<s.length;i++)dv.setUint8(x+i,s.charCodeAt(i))};w(0,'RIFF');dv.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);dv.setUint32(24,R,true);dv.setUint32(28,R*2,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);w(36,'data');dv.setUint32(40,n*2,true);for(let i=0;i<n;i++)dv.setInt16(44+i*2,Math.sin(i/9)*8000,true);return new Blob([dv],{type:'audio/wav'})};
 window.__tts=[];window.ttsConfigured=()=>true;window.ttsEnabled=()=>true;window.ttsFetchBlob=async(t,l)=>{__tts.push([t,l]);return tone(0.5)};window.lxDriveRoTok=async()=>'T';
 const up=[];lxDrv.ftok=async()=>'T';lxDrvTx.dirs=async()=>({out:'OUT',inn:'INN'});lxDrvTx.outPut=async(t,dir,tag,name,blob,type)=>{up.push({dir,tag,name,type,j:JSON.parse(await blob.text())});return{id:'x'}};
 const now=Date.now();for(const[l,w,tr,sc,add]of[['en','postpone','ertelemek',{lapses:3,t:3},1],['en','rush','acele etmek',{lapses:1},2],['en','book','ayırtmak, rezervasyon yapmak / kitap',{t:0},now],['en','delay','gecikme',{t:0},now-5],['en','shine','parlamak',{t:0},now-9],['en','weak','zayıf',{t:0},now-11],
  ['de','aufschieben','ertelemek',{lapses:2},1],['de','Verspätung','gecikme',{t:0},now],['de','buchen','ayırtmak',{t:0},now-3],['de','Gasse','sokak',{t:0},now-4],['de','ankündigen','duyurmak',{t:0},now-6]])D.words[l+':'+w]={w,l,s:1,lv:2,tr,sc,addAt:add};
 D.words['en:known']={w:'known',l:'en',s:2,tr:'bilinen',sc:{lapses:9}};
 D.hatalar=D.hatalar||{v:1,items:{},seen:{}};D.hatalar.items['en:1']={l:'en',w:'You were cut out.',r:'You got cut off.',tr:'Sesin kesildi.',at:1};
 const n1=await lxHikaye.out(true),U1=JSON.parse(JSON.stringify(up)),n2=await lxHikaye.out(false);
 const s1=await lxHikaye.sync(true),T1=D.texts.filter(t=>t.src==='hikaye'&&!t.hkPod).map(t=>JSON.parse(JSON.stringify(t)));
 const s2=await lxHikaye.sync(true);const cnt2=D.texts.filter(t=>t.src==='hikaye'&&!t.hkPod).length;
 // silinen ders geri gelmez (yeni cihaz kimliği de dosyadan)
 const de=D.texts.findIndex(t=>t.src==='hikaye'&&!t.hkPod&&t.l==='de');D.texts.splice(de,1);lxHikaye._S().seen={};const s3=await lxHikaye.sync(true);const cnt3=D.texts.filter(t=>t.src==='hikaye'&&!t.hkPod).length;
 // NotebookLM sesi: adı tarihli dosya o derse, adı serbest dosya Metni Tamamlananlar'dan son hikâyeye
 const K=D.texts.filter(t=>t.src==='hikaye'&&!t.hkPod).map(t=>({id:t.id,kind:lxLesKind(t),au:!!t.au,cueEst:!!t.cueEst}));
 const p0=D.texts.filter(t=>t.hkPod).length;lxHikaye._S().inn='INN';const s4=await lxHikaye.sync(true);const s5=await lxHikaye.sync(true);
 const P=D.texts.filter(t=>t.hkPod).map(t=>({id:t.id,n:t.n,of:t.hkPodOf,au:!!t.au,dur:t.dur,c:t.c,kind:lxLesKind(t),cues:(t.cues||[]).length,has:0}));for(const x of P)x.has=await lxAuHas(D.texts.find(t=>t.id===x.id).au);
 // öbür cihaz: ses önbellekte yoksa yeniden indirilir
 const pe=D.texts.find(t=>t.hkPod);await (await caches.open('lexora-audio')).delete(pe.au);pe.hkLast=0;await lxHikaye.auQueue();const re=await lxAuHas(pe.au);
 const A={K,p0,s4,s5,P,re};
 const C=D.courses.filter(c=>c.hk).map(c=>({l:c.l,n:c.n,priv:c.priv}));const PL={};for(const l of['en','de']){const pl=(D.playlists||{})[l],z=pl&&pl.lists&&pl.lists.find(x=>x.id==='hk');PL[l]=z?{n:z.n,ids:z.ids.slice()}:null}
 return{n1,U1,n2,s1,s2,cnt2,s3,cnt3,T1,A,C,PL,tts:__tts.slice()}});
assert.strictEqual(r.n1,2,'iki dil için girdi yazıldı');assert.strictEqual(r.n2,0,'aynı gün ikinci kez yazılmaz');
const ue=r.U1.find(u=>u.name==='hikaye-is-en.json'),ud=r.U1.find(u=>u.name==='hikaye-is-de.json');assert(ue&&ud,'dosya adları');assert.strictEqual(ue.dir,'OUT');assert.strictEqual(ue.tag,'hken','tek dosya, üzerine yazılır');
assert.strictEqual(ue.j.format,'lexora-hikaye-is-v1');assert.strictEqual(ue.j.l,'en');assert.deepStrictEqual(ue.j.words.slice(0,2).map(x=>x.w),['postpone','rush'],'zayıflar önce, en zayıf başta');
assert(ue.j.words.some(x=>x.w==='book'&&x.tr==='ayırtmak'),'az zayıf varsa son eklenenler, tek anlam');assert(!ue.j.words.some(x=>x.w==='known'),'bilinen kelime gitmez');assert.deepStrictEqual(ue.j.mm,['You got cut off.'],'açık My Mistakes cümlesi');
assert.strictEqual(ud.j.words[0].w,'aufschieben');assert(typeof ue.j.lv==='string');
assert.strictEqual(r.s1,4,'iki hikâye ve iki NotebookLM sesi ders oldu; kısa ve biçimi yanlış dosya ders olmadı');assert.strictEqual(r.s2,0);assert.strictEqual(r.cnt2,2,'iki kez ders olmaz');assert.strictEqual(r.s3,0);assert.strictEqual(r.cnt3,1,'silinen ders geri gelmez');
const te=r.T1.find(t=>t.l==='en'),td=r.T1.find(t=>t.l==='de');assert.strictEqual(te.n,'My Words · 30 Dec');assert.strictEqual(td.n,'Meine Wörter · 30. Dez.');assert.strictEqual(te.id,'hk-en-20261230');
for(const[t,A0]of[[te,EN],[td,DE]]){assert(!/[ıİşŞğĞ]/.test(t.t),'ders metninde Türkçe yok');assert.strictEqual(t.cues.length,A0.length);assert.strictEqual(t.cues[1].tr,A0[1][1],'cümle çevirisi gece dosyasından');
 assert(t.t.includes('\n\n'),'paragraf');assert(Object.keys(t.trs||{}).length>=A0.length-1,'okuma modunda da çeviri');assert.strictEqual(t.c,'c-hk-'+t.l)}
assert.deepStrictEqual(r.C.sort((a,b)=>a.l<b.l?-1:1),[{l:'de',n:'Meine Wörter',priv:1},{l:'en',n:'My Words',priv:1}]);assert.strictEqual(r.PL.en.n,'My Words');assert(r.PL.en.ids.includes('hk-en-20261230'),'Playlist listesi');assert(r.PL.de.ids.includes('hk-de-20261230'));assert(r.PL.en.ids.includes('hk-en-20261230-nlm'),'NotebookLM sesi Playlist listesinde');
for(const k of r.A.K){assert.strictEqual(k.kind,'text','telefonun sesiyle okunan metin dersi');assert(!k.au,'ElevenLabs sesi yok')}assert.strictEqual(r.tts.length,0,'ElevenLabs çağrılmadı');
assert.strictEqual(r.A.p0,2,'iki NotebookLM sesi ders oldu');assert.strictEqual(r.A.s4,0,'ikinci kez olmaz');assert.strictEqual(r.A.s5,0);
const pd=r.A.P.find(x=>x.of==='hk-de-20261230'),pn=r.A.P.find(x=>x.of==='hk-en-20261230');assert(pd&&pn,'adı tarihli dosya kendi dersine, serbest adlı dosya son hikâyeye');
assert.strictEqual(pn.n,'My Words · 30 Dec · NotebookLM');assert(pn.au&&pn.has&&pn.dur>=1,'ses cihazda saklı');assert.strictEqual(pn.c,'c-hk-en');assert.strictEqual(pn.cues,0,'tahmini zaman yok');assert(r.A.re,'öbür cihaz sesi yeniden indirir');
// Eklediklerim
await p.evaluate(()=>{D.lang='en';tab='lib';libSet('mine')});await p.waitForTimeout(400);const ek=await p.evaluate(()=>{const v=document.getElementById('v'),tx=v?v.innerText:'';return{has:tx.includes('My Words · 30 Dec'),ov:document.documentElement.scrollWidth>innerWidth+1}});
assert(ek.has,'Eklediklerim sekmesinde');assert(!ek.ov,'taşma yok');
const src=require('fs').readFileSync(__dirname+'/../gemdrive.js','utf8');assert(/!c\.hk\/\* v1186/.test(src),'depoya gitmez');
assert.deepStrictEqual(er,[],'sayfa hatası yok');await ctx.close()}
await b.close();console.log('OK hikaye-v1186')})().catch(e=>{console.error(e);process.exit(1)});
