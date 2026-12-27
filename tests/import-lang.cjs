// v683: içe aktarılan içerik seçili dile değil kendi diline gider (metin, dosya, kelime listesi, LingQ CSV, YouTube).
// Çalıştır: node tests/import-lang.cjs  (Chrome + Playwright; ağ gerekmez)
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const root=path.join(__dirname,'..'),types={'.html':'text/html;charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/json','.txt':'text/plain;charset=utf-8'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(root,p);if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
const DE='Der alte Mann ging jeden Morgen mit seinem Hund durch den Wald. Er sprach nicht viel, aber die Leute im Dorf kannten ihn gut und grüßten ihn immer freundlich.';
const EN='The old man walked through the forest with his dog every morning. He did not talk much, but the people in the village knew him well and always greeted him.';
const TR='Yaşlı adam her sabah köpeğiyle ormanda yürürdü. Çok konuşmazdı ama köydeki insanlar onu iyi tanırdı ve bu yüzden ona her zaman selam verirdi.';
(async()=>{
 await new Promise(r=>srv.listen(0,r));const base='http://localhost:'+srv.address().port;
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await ctx.newPage();const errs=[];
 p.on('pageerror',e=>errs.push(e.message));
 let ytReq='';
 await ctx.route(/^https:\/\/api\.supadata\.ai\//,route=>{ytReq=route.request().url();
  route.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({lang:'de',availableLangs:['de'],content:DE.split('. ').map((t,i)=>({offset:i*3000,duration:2500,text:t}))})})});
 await ctx.route(/^https:\/\/(translate\.googleapis\.com|api\.mymemory\.translated\.net|www\.youtube\.com|i\.ytimg\.com|img\.youtube\.com)\//,r=>r.abort());
 await p.goto(base+'/index.html');await p.waitForTimeout(800);
 const fill=(sel,v)=>p.evaluate(([sel,v])=>{document.querySelector(sel).value=v},[sel,v]);
 const setLang=async l=>{await p.evaluate(l=>{setAppLang(l);go('add')},l);await p.waitForTimeout(300)};
 const last=()=>p.evaluate(()=>{const t=D.texts[D.texts.length-1],c=D.courses.find(c=>c.id===t.c);return{l:t.l,cl:c&&c.l,app:D.lang,n:D.texts.length}});
 // 1) Metin yapıştır: İngilizce seçiliyken Almanca metin
 await setLang('en');await fill('#t',DE);await fill('#n','Wald');await p.evaluate(()=>addText());await p.waitForTimeout(400);
 let r=await last();assert.deepEqual([r.l,r.cl,r.app],['de','de','de'],'Almanca metin Almanca bölümüne gitmeli: '+JSON.stringify(r));
 // 2) Almanca seçiliyken İngilizce metin
 await setLang('de');await fill('#t',EN);await p.evaluate(()=>addText());await p.waitForTimeout(400);
 r=await last();assert.deepEqual([r.l,r.cl,r.app],['en','en','en']);
 // 3) Karar verilemeyen içerik (çok kısa / Türkçe) seçili dilde kalır
 await setLang('de');await fill('#t','OK 123');await p.evaluate(()=>addText());await p.waitForTimeout(300);r=await last();assert.deepEqual([r.l,r.cl,r.app],['de','de','de']);
 await setLang('en');await fill('#t',TR);await p.evaluate(()=>addText());await p.waitForTimeout(300);r=await last();assert.deepEqual([r.l,r.cl,r.app],['en','en','en']);
 // 4) Seçili dille aynı dilde içerik: seçilen kurs kullanılır, dil değişmez
 await setLang('en');await fill('#t',EN);await p.evaluate(()=>addText());await p.waitForTimeout(300);r=await last();assert.deepEqual([r.l,r.cl,r.app],['en','en','en']);
 console.log('PASS: pasted text goes to its own language; undecidable text stays in the selected one.');
 // 5) Dosyadan ders (.txt): İngilizce seçiliyken Almanca dosya
 await setLang('en');await p.setInputFiles('#lxDrop input[type=file]',{name:'Der Wald.txt',mimeType:'text/plain',buffer:Buffer.from((DE+'\n\n').repeat(4),'utf8')});
 await p.waitForSelector('#ict',{state:'attached',timeout:10000});await p.evaluate(()=>importGo());await p.waitForTimeout(500);
 r=await last();assert.deepEqual([r.l,r.cl,r.app],['de','de','de'],'dosya: '+JSON.stringify(r));
 console.log('PASS: file lesson goes to its own language.');
 // 6) Kelime listesi sezgisi
 const wl=await p.evaluate(()=>{for(const w of ['house','forest','walk','river','bridge'])D.words['en:'+w]={w,tr:'x',s:1};for(const w of ['haus','wald','gehen','fluss','brücke'])D.words['de:'+w]={w,tr:'x',s:1};
  return[lxWordsLang(['das Haus','der Wald','gehen','Fluss','Brücke'],'en'),lxWordsLang(['house','forest','walk','river','bridge'],'de'),lxWordsLang(['дом','лес','река'],'en'),lxWordsLang(['qwxz','zzkk'],'de'),lxWordsLang([],'en')]});
 assert.deepEqual(wl,['de','en','ru','de','en']);
 console.log('PASS: word lists are recognised by dictionary hits, articles and script.');
 await setLang('en');await fill('#c','das Haus;ev;house;Das Haus ist alt und steht neben dem Wald.\nder Wald;orman;forest;Wir gehen heute mit dem Hund durch den Wald.\nBrücke;köprü;bridge;');await fill('#n','Liste');await p.evaluate(()=>imp());await p.waitForTimeout(400);
 r=await last();assert.deepEqual([r.l,r.cl,r.app],['de','de','de'],'kelime listesi: '+JSON.stringify(r));assert(/köprü/.test(await p.evaluate(()=>D.words['de:brücke'].tr)))/* v1074 (K32): önceki anlam silinmez */;assert.equal(await p.evaluate(()=>!!D.words['en:brücke']),false);
 console.log('PASS: pasted word list goes to its own language.');
 // 7) LingQ CSV: İngilizce seçiliyken Almanca kelime dosyası
 await setLang('en');
 const csv=await p.evaluate(async DE=>{const rows=[['term','hint','phrase'],['spazieren','yürümek',DE],['freundlich','dostça',DE],['grüßen','selamlamak',DE]];
  const f=new File([rows.map(r=>r.map(x=>'"'+x+'"').join(',')).join('\n')],'lingq.csv',{type:'text/csv'});await lingqCsv({files:[f],value:''});
  return{de:!!D.words['de:spazieren']&&!!D.words['de:grüßen'],en:!!D.words['en:spazieren'],app:D.lang}},DE);
 assert.deepEqual(csv,{de:true,en:false,app:'de'});await p.evaluate(()=>document.getElementById('busy')?.remove());
 console.log('PASS: LingQ word file goes to its own dictionary.');
 // 8) YouTube: İngilizce seçiliyken yalnız Almanca altyazısı olan video
 await setLang('en');await p.evaluate(()=>localStorage.setItem(YT_CAP_KEY,'supadata_test'));
 await fill('#lessonYtUrl','https://youtu.be/abcdefghijk');await p.evaluate(()=>document.querySelector('#lessonYtImport').click());
 await p.waitForFunction(()=>D.texts.some(t=>/abcdefghijk/.test(t.yt||'')),null,{timeout:20000});await p.waitForTimeout(400);
 const yt=await p.evaluate(()=>{const t=D.texts.find(t=>/abcdefghijk/.test(t.yt||'')),c=D.courses.find(c=>c.id===t.c);return{l:t.l,cl:c&&c.l,app:D.lang,cues:t.cues.length,n:D.texts.filter(t=>/abcdefghijk/.test(t.yt||'')).length}});
 assert.match(ytReq,/lang=en/);assert.deepEqual([yt.l,yt.cl,yt.app,yt.n],['de','de','de',1],'youtube: '+JSON.stringify(yt));assert.ok(yt.cues>=2);
 // aynı video başka dil seçiliyken yeniden eklenmez
 await setLang('en');await fill('#lessonYtUrl','https://youtu.be/abcdefghijk');ytReq='';await p.evaluate(()=>document.querySelector('#lessonYtImport').click());await p.waitForTimeout(800);
 assert.equal(await p.evaluate(()=>D.texts.filter(t=>/abcdefghijk/.test(t.yt||'')).length),1);assert.equal(ytReq,'','kayıtlı video için altyazı kredisi harcanmamalı');
 console.log('PASS: YouTube lesson takes the language of its captions; no duplicate.');
 assert.deepEqual(errs,[],'JS hatası: '+errs.join(' | '));
 await b.close();srv.close();console.log('OK import-lang');
})().catch(e=>{console.error(e);process.exit(1)});
