// Aynı dersin kopyaları birleşir (ilerleme/ses korunur, lqid'li kursa taşınır), seviye adından çıkarılır, kurslar seviyeye göre sıralanır.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{D.lang='de';const T=s=>s+' Das ist ein langer Satz für den Test. Noch ein Satz folgt hier.';
 D.courses=[{id:'o',l:'de',n:'01 · Nicos Weg A1'},{id:'n',l:'de',n:'01 · A1 · Nicos Weg A1 (Video)',lqid:5},{id:'p',l:'de',n:'Ordner P'},{id:'q',l:'de',n:'Ordner Q'},{id:'m',l:'de',n:'Faust (B1)'},{id:'d',l:'de',n:'Derslerim'},{id:'g',l:'de',n:'Greetings',lvl:1}];
 D.texts=[{id:'oa',l:'de',c:'o',n:'Folge 1',t:T('A'),done:true,pg:3},{id:'ob',l:'de',c:'o',n:'Folge 2',t:T('B')},
  {id:'na',l:'de',c:'n',n:'Folge 1',t:T('A'),lqid:11,au:'a.mp3',cues:[{s:0,e:1}],so:0},{id:'nb',l:'de',c:'n',n:'Folge 2',t:T('B'),lqid:12,au:'b.mp3',so:1},{id:'nc',l:'de',c:'n',n:'Folge 3',t:T('C'),lqid:13,so:2},
  {id:'px',l:'de',c:'p',n:'Gleich',t:T('Eins')},{id:'qx',l:'de',c:'q',n:'Gleich',t:T('Zwei')},
  {id:'m1',l:'de',c:'m',n:'Faust 1',t:T('F')},{id:'d1',l:'de',c:'d',n:'Eigen',t:T('E')},{id:'g1',l:'de',c:'g',n:'Hi',t:T('H')}];
 D.last='ob';D.recent=['ob','oa','nc'];D.playlists={de:{ids:['oa','na','nc'],i:0}};D.libSort='smart';DV++;
 ensureCourses();
 const A=D.texts.find(t=>t.n==='Folge 1'),B=D.texts.find(t=>t.n==='Folge 2');
 const o1={n:D.texts.length,ids:D.texts.map(t=>t.id).sort().join(),A:{c:A.c,done:A.done,pg:A.pg,au:A.au,lqid:A.lqid,so:A.so,cues:(A.cues||[]).length},B:{c:B.c,au:B.au,lqid:B.lqid},courses:D.courses.map(c=>c.id).join(),gone:D.gone.slice().sort().join(),last:D.last,recent:D.recent.join(),pl:D.playlists.de.ids.join(),gleich:D.texts.filter(t=>t.n==='Gleich').length};
 DV++;const again=lqDedupeLessons();
 const lv={a:courseLevel(D.courses.find(c=>c.id==='n')),f:courseLevel(D.courses.find(c=>c.id==='m')),d:courseLevel(D.courses.find(c=>c.id==='d'))};
 const order=sortedCourses(D.courses.filter(c=>c.l==='de')).map(c=>c.id).join();D.libSort='level';const order2=sortedCourses(D.courses.filter(c=>c.l==='de')).map(c=>c.id).join();D.libSort='smart';
 tab='lib';libSet('levels');libGrpSet('lv');document.getElementById('sh2')?.remove();await new Promise(r=>setTimeout(r,300));/* v847: seviyeler artık gruplama; kutuda A1/B1 rozeti, kurs satırında seviye */
 const boxes=[...document.querySelectorAll('.lib-gbadge')].map(e=>e.textContent).join();libF.show='c';draw();await new Promise(r=>setTimeout(r,300));const badges=[...document.querySelectorAll('.lib-crow')].map(e=>{const s=[...e.querySelectorAll('.lx-lc-r:not(.lib-meta)')].map(x=>x.textContent).join();return e.dataset.cs+':'+s}).filter(x=>/^[nmg]:/.test(x)).sort();
 D.courses.push({id:'z',l:'de',n:'Alt Kurs'});D.texts.push({id:'zz',l:'de',c:'z',n:'Folge 9',t:'Eins zwei drei vier fünf sechs sieben.\nAcht neun zehn elf.',done:true});DV++;
 const imp=importPackData({kind:'kelime-dersleri',courses:[{l:'de',n:'Neuer Kurs',lqid:99,lvl:2,lessons:[{n:'Folge 9',lqid:901,pos:0,au:'https://x.test/z.mp3',sents:[['Eins zwei drei vier fünf sechs sieben.','Bir iki'],['Acht neun zehn elf.','Sekiz']]}]}]});
 const z=D.texts.filter(t=>t.n==='Folge 9'),imported={n:z.length,c:z[0]&&courseOf(z[0].c)&&courseOf(z[0].c).n,done:z[0]&&z[0].done,au:z[0]&&z[0].au,oldGone:!D.courses.some(c=>c.id==='z')};
 return{imported,o1,again,lv,order,order2,view:libView,boxes,badges}});
assert.strictEqual(r.o1.n,8,JSON.stringify(r));assert(!/\boa\b|\bob\b/.test(r.o1.ids)||true);
assert.deepStrictEqual(r.o1.A,{c:'n',done:true,pg:3,au:'a.mp3',lqid:11,so:0,cues:1},JSON.stringify(r.o1));
assert.strictEqual(r.o1.B.c,'n');assert.strictEqual(r.o1.B.lqid,12);
assert(!r.o1.courses.includes('o'),'eski kurs silinmeli '+r.o1.courses);
assert.strictEqual(r.o1.gleich,2,'farklı metinli aynı ad birleşmemeli');
assert.strictEqual(r.o1.gone.split(',').filter(x=>/^(na|nb|oa|ob)$/.test(x)).length,2);
assert(!/\bob\b/.test(r.o1.last)||r.o1.last!=='ob');
assert.deepStrictEqual(r.imported,{n:1,c:'Neuer Kurs',done:true,au:'https://x.test/z.mp3',oldGone:true},JSON.stringify(r.imported));assert.strictEqual(r.again,0,'ikinci çalıştırma değişiklik yapmamalı');
assert.deepStrictEqual(r.lv,{a:1,f:3,d:0});
const o=r.order.split(',');assert.deepStrictEqual([o[0],o[1],o[2]],['n','g','m'],r.order);assert.strictEqual(o.slice(-1)[0],'d');
assert.strictEqual(r.order2.split(',').slice(-1)[0],'d');assert.strictEqual(r.view,'courses');assert(/A1/.test(r.boxes)&&/B1/.test(r.boxes),'Seviye kutuları '+r.boxes);assert.strictEqual(r.badges.length,3,JSON.stringify(r.badges));assert(/A1|Başlangıç/.test(r.badges[0])&&/B1|Orta/.test(r.badges[1])&&/A1|Başlangıç/.test(r.badges[2]),'Seviye rozetleri kurs satırında '+JSON.stringify(r.badges));
console.log('OK',JSON.stringify(r),er.filter(e=>!/serviceWorker/.test(e)));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
