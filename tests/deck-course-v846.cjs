// v847: "Anki desteleri" kursu yok: içindeki dersler dağıtılır (LingQ dersi depo kataloğundaki kursuna ve kategorisine, liste 'Kelime listeleri'ne, diğerleri 'Derslerim'e); ilerleme ve içerik korunur.
// Kütüphane: filtre penceresindeki başlık (Seviye, Durum, Kategori, Etiket) kütüphaneyi ona göre gruplar; kutuya dokununca o grubun kursları, ✕ ile gruplara dönüş. Üç dil.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{D.courses=[];D.texts=[];const cat={v:2,courses:[]};for(const l of['en','de','ru']){D.courses.push({id:'a'+l,l,n:'Anki desteleri',at:1},{id:'k'+l,l,n:'Var olan',lqid:77,cat:'Haber',at:1});const T=(id,x)=>D.texts.push({id:id+l,l,n:id+' '+l,t:id+' metin '+l,c:'a'+l,pg:3,done:id==='q1',...x});
  T('q1',{lqid:501,src:'lingq',cover:'x.jpg'});T('q2',{lqid:502,src:'lingq',au:'u'});T('q3',{lqid:701,src:'lingq'});T('yok',{lqid:999,src:'lingq'});T('eski',{cover:'d.jpg'});T('liste',{keys:['x']});T('sabit',{c:'k'+l});
  cat.courses.push({k:l+':50',l,n:'Podcast kursu',lqid:50,lvl:3,cat:'Podcast',cover:'https://x/c.jpg',les:[[501,'q1'],[502,'q2']]},{k:l+':77',l,n:'Var olan',lqid:77,les:[[701,'q3']]})}
 const old=D.texts.map(t=>JSON.stringify([t.id,t.t,t.pg,t.done,t.au,t.cover,t.keys]));
 window.depoDebug.idx=null;const real=window.depoDebug.loadIndex;Object.defineProperty(window.depoDebug,'loadIndex',{value:async()=>{throw Error('GIRIS')},configurable:true,writable:true});const n0=await lxDeckFix(),mid=D.texts.filter(t=>t.lqid&&t.id!=='x').every(t=>courseOf(t.c)&&courseOf(t.c).n==='Anki desteleri');
 window.depoDebug.loadIndex=async()=>cat;const n1=await lxDeckFix(),n2=await lxDeckFix(),o={};for(const t of D.texts){const c=courseOf(t.c);o[t.id]=c.n+'|'+(c.cat||'')+'|'+(c.lvl||'')}
 return{n0,mid,n1,n2,o,anki:D.courses.some(c=>/anki/i.test(c.n)),same:JSON.stringify(old)===JSON.stringify(D.texts.map(t=>JSON.stringify([t.id,t.t,t.pg,t.done,t.au,t.cover,t.keys]))),c0:D.texts[0].c0}});
assert.equal(r.n0,6,'katalog yokken yalnız kaynağı bilinmeyenler');assert(r.mid,'LingQ dersleri kataloğu bekler');assert.equal(r.n1,12);assert.equal(r.n2,0);assert(!r.anki,'kurs kalktı');assert(r.same,'ders içeriği ve ilerleme aynı');assert.equal(r.c0,'aen');
for(const l of['en','de','ru']){assert.equal(r.o['q1'+l],'Podcast kursu|Podcast|3');assert.equal(r.o['q2'+l],'Podcast kursu|Podcast|3');assert.equal(r.o['q3'+l],'Var olan|Haber|');assert.match(r.o['yok'+l],/^Derslerim/);assert.match(r.o['eski'+l],/^Derslerim/);assert.match(r.o['liste'+l],/^Kelime listeleri/);assert.match(r.o['sabit'+l],/^Var olan/)}
// yeni kayıpsız dersler de "Anki desteleri" açmaz
assert.equal(await p.evaluate(()=>{D.texts.push({id:'z',l:'en',n:'z',t:'z',cover:'z.jpg'});ensureCourses();return courseOf(D.texts.find(t=>t.id==='z').c).n}),'Derslerim');
for(const l of['en','de','ru']){
 await p.evaluate(l=>{localStorage.removeItem('lexora-libf');const C=[['Alfa','Haber',1],['Beta','Haber',2],['Gama','Podcast',2],['Delta','',0]];D.courses=C.map((x,i)=>({id:'c'+i,n:x[0],l,cat:x[1]||undefined,lvl:x[2]||undefined}));D.texts=[];D.courses.forEach((c,i)=>{for(let k=1;k<=2;k++)D.texts.push({id:'t'+i+k,l,c:c.id,n:c.n+' '+k,t:'Hello.'})});D.texts[0].done=D.texts[1].done=true;D.texts[2].tg=['uçak'];D.libEdit=false;libF={show:'k',grp:'cat',lv:[],cat:'',st:'',tag:''};D.lang=l;setAppLang(l);tab='lib';libView='courses';DV++;draw()},l);await p.waitForTimeout(250);
 const G=()=>p.$$eval('.lib-cats .lx-cat',e=>e.map(x=>x.innerText.replace(/\s+/g,' ').trim())),seg=()=>p.$eval('.lib-seg>button',e=>e.textContent),rows=()=>p.$$eval('.lgrid .lrow2 .li b',e=>e.map(x=>x.textContent));
 let g=await G();assert.equal(g.length,3+(g.some(x=>/Kategorisiz/.test(x))?0:0),g.join('/'));assert(g[0].startsWith('Haber'),g.join('/'));assert.match(g[0],/2 kurs · 4 ders/);assert.equal(await seg(),'Kategoriler');
 // başlığa dokun: seviyeye göre; pencere açık kalır
 await p.click('.lib-fbtn');await p.waitForTimeout(400);await p.click('.lfs-h:has-text("Seviye")');await p.waitForTimeout(150);assert.equal(await p.locator('#sh2 .lfs').count(),1,'pencere açık kalır');assert(await p.$eval('.lfs-h.on',e=>/Seviye/.test(e.textContent)));
 g=await G();assert.deepEqual(g.map(x=>x.split(' ')[0]),['A1','A2','Seviyesi']);assert.equal(await seg(),'Seviyeler');
 await p.click('.lfs-h:has-text("Durum")');await p.waitForTimeout(150);g=await G();assert.deepEqual(g.map(x=>x.split(' ')[0]),['Başlanmamış','Biten']);
 await p.click('.lfs-h:has-text("Etiket")');await p.waitForTimeout(150);g=await G();assert(/^uçak 1 kurs/.test(g[0])&&/^Etiketsiz 3 kurs/.test(g[1]),g.join('/'));
 await p.click('.lfs-h:has-text("Seviye")');await p.waitForTimeout(150);if(l==='en')await p.screenshot({path:'/tmp/claude-0/s/235339113294/scratchpad/shot/v847a.png'});await p.click('.lfs-go');
 if(l==='en')await p.screenshot({path:'/tmp/claude-0/s/235339113294/scratchpad/shot/v847b.png'});
 assert.equal(await p.$$eval('.lib-kinds>button',e=>e.every(x=>x.querySelector('svg')&&x.querySelector('svg').innerHTML.length>20)),true,'her sekmede sembol');
 // kutu → o seviyenin kursları; ✕ → gruplara dönüş
 await p.click('.lib-cats .lx-cat:has-text("A2")');await p.waitForTimeout(150);assert.deepEqual((await rows()).sort(),['Beta','Gama']);await p.click('.lib-act>button:has-text("A2")');await p.waitForTimeout(150);assert.equal((await G()).length,3);
 assert.deepEqual(await p.evaluate(()=>[JSON.parse(localStorage.getItem('lexora-libf')).grp,document.documentElement.scrollWidth<=innerWidth]),['lv',true]);
 const w=await p.$$eval('.lib-seg>button',e=>e.map(x=>{const r=x.getBoundingClientRect();return r.height>=38&&r.right<=innerWidth&&x.scrollWidth<=x.clientWidth+1}));assert(w.every(Boolean),'düğmeler sığıyor')}
await p.evaluate(()=>go('depo'));await p.waitForTimeout(300);assert.equal(await p.locator('.kf-feed').count(),1);await p.click('.kf-feed');await p.waitForTimeout(300);assert.equal(await p.evaluate(()=>libView),'feed');
assert.deepEqual(er,[]);console.log('PASS deck-course-v846');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
