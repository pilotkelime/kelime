// v787: Ders Deposu (sahte Drive). Paket kurs kurs depoya yazılır; ekranda kurs listesi; tek ders eklenince yalnız o ders cihaza iner ve açılır
// (LingQ'nun cümle zamanlarıyla); "Kursun tamamını ekle" kalanları ekler; ikinci kurulum hiçbir şey yüklemez.
const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await(await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.depoScreen&&window.depoDebug);
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));
 // sahte Drive
 const F=new Map();let seq=0;const calls=[];const real=window.fetch;const J=x=>new Response(JSON.stringify(x),{status:200,headers:{'content-type':'application/json'}});
 window.fetch=async(u,o)=>{u=String(u);if(!/googleapis\.com/.test(u))return real(u,o);const m=(o&&o.method)||'GET',d=decodeURIComponent(u);calls.push(m+' '+d.slice(30,110));
  if(m==='GET'&&/alt=media/.test(u)){const id=/files\/([^?]+)/.exec(u)[1];return new Response(F.get(id).body,{status:200})}
  if(m==='GET'&&/mimeType='application\/vnd.google-apps.folder'/.test(d)){const f=[...F.values()].filter(x=>x.folder);return J({files:f.map(x=>({id:x.id,name:x.name}))})}
  if(m==='GET'&&/in parents/.test(d)){const pid=/'([^']+)' in parents/.exec(d)[1];return J({files:[...F.values()].filter(x=>x.parent===pid).map(x=>({id:x.id,name:x.name,modifiedTime:x.mt,size:String(x.body.length)}))})}
  if(m==='POST'&&/upload/.test(u)){const body=String(o.body),meta=JSON.parse(/\r\n\r\n(\{.*?\})\r\n--/s.exec(body)[1]),content=body.split('Content-Type: application/json\r\n\r\n')[1].replace(/\r\n--lexdepo\d+--$/,'');const id='f'+(++seq);F.set(id,{id,name:meta.name,parent:meta.parents[0],body:content,mt:'t'+seq});return J({id})}
  if(m==='POST'){const meta=JSON.parse(o.body),id='d'+(++seq);F.set(id,{id,name:meta.name,folder:true,body:''});return J({id})}
  if(m==='PATCH'){const id=/files\/([^?]+)/.exec(u)[1];const x=F.get(id);x.body=String(o.body);x.mt='t'+(++seq);return J({id})}
  return new Response('',{status:404})};
 localStorage.setItem('lexora-gclient','test');localStorage.setItem('lexora-depotok',JSON.stringify({tok:'T',exp:Date.now()+3600e3}));localStorage.setItem('lexora-depo-on','1');
 const mkL=(id,n,au)=>({n,lqid:id,pos:id,au:au?'https://s3.amazonaws.com/media.lingq.com/'+id+'.mp3':'',dur:60,lvl:'Beginner 1',tags:[],sents:[[n,''],['Ute: Hallo, guten Tag.','Ute: Merhaba, iyi günler.'],['Ich heiße Ute.','Benim adım Ute.']],ts:[[0,0.81],[0.81,4.86],[4.86,7]]});
 const pack={kind:'kelime-dersleri',v:2,from:'lingq',at:1,courses:[
  {l:'de',n:'Anfänger ohne Vorkenntnisse',lqid:1001,src:'lingq-lib',lvl:'Beginner 1',cover:'',desc:'Erste Schritte',cat:'LingQ Guided',lessons:[mkL(1,'Wie heißt du...?',1),mkL(2,'Woher kommst du?',1),mkL(3,'Was machst du?',1)]},
  {l:'de',n:'Tagesschau Nachrichten',lqid:1002,src:'lingq-lib',lvl:'Intermediate 2',cover:'',desc:'',cat:'',tags:['news'],lessons:[mkL(11,'Nachrichten 1',1),mkL(12,'Nachrichten 2',0)]},
  {l:'en',n:'English Stories',lqid:1003,src:'lingq-lib',lvl:'Beginner 2',cat:'',tags:['books'],lessons:[mkL(21,'A story',1)]}]};
 const b1=await depoDebug.ingest([pack]),up1=calls.filter(c=>/^(POST|PATCH)/.test(c)).length,b2=await depoDebug.ingest([pack]),up2=calls.filter(c=>/^(POST|PATCH)/.test(c)).length-up1;
 const idxFile=[...F.values()].find(x=>x.name==='depo-index.json'),idx=JSON.parse(idxFile.body);
 D.lang='de';const n0=D.texts.length;go('depo');await W(900);
 const rails=document.querySelectorAll('.kf-rail').length,secs=[...document.querySelectorAll('.kf-sec h3')].map(e=>e.textContent.replace(/\s+/g,' ').trim()),rows=[...document.querySelectorAll('.kf-card')].map(e=>e.textContent.replace(/\s+/g,' ').trim()),stat=document.getElementById('depoStat').textContent;
 const over=document.documentElement.scrollWidth>innerWidth;
 depoCourse('de:1001');await W(300);const les=[...document.querySelectorAll('.depo-l')].map(e=>e.textContent.replace(/\s+/g,' ').trim()),allBtn=document.querySelector('.depo-all').textContent,sheetOk=document.querySelector('.depo-sh').getBoundingClientRect().right<=innerWidth;
 await depoAdd('de:1001',2,1);await W(900);const n1=D.texts.length,x=D.texts.find(t=>t.lqid===2),opened=tab,cur1=D.texts[cur]&&D.texts[cur].lqid;
 go('depo');await W(500);const got=(document.querySelector('.kf-cv em')||{}).textContent||'';depoSet('q','nachrichten');await W(200);const found=[...document.querySelectorAll('.kf-grid .kf-card b')].map(e=>e.textContent);depoSet('q','');await W(100);
 depoCourse('de:1001');await W(200);await depoAdd('de:1001');await W(600);const n2=D.texts.length,c=D.courses.find(c=>c.lqid===1001);
 return{rails,secs,found,b1,b2,up1,up2,files:[...F.values()].map(x=>x.name).sort(),idxN:idx.courses.length,cats:idx.courses.map(c=>c.n.slice(0,10)+'='+c.cat+'/'+c.lvl),rows,stat,over,les,allBtn,sheetOk,added1:n1-n0,cues:x&&x.cues.map(q=>q.a),est:x&&x.cueEst,au:x&&x.au,opened,cur1,got,added2:n2-n1,course:c&&{cat:c.cat,lvl:c.lvl},enHidden:!rows.some(t=>/English Stories/.test(t))}});
assert.deepStrictEqual(r.b1,{nNew:3,nUp:0,nSkip:0,total:3});assert.strictEqual(r.b2.nSkip,3);assert.strictEqual(r.up2,1,'ikinci kurulumda yalnız dizin yazılır');
assert.deepStrictEqual(r.files,['Lexora Depo','depo-index.json','k-de-1001.json','k-de-1002.json','k-en-1003.json']);
assert.deepStrictEqual(r.cats,['Anfänger o=Temel Kurslar/1','Tagesschau=Haber/4','English St=Kitaplar/2']);
assert.strictEqual(r.rows.length,2);assert(r.enHidden,'yalnız seçili dilin kursları');assert(/2 kurs · 5 ders/.test(r.stat),r.stat);assert.strictEqual(r.rails,2,'kategori rafları');assert.deepStrictEqual(r.secs,['Temel Kurslar 1','Haber 1']);assert.deepStrictEqual(r.found,['Tagesschau Nachrichten'],'arama');assert(!r.over,'yatay taşma yok');
assert.strictEqual(r.les.length,3);assert(/Kursun tamamını ekle \(3 ders\)/.test(r.allBtn));assert(r.sheetOk);
assert.strictEqual(r.added1,1,'tek ders eklendi');assert.deepStrictEqual(r.cues,[0,0.81,4.86]);assert.strictEqual(r.est,undefined);assert(/\.mp3$/.test(r.au));assert.strictEqual(r.cur1,2,'eklenen ders açıldı ('+r.opened+')');
assert.strictEqual(r.got,'1/3');assert.strictEqual(r.added2,2,'kursun kalanı eklendi');assert.deepStrictEqual(r.course,{cat:'Temel Kurslar',lvl:1});
assert(!errs.length,errs.join());console.log('OK depo');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
