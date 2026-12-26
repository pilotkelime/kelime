// v986 (Pilot 26.12 ekran görüntüsü: 'Chr|stmas', 'I don|t', cümleler yapışık, başlık iki kez): gerçek 24 ve 25 Aralık dosyalarıyla.
// Aynı cümleler yeni sırayla (aynı uzunluk) gelince okuyucu eski cümle sınırlarıyla kesmez; her hata kendi satırında; başlık tek; dict {w,tr} anlamı öne ekler.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'/opt/node-tools/node_modules/playwright');const fs=require('fs'),assert=require('assert');
const F=new Map([['a',{name:'lexora-hatalar-en-20261224.json',body:JSON.parse(fs.readFileSync(__dirname+'/fixtures/hatalar-en-20261224.json'))}],['b',{name:'lexora-hatalar-en-20261225.json',body:JSON.parse(fs.readFileSync(__dirname+'/fixtures/hatalar-en-20261225.json'))}]]);
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const ctx=await b.newContext({viewport:{width:412,height:915},deviceScaleFactor:2,isMobile:true,hasTouch:true,serviceWorkers:'block'}),p=await ctx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,async r=>{const q=r.request(),u=new URL(q.url());if(!/googleapis\.com$/.test(u.host)||!/drive/.test(u.pathname))return r.abort();const H={'access-control-allow-origin':'*','access-control-allow-headers':'*'};const js=o=>r.fulfill({status:200,headers:H,contentType:'application/json',body:JSON.stringify(o)}),fid=(u.pathname.split('/files/')[1]||'').split('/')[0],Q=u.searchParams.get('q')||'';
 if(q.method()!=='GET')return js({id:'w'});if(fid){const f=F.get(fid);return f?js(f.body):r.fulfill({status:404,headers:H,body:'x'})}if(/lexora-hatalar-/.test(Q))return js({files:[...F].map(([id,f])=>({id,name:f.name,modifiedTime:f.mt||'m'}))});return js({files:[]})});
await p.addInitScript(()=>Object.defineProperty(navigator,'onLine',{get:()=>true}));await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxHata);
await p.evaluate(async()=>{localStorage.setItem('lexora-gclient','t');const T=JSON.stringify({tok:'T',exp:Date.now()+3600e3,at:Date.now()});localStorage.setItem('lexora-gemtok',T);localStorage.setItem('lexora-gemouttok',T);
 window.ttsConfigured=()=>false;window.ttsEnabled=()=>false;D.lang='en';await lxHata.sync(true);
 D.readerPrefs={...(D.readerPrefs||{}),gloss:'all',font:'serif',size:24,pageFlow:'flow',weight:'bold'};try{applyReaderPrefs()}catch(e){}});
const check=async tag=>{await p.evaluate(()=>{const i=D.texts.findIndex(t=>t.src==='hatalar'&&t.l==='en');openL(i,true)});await p.waitForTimeout(1500);
 const r=await p.evaluate(async()=>{const t=D.texts.find(t=>t.src==='hatalar'&&t.l==='en'),S=new Set(t.t.split('\n'));const out=[];let pg=0;for(let k=0;k<6;k++){document.querySelectorAll('#txt .ss').forEach(e=>out.push(e.textContent.trim()));const nb=document.querySelector('.pgnav').children[2];if(/Bitir/.test(nb.textContent))break;turn(1);await new Promise(r=>setTimeout(r,300))}
  const lb=document.querySelectorAll('#txt .rdlb').length;return{bad:out.filter(x=>!S.has(x)),n:out.length,N:S.size,title:document.querySelector('.rdt').textContent,first:t.t.split('\n')[0]}});
 if(process.env.V)console.log(tag,JSON.stringify(r));return r};
const r1=await check('A');assert.deepEqual(r1.bad,[]);assert.equal(r1.title,'My Mistakes','başlık bir kez');
// aynı cümleler, yeni sıra (aynı uzunluk): ortadaki bir hata tekrar etti → en üste çıkar
await p.evaluate(()=>{tab='lib';draw();const it=D.hatalar.items["en|i'll be his playmate"];it.n=2;it.weak=1;lxHata.migrate&&lxHata.migrate()});await p.waitForTimeout(400);
const L=await p.evaluate(()=>D.texts.find(t=>t.src==='hatalar'&&t.l==='en').t.split('\n')[0]);
const r2=await check('B');assert.deepEqual(r2.bad,[]);
if(process.env.SHOT)await p.screenshot({path:'/tmp/hx-v986.png'});const lines=await p.evaluate(()=>[document.querySelectorAll('#txt .ss').length,document.querySelectorAll('#txt .rdlb').length]);assert.equal(lines[1],lines[0]-1,'akış ayarı ne olursa olsun her hata cümlesi kendi satırında '+lines);
// sesi kesilmek anlamı
const w=await p.evaluate(async()=>{D.words['en:cut out'].tr='kesip çıkarmak';D.words['en:cut out'].src='hatalar';await new Promise(r=>setTimeout(r,10));return D.words['en:cut out']});
for(const k of['a','b']){const j=JSON.parse(JSON.stringify(F.get(k).body));for(const x of j.items)if(x.dict)x.dict=x.dict.map(d=>d==='cut out'||d==='cut off'?{w:d,tr:'sesi kesilmek'}:d);F.get(k).body=j;F.get(k).mt='m2'}
const w2=await p.evaluate(async()=>{await lxHata.sync(true);return[D.words['en:cut out'].tr,D.words['en:cut off'].tr,D.words['en:cut off'].src,Object.values(D.hatalar.items).filter(i=>i.l==='en').map(i=>i.n).join(',')]});
// başka cihazdan eşitleme: metin aynı uzunlukta, sıra farklı, önbellek temizlenmeden gelir
await p.evaluate(()=>{const t=D.texts.find(t=>t.src==='hatalar'&&t.l==='en'),a=t.t.split('\n');t.t=a.slice(12).concat(a.slice(0,12)).join('\n')});
const rD=await check('D');assert.deepEqual(rD.bad,[],'eşitlemeyle gelen yeni sıra eski cümle sınırlarıyla kesilmez');
assert.equal(w2[0],'sesi kesilmek / kesip çıkarmak','cümledeki anlam öne eklenir, eski anlam silinmez');assert.equal(w2[1],'sesi kesilmek');assert(!/2/.test(w2[3].replace(/^([^2]*2[^2]*)$/,'')),'dosya yeniden okununca hata iki kez sayılmaz');
// kendi kelimene (Hatalarım eklemedi) anlam eklenmez
{const j=JSON.parse(JSON.stringify(F.get('b').body));for(const x of j.items)if(x.dict)x.dict=x.dict.map(d=>d==='help with'?{w:d,tr:'yardım etmek'}:d);F.get('b').body=j;F.get('b').mt='m3'}
const own=await p.evaluate(async()=>{const w=D.words['en:help with'];w.src='lingq';w.tr='konusunda yardım etmek (deneme)';await lxHata.sync(true);return D.words['en:help with'].tr});assert.equal(own,'konusunda yardım etmek (deneme)','kendi kelimene anlam eklenmez');
// v987 (Pilot 26.12 telefonu: library.js:354 'reading 0', boş sayfa): ders açıkken eşitleme düzeni sıfırlar, geri çevirince sayfa -1 kaydolur; ders bir daha açılmaz olur
await check('E0');await p.evaluate(()=>{LAY=null;turn(-1)});await p.waitForTimeout(800);
const e1=await p.evaluate(()=>{const t=D.texts.find(t=>t.src==='hatalar'&&t.l==='en');return t.pg});assert(!(e1<0),'sayfa eksiye düşmez '+e1);
await p.evaluate(()=>{const t=D.texts.find(t=>t.src==='hatalar'&&t.l==='en');t.pg=-3;t.po=null});const rE=await check('E');assert.deepEqual(rE.bad,[]);assert(rE.n>0,'eksi sayfayla kaydedilmiş ders yine açılır');
assert.deepEqual(er,[]);console.log('PASS hatalar-v986');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
