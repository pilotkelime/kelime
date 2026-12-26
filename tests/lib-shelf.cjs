// Kütüphane v676: tür sekmeleri, tek süzgeç sayfası (seviye/durum/kategori/etiket), Kurslar/Dersler, birleşik kategoriler
const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch(require('fs').existsSync('/usr/bin/google-chrome')?{executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']}:{});
for(const cs of['light','dark'])for(const lg of['en','de','ru']){const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',colorScheme:cs})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate((lg)=>{localStorage.removeItem('lexora-libf');libFClear();libShow('c');D.lang=lg;
 const C=[['Alfa','Haberler',1],['Beta','Haber',2],['Gama','Bilim-Teknik',2],['Delta','Bilim ve Teknoloji',3],['Epsilon','İş-Finans',3],['Zeta','Kitaplar',0],['Eta','Benim Özel',4],['Teta','',5]];
 D.courses=C.map((x,i)=>({id:'c'+i,n:x[0],l:lg,cat:x[1]||undefined,lvl:x[2]||undefined}));
 D.texts=[];D.courses.forEach((c,i)=>{for(let k=1;k<=3;k++)D.texts.push({id:'t'+i+k,l:lg,c:c.id,n:c.n+' '+k,t:'Hello world. Test lesson.',yt:i===2?'dQw4w9WgXcQ':undefined,au:i===3?'https://x.test/a.mp3':undefined})});
 D.texts[0].done=D.texts[1].done=D.texts[2].done=true;D.texts[3].done=true;D.texts[4].tg=['uçak'];D.texts[2].yt='dQw4w9WgXcQ';D.texts.filter(t=>t.c==='c1').forEach(t=>t.cover='https://x.test/c.jpg');
 D.libEdit=false;D.libSort='smart';save();setAppLang(lg);tab='lib';libView='courses';draw()},lg);
await p.waitForTimeout(400);
const cats=await p.evaluate(()=>D.courses.map(c=>libMeta(c).cat));
assert.deepEqual(cats,['Haber','Haber','Bilim ve Teknoloji','Bilim ve Teknoloji','İş ve Kariyer','Kitap ve Hikâye','Benim Özel',''],'kategoriler birleşir');
assert.deepEqual(await p.evaluate(()=>D.courses.map(c=>c.cat||'')),['Haberler','Haber','Bilim-Teknik','Bilim ve Teknoloji','İş-Finans','Kitaplar','Benim Özel',''],'veri değişmez');
assert.equal(await p.locator('.lgrid .lrow2').count(),8);
// süzgeç sayfası: simetri (6 eşit seviye kutusu, 3 eşit durum kutusu), yatay taşma yok
await p.click('.lib-fbtn');await p.waitForSelector('.msh.lfs');
const g=await p.evaluate(()=>{const w=s=>[...document.querySelectorAll(s)].map(e=>Math.round(e.getBoundingClientRect().width)),h=s=>[...document.querySelectorAll(s)].map(e=>Math.round(e.getBoundingClientRect().height));return{lv:w('.lfs-lv>button'),st:w('.lfs-st>button'),ct:w('.lfs-list>button'),hh:Math.min(...h('.msh.lfs button')),sx:document.documentElement.scrollWidth,cl:[...document.querySelectorAll('.lfs-list>button span')].map(e=>e.textContent)}});
assert.ok(g.lv.length===6&&new Set(g.lv).size===1&&g.st.length===3&&new Set(g.st).size===1&&new Set(g.ct).size===1&&g.hh>=44&&g.sx<=390,JSON.stringify(g));
assert.deepEqual(g.cl.slice(0,2).sort(),['Bilim ve Teknoloji','Haber']);assert.ok(g.cl.includes('Kategorisiz')&&g.cl.length===6,g.cl.join());
await p.screenshot({path:'/tmp/t/shelf-sheet-'+cs+'-'+lg+'.png'});
await p.waitForTimeout(400);await p.click('.lfs-lv>button:has-text("A2")');await p.waitForTimeout(150);await p.click('.lfs-list>button:has-text("Haber")');await p.waitForTimeout(150);
assert.match(await p.textContent('.lfs-go'),/^1 kursu göster/);await p.click('.lfs-go');await p.waitForTimeout(200);
assert.deepEqual(await p.$$eval('.lgrid .lrow2 .li b',e=>e.map(x=>x.textContent)),['Beta']);
assert.equal(await p.textContent('.lib-fn'),'2');assert.equal(await p.locator('.lib-act>button').count(),3);
assert.equal(JSON.parse(await p.evaluate(()=>localStorage.getItem('lexora-libf'))).cat,'Haber','süzgeç cihazda saklanır');
await p.screenshot({path:'/tmp/t/shelf-act-'+cs+'-'+lg+'.png'});
await p.click('.lib-act>button:has-text("A2")');await p.waitForTimeout(150);assert.equal(await p.locator('.lgrid .lrow2').count(),2);
// Dersler görünümü: süzgeçteki kursların dersleri
await p.click('.lib-seg>button:has-text("Dersler")');await p.waitForTimeout(200);
assert.deepEqual(await p.$$eval('.lgrid .lrow2 .li b',e=>e.map(x=>x.textContent)),['Alfa 1','Alfa 2','Alfa 3','Beta 1','Beta 2','Beta 3']);
await p.evaluate(()=>{libFClear();libFTog('st','done');document.getElementById('sh2').remove();libShow('c')});await p.waitForTimeout(150);
assert.deepEqual(await p.$$eval('.lgrid .lrow2 .li b',e=>e.map(x=>x.textContent)),['Alfa'],'durum: biten');
await p.evaluate(()=>{libFClear();libFTog('tag','uçak');document.getElementById('sh2').remove();libShow('l')});await p.waitForTimeout(150);
assert.deepEqual(await p.$$eval('.lgrid .lrow2 .li b',e=>e.map(x=>x.textContent)),['Beta 2'],'etiket');
await p.evaluate(()=>{libFClear();libFTog('lv',6);document.getElementById('sh2').remove();libShow('c')});await p.waitForTimeout(150);
assert.equal(await p.locator('.lib-empty').count(),1);await p.click('.lib-empty button');await p.waitForTimeout(150);assert.equal(await p.locator('.lgrid .lrow2').count(),8);
// tür sekmeleri + eski görünüm adları
await p.click('.lib-kinds>button:has-text("Video")');await p.waitForTimeout(150);assert.deepEqual(await p.$$eval('.lgrid .lrow2 .li b',e=>e.map(x=>x.textContent)),['Alfa','Gama'],'videolu dersi olan her kurs');
assert.match(await p.textContent('.lgrid .lrow2 .lib-meta'),/1 video · 3 ders/);
await p.click('.lib-seg>button:has-text("Dersler")');await p.waitForTimeout(150);assert.deepEqual(await p.$$eval('.lgrid .lrow2 .li b',e=>e.map(x=>x.textContent)),['Alfa 3','Gama 1','Gama 2','Gama 3'],'yalnız videolu dersler');
await p.click('.lib-kinds>button:has-text("Okuma")');await p.waitForTimeout(150);assert.equal(await p.locator('.lgrid .lrow2').count(),17,'metin dersleri');await p.click('.lib-seg>button:has-text("Kurslar")');
await p.evaluate(()=>libSet('list'));assert.equal(await p.evaluate(()=>libView),'courses','Listeler sekmesi yok');
assert.deepEqual(await p.$$eval('.lib-kinds>button',e=>e.map(x=>x.textContent)),['Playlist','Tümü','Keşfet','Eklediklerim','Video','Sesli','Okuma'],'v847 sırası');
await p.click('.lib-sortbtn');await p.waitForTimeout(400);await p.click('.lsort-info .lx-info');await p.waitForTimeout(150);assert.match(await p.textContent('#lxInfoPop'),/A1/);await p.mouse.click(5,5);await p.evaluate(()=>{const m=document.getElementById('sh2');if(m)m.remove();const i=document.getElementById('lxInfoPop');if(i)i.remove()});
await p.click('.lib-kinds>button:has-text("Sesli")');await p.waitForTimeout(150);assert.deepEqual(await p.$$eval('.lgrid .lrow2 .li b',e=>e.map(x=>x.textContent)),['Delta']);
for(const v of['levels','categories','tags']){await p.evaluate(v=>{libShow('c');libSet(v)},v);assert.equal(await p.evaluate(()=>libView),'courses',v)}
await p.evaluate(()=>{libShow('c');libCategory='Bilim-Teknik';libView='categories';draw()});await p.waitForTimeout(150);assert.equal(await p.evaluate(()=>libF.cat),'Bilim ve Teknoloji');assert.equal(await p.locator('.lgrid .lrow2').count(),2);
await p.evaluate(()=>{libFClear();libSet('playlist')});await p.waitForTimeout(200);assert.equal(await p.locator('.lib-kinds>button.on').textContent(),'Playlist');assert.equal(await p.locator('.lib-fbtn').count(),0);
await p.evaluate(()=>libSet('feed'));await p.waitForTimeout(300);assert.match(await p.locator('.kf-two>.on').textContent(),/Güncel keşfet/);await p.evaluate(()=>libSet('read'));await p.waitForTimeout(300);
const vis=await p.evaluate(()=>{const k=document.querySelector('.lib-kinds .on').getBoundingClientRect();return k.left>=0&&k.right<=innerWidth});assert.ok(vis,'seçili sekme görünür');
assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'yatay taşma yok');
assert.deepEqual(errs.filter(e=>!/serviceWorker/.test(e)),[]);await p.close()}
await b.close();console.log('OK')})().catch(e=>{console.error(e);process.exit(1)});
