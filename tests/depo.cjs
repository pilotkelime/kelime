// v792: Keşfet / Ders Deposu (sahte Drive). Katalog okunur, raflar çıkar; ders açılınca yalnız o kursun BAYT ARALIĞI okunur ve yalnız o ders eklenir;
// "Kursun tamamını ekle" kalanı ekler; Drive'a HİÇ yazma isteği gitmez; ikinci açılış önbellekten; Range desteklenmezse de doğru kurs çıkar.
const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await(await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.depoScreen&&window.depoDebug);
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));await depoDebug.wipe();
 const mkL=(id,n,au)=>({n,lqid:id,pos:id,au:au?'https://s3.amazonaws.com/media.lingq.com/'+id+'.mp3':'',dur:60,lvl:'Beginner 1',tags:[],sents:[[n,''],['Ute: Hallo, schöne Grüße 👋','Ute: Merhaba, iyi günler.'],['Ich heiße Ute.','Benim adım Ute.']],ts:[[0,0.81],[0.81,4.86],[4.86,7]]});
 const cs=[{l:'de',n:'Anfänger ohne Vorkenntnisse',lqid:1001,src:'lingq-lib',lvl:'Beginner 1',cat:'LingQ Guided',lessons:[mkL(1,'Wie heißt du...?',1),mkL(2,'Woher kommst du?',1),mkL(3,'Was machst du?',1)]},{l:'de',n:'Tagesschau Nachrichten',lqid:1002,lvl:'Intermediate 2',cat:'',lessons:[mkL(11,'Nachrichten 1',1),mkL(12,'Nachrichten 2',0)]},{l:'en',n:'English Stories',lqid:1003,lvl:'Beginner 2',cat:'',lessons:[mkL(21,'A story',1)]}];
 const enc=new TextEncoder(),head='{"kind":"kelime-dersleri","courses":[';let txt=head;const kat=[];const cats=['Temel Kurslar','Haber','Kitaplar'],lv=[1,4,2];
 cs.forEach((C,i)=>{if(i)txt+=',';const o=enc.encode(txt).length,s=JSON.stringify(C);txt+=s;kat.push({k:C.l+':'+C.lqid,l:C.l,n:C.n,lqid:C.lqid,lvl:lv[i],cat:cats[i],cover:'',desc:'',nl:C.lessons.length,na:1,lk:9-i,p:'PACK',o,z:enc.encode(s).length,les:C.lessons.map(x=>[x.lqid,x.n,60,x.au?1:0])})});txt+=']}';const bytes=enc.encode(txt),KAT=JSON.stringify({v:2,at:1,courses:kat});
 const calls=[];let range=true;const real=window.fetch;window.fetch=async(u,o)=>{u=String(u);if(!/googleapis\.com/.test(u))return real(u,o);const m=(o&&o.method)||'GET',rg=o&&o.headers&&o.headers.Range;calls.push(m+' '+u.split('/v3/')[1].slice(0,14)+(rg?' '+rg:''));
  if(/files\/PACK/.test(u)){if(rg&&range){const [a,z]=rg.slice(6).split('-').map(Number);return new Response(bytes.slice(a,z+1),{status:206})}return new Response(bytes,{status:200})}
  if(/files\/KAT/.test(u))return new Response(KAT,{status:200});return new Response(JSON.stringify({files:[{id:'KAT',modifiedTime:'t1'}]}),{status:200})};
 localStorage.setItem('lexora-gclient','test');localStorage.setItem('lexora-gemtok',JSON.stringify({tok:'T',exp:Date.now()+3600e3}));
 D.lang='de';const n0=D.texts.length;go('depo');await W(900);
 const secs=[...document.querySelectorAll('.kf-sec h3')].map(e=>e.textContent.replace(/\s+/g,' ').trim()),cards=document.querySelectorAll('.kf-card').length,stat=document.getElementById('depoStat').textContent,over=document.documentElement.scrollWidth>innerWidth;
 depoSet('q','nachrichten');await W(150);const found=[...document.querySelectorAll('.kf-grid .kf-card b')].map(e=>e.textContent);depoSet('q','');
 depoCourse('de:1001');await W(200);const les=document.querySelectorAll('.depo-l').length,allBtn=document.querySelector('.depo-all').textContent;
 const nP=D.texts.length;await depoLesson('de:1001',2);await W(300);const prev={n:D.texts.length-nP,tx:document.querySelector('.dp-tx').textContent,st:document.querySelectorAll('.dp-st span').length,au:!!document.querySelector('.dp-au'),btn:[...document.querySelectorAll('.dp-act button')].map(b=>b.textContent)};
 await depoAdd('de:1001',2,1);await W(900);const n1=D.texts.length,x=D.texts.find(t=>t.lqid===2),cur1=D.texts[cur]&&D.texts[cur].lqid;
 go('depo');await W(300);const got=(document.querySelector('.kf-cv em')||{}).textContent;await depoAdd('de:1001');await W(500);const n2=D.texts.length;
 const packReads=calls.filter(c=>/PACK/.test(c));
 // önbellekten açılış: katalog yeniden inmez
 depoDebug.reset();const c0=calls.length;go('depo');await W(700);const again=calls.slice(c0),cards2=document.querySelectorAll('.kf-card').length;
 range=false;depoDebug.reset();await depoDebug.loadIndex(false);await depoAdd('de:1002');await W(400);const n3=D.texts.length;
 return{prev,n:[n1-n0,n2-n1,n3-n2],secs,cards,stat,over,found,les,allBtn,cues:x.cues.map(q=>q.a),t1:x.cues[1].t,est:x.cueEst,cur1,got,packReads,z:kat[0].z,o:kat[0].o,again,cards2,methods:[...new Set(calls.map(c=>c.split(' ')[0]))],cat:D.courses.find(c=>c.lqid===1001).cat}});
assert.deepStrictEqual(r.secs,['Temel Kurslar 1','Haber 1']);assert.strictEqual(r.cards,2);assert(/2 kurs · 5 ders/.test(r.stat),r.stat);assert(!r.over);assert.deepStrictEqual(r.found,['Tagesschau Nachrichten']);assert.strictEqual(r.les,3);assert(/\(3 ders\)/.test(r.allBtn));
assert.strictEqual(r.prev.n,0,'önizleme hiçbir şey eklemez');assert(/schöne Grüße/.test(r.prev.tx)&&/Merhaba/.test(r.prev.tx));assert.strictEqual(r.prev.st,4);assert(r.prev.au);assert.deepStrictEqual(r.prev.btn,['Dersi ekle ve aç','Kursu ekle (3 ders)']);
assert.deepStrictEqual(r.n,[1,2,2],'tek ders, kalan kurs, Range desteklenmeyen yanıt');assert.deepStrictEqual(r.cues,[0,0.81,4.86]);assert.strictEqual(r.t1,'Ute: Hallo, schöne Grüße 👋');assert.strictEqual(r.est,undefined);assert.strictEqual(r.cur1,2);assert.strictEqual(r.got,'1/3');
assert.deepStrictEqual(r.packReads,['GET files/PACK?alt bytes='+r.o+'-'+(r.o+r.z-1)],'yalnız o kursun baytları, bir kez');assert(!r.again.some(c=>/KAT/.test(c)),'katalog önbellekten');assert.strictEqual(r.cards2,2);
assert.deepStrictEqual(r.methods,['GET'],'Drive’a yazma isteği yok');assert.strictEqual(r.cat,'Temel Kurslar');assert(!errs.length,errs.join());console.log('OK depo');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
