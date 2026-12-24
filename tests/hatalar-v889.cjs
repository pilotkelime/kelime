// v889: Hatalarım. Drive'daki gece dosyaları okunur (iki kez sayılmaz; tekrar eden hata "2. kez" olur); dile göre ayrı deste Anki modunda en üstte;
// her dosya "Hatalarım – <Dil>" kursunda ders olur, Türkçe ders metnine girmez (mavi kelime olmaz), Playlist'in "Hatalarım" listesine girer;
// ses telefonda üretilir (Türkçe → boşluk → doğru cümle ×2) ve altyazı zamanları gerçek sürelerden; dict kelimeleri sözlükte yoksa eklenir;
// gelecekteki dil (ElevenLabs yok) de aynı desteyi/dersi alır; S26 Ultra genişliklerinde taşma yok; Drive'a yazma yok.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'/opt/node-tools/node_modules/playwright');const assert=require('assert');
const it=(id,wrong,right,tr,dict,note)=>({id,wrong,right,tr,dict,note});
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});let writes=0;const F=new Map();
F.set('f1',{name:'lexora-hatalar-en-20261224.json',mt:'m1',body:{format:'lexora-hatalar-v1',l:'en',at:'2026-12-24T21:00:00Z',items:[it(1,'You were cut out.','You got cut off.','Sesin kesildi.',['cut off','cut out'],'"You were cut out" seni dışarıda bıraktılar demek.'),it(2,"I don't prefer to eat menemen.","I'd rather not eat menemen.",'Menemen yemesem daha iyi.',['would rather']),it(3,'I have not exact plan.',"I don't have an exact plan.",'Kesin bir planım yok.',['plan'])]}});
F.set('f2',{name:'lexora-hatalar-de-20261224.json',mt:'m1',body:{format:'lexora-hatalar-v1',l:'de',items:[it(1,'Ich bin gegangen nach Hause.','Ich bin nach Hause gegangen.','Eve gittim.',['nach Hause'])]}});
F.set('f3',{name:'lexora-hatalar-fr-20261224.json',mt:'m1',body:{format:'lexora-hatalar-v1',l:'fr',items:[it(1,'Je suis allé à maison.','Je suis rentré à la maison.','Eve döndüm.',[])]}});
F.set('zz',{name:'lexora-hatalar-notlar.txt',mt:'m1',body:{x:1}});
for(const W of[384,412]){const ctx=await b.newContext({viewport:{width:W,height:915},isMobile:true,hasTouch:true,serviceWorkers:'block'}),p=await ctx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,async r=>{const q=r.request(),u=new URL(q.url());if(!/googleapis\.com$/.test(u.host)||!/drive/.test(u.pathname))return r.abort();const H={'access-control-allow-origin':'*','access-control-allow-headers':'*'};
 if(q.method()!=='GET'){writes++;return r.fulfill({status:200,headers:H,contentType:'application/json',body:'{"id":"w"}'})}
 const js=o=>r.fulfill({status:200,headers:H,contentType:'application/json',body:JSON.stringify(o)}),fid=(u.pathname.split('/files/')[1]||'').split('/')[0],Q=u.searchParams.get('q')||'';
 if(fid){const f=F.get(fid);return f?js(f.body):r.fulfill({status:404,headers:H,body:'x'})}
 if(/name contains 'lexora-hatalar-'/.test(Q))return js({files:[...F].map(([id,f])=>({id,name:f.name,modifiedTime:f.mt}))});return js({files:[]})});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxHata);
const r0=await p.evaluate(async()=>{localStorage.setItem('lexora-gclient','t');const T=JSON.stringify({tok:'T',exp:Date.now()+3600e3,at:Date.now()});localStorage.setItem('lexora-gemtok',T);localStorage.setItem('lexora-gemouttok',T);
 // ElevenLabs yerine kısa sinüs WAV (ses üretimi telefonda)
 const tone=sec=>{const R=24000,n=Math.round(R*sec),dv=new DataView(new ArrayBuffer(44+n*2)),w=(x,s)=>{for(let i=0;i<s.length;i++)dv.setUint8(x+i,s.charCodeAt(i))};w(0,'RIFF');dv.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);dv.setUint32(24,R,true);dv.setUint32(28,R*2,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);w(36,'data');dv.setUint32(40,n*2,true);for(let i=0;i<n;i++)dv.setInt16(44+i*2,Math.sin(i/9)*8000,true);return new Blob([dv],{type:'audio/wav'})};
 window.__tts=[];window.ttsConfigured=()=>true;window.ttsEnabled=()=>true;window.ttsFetchBlob=async(t,l)=>{__tts.push([t,l]);return tone(/[ıİşŞğĞçÇöÖüÜ]/.test(t)||/Sesin|Menemen|Kesin|Eve/.test(t)?0.6:0.8)};
 D.words['en:plan']={w:'plan',l:'en',s:1,lv:3,tr:'plan',ex:'x'};DV++;
 D.lang='en';const e0=lxHata.rows('',true).html.includes('!h:en');lxHata.start('en');for(let i=0;i<60&&!document.querySelector('.hx-card');i++)await new Promise(r=>setTimeout(r,100));const e1=!!document.querySelector('.hx-card');lxHata.back&&lxHata.back();const n=Object.values(D.hatalar.items).length;await new Promise(r=>setTimeout(r,200));
 const TT=D.texts.filter(t=>t.src==="hatalar");return{n,e0,e1,h:JSON.parse(JSON.stringify(D.hatalar)),T:JSON.parse(JSON.stringify(TT)),C:D.courses.filter(c=>c.hx).map(c=>[c.l,c.n,c.id]),pl:JSON.parse(JSON.stringify(D.playlists||{})),cut:D.words['en:cut off'],cutout:D.words['en:cut out'],rather:D.words['en:would rather'],plan:D.words['en:plan'],nh:D.words['de:nach hause']}});
assert(r0.e0,'hiç hata yokken boş deste görünür');assert(r0.e1,'boş desteye dokununca Drive\'dan alıp kartı açar');assert.equal(r0.n,5,'3 en + 1 de + 1 fr: '+JSON.stringify(Object.keys(r0.h.items)));
assert.equal(r0.T.length,3,'her dosya bir ders');const en=r0.T.find(t=>t.l==='en');assert.equal(en.n,'My Mistakes · December 24');assert.equal(r0.T.find(t=>t.l==='de').n,'Meine Fehler · 24. Dezember');
assert(!/Sesin|Menemen|Kesin/.test(en.t),'Türkçe ders metnine girmez: '+en.t);assert.deepEqual(en.cues.map(c=>c.tr),['Sesin kesildi.','Menemen yemesem daha iyi.','Kesin bir planım yok.']);
assert.deepEqual(r0.C.map(c=>c[1]).sort(),['Hatalarım – Almanca','Hatalarım – FR','Hatalarım – İngilizce'].sort().map(x=>x.replace('FR',r0.C.find(c=>c[0]==='fr')[1].split('– ')[1])));
for(const l of['en','de','fr']){const z=(r0.pl[l].lists||[]).find(x=>x.id==='hx');assert(z&&z.ids.includes(r0.T.find(t=>t.l===l).id),l+' playlist listesi: '+JSON.stringify(r0.pl[l]))}
assert.equal(r0.cut.s,1);assert.equal(r0.cut.src,'hatalar');assert.equal(r0.cut.prep,1);assert.equal(r0.cutout.s,1);assert.equal(r0.rather.s,1);assert.equal(r0.nh.s,1);
assert.equal(r0.plan.lv,3,'sözlükte olan kelimeye dokunulmaz');assert(!r0.plan.src);
// Türkçe hiçbir derste mavi kelime olarak görünmez: ders metni yalnız hedef dil; kelime sayısı yalnız doğru cümlelerden
// ses: telefonda üretilir, gerçek sürelerden altyazı zamanı
const r1=await p.evaluate(async()=>{for(let i=0;i<40;i++){await new Promise(r=>setTimeout(r,250));const t=D.texts.find(t=>t.src==='hatalar'&&t.l==='en');if(t.au)break;if(i===0)lxHata.auQueue()}
 for(let i=0;i<40;i++){const a=D.texts.filter(t=>t.src==='hatalar'&&(t.l==='de'));if(a.every(t=>t.au))break;await new Promise(r=>setTimeout(r,250));lxHata.auQueue()}
 for(let i=0;i<20;i++){const t=D.texts.find(t=>t.src==='hatalar'&&t.l==='fr');if(t.hxNoAu)break;await new Promise(r=>setTimeout(r,250));lxHata.auQueue()}
 const T=D.texts.filter(t=>t.src==='hatalar'),en=T.find(t=>t.l==='en'),c=await caches.open('lexora-audio'),m=await c.match(en.au),bl=m&&await m.blob();return{T:JSON.parse(JSON.stringify(T)),sz:bl&&bl.size,ty:bl&&bl.type,tts:__tts.slice()}});
const en1=r1.T.find(t=>t.l==='en');assert(/__audio\/.+\.wav$/.test(en1.au)&&en1.auLocal===1,'ders sesi: '+en1.au+' '+en1.hxErr);assert(r1.sz>50000&&r1.ty==='audio/wav');assert(!en1.cueEst);
assert.equal(en1.cues.length,3);for(let i=0;i<3;i++){const c=en1.cues[i];assert(c.b>c.a&&(i===0||c.a>en1.cues[i-1].b),'zamanlar sıralı: '+JSON.stringify(en1.cues))}assert(en1.dur>=20,'süre '+en1.dur);
assert(r1.tts.some(x=>x[0]==='Sesin kesildi.')&&r1.tts.some(x=>x[0]==='You got cut off.'&&x[1]==='en'),JSON.stringify(r1.tts));assert(r1.T.find(t=>t.l==='de').au,'Almanca dersin de sesi var');assert.equal(r1.T.find(t=>t.l==='fr').hxNoAu,1,'ElevenLabs olmayan dil: ders yine var, sesi Playlist okur');
// ikinci tur: iki kez saymaz, ders iki kez olmaz; yeni gece aynı hata → 2. kez
const r2=await p.evaluate(async()=>lxHata.sync(true));assert.equal(r2,0);
F.set('f4',{name:'lexora-hatalar-en-20261225.json',mt:'m1',body:{format:'lexora-hatalar-v1',l:'en',items:[it(9,'You were cut out.','You got cut off!','Sesin kesildi.',[])]}});
const r3=await p.evaluate(async()=>{const n=await lxHata.sync(true);return{n,it:D.hatalar.items['en|you got cut off'],T:D.texts.filter(t=>t.src==='hatalar').length}});assert.equal(r3.n,1);assert.equal(r3.it.n,2);assert.equal(r3.it.rep,1);assert.equal(r3.T,4);
// Anki modu: Hatalarım desteleri en üstte, dile göre ayrı; çalışma ekranı
await p.evaluate(()=>{D.lang='en';tab='rev';draw();if(!document.getElementById('adlist'))revScreen()});await p.waitForTimeout(400);
const rows=await p.evaluate(()=>[...document.querySelectorAll('#adlist .ad-row')].slice(0,4).map(r=>[r.dataset.d,r.querySelector('.ad-name').textContent]));
assert.deepEqual(rows.slice(0,3).map(r=>r[0]),['!h:en','!h:de','!h:fr'],JSON.stringify(rows));assert.equal(rows[0][1],'Hatalarım – İngilizce');
if(process.env.SHOT)await p.screenshot({path:'/tmp/hx-deck-'+W+'.png'});const ov=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);assert(ov<=0,'deste ekranı taşmıyor '+ov);
await p.click('#adlist .ad-row[data-d="!h:en"]');await p.waitForSelector('.hx-rev .hx-q');
const q1=await p.textContent('.hx-q');assert.equal(q1,'Sesin kesildi.','tekrar eden hata önde');assert(/2\. kez/.test(await p.textContent('.hx-tag')));
await p.click('.hx-rev .show');await p.waitForSelector('.hx-a');assert.equal((await p.textContent('.hx-a')).trim(),'You got cut off!');
if(process.env.SHOT)await p.screenshot({path:'/tmp/hx-card-'+W+'.png'});const ov2=await p.evaluate(()=>{const c=document.querySelector('.hx-rev');return[document.documentElement.scrollWidth-innerWidth,[...c.querySelectorAll('.rbot button')].every(x=>x.getBoundingClientRect().right<=innerWidth+.5)]});assert(ov2[0]<=0&&ov2[1],'çalışma ekranı taşmıyor '+ov2);
await p.click('.hx-rev .rbot .a3');await p.waitForTimeout(200);const s=await p.evaluate(()=>D.hatalar.items['en|you got cut off'].sc);assert(s&&s.t>=1,'Anki zamanlaması '+JSON.stringify(s));
await p.click('.hx-rev .rback');await p.waitForSelector('#adlist');
// Playlist ekranı: Hatalarım listesi sekmesi
await p.evaluate(()=>{tab='lib';libSet('playlist')});await p.waitForTimeout(300);const tabs=await p.evaluate(()=>[...document.querySelectorAll('.pl-tabs button')].map(b=>b.textContent));assert(tabs.some(x=>/Hatalarım – İngilizce/.test(x)),JSON.stringify(tabs));
if(process.env.SHOT)await p.screenshot({path:'/tmp/hx-pl-'+W+'.png'});const ov3=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);assert(ov3<=0,'playlist ekranı taşmıyor '+ov3);
assert.deepEqual(er,[]);F.delete('f4');await ctx.close();console.log('ok',W)}
assert.equal(writes,0,'Drive’a hiç yazmaz');await b.close();console.log('PASS hatalar-v889')})().catch(e=>{console.error(e);process.exit(1)});
