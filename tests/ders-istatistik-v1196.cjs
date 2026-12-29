// v1196 (Pilot 29.12 "ders sonu istatistiklerindeki her veri doğru olsun"): DERS İSTATİSTİKLERİ yalnız bu derste bugün yapılanı gösterir.
// Lexi modunda / başka derste yapılan iş, uygulamanın yeniden açılması ve başka cihazdan eşitlemeyle gelen günlük kayıt derse eklenmez.
// Hız az okumada (20 kelime / 15 sn altı) —. Kurs ilerlemesi depodaki ders sayısıyla. İçe aktarılan bilinen kelime jeton vermez. Bütün dillerde aynı.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let bad=0;
const run=async l=>{const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:384,height:824}})).newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.route(/translate|wiktionary|wikipedia|youtube|googleapis|ytimg/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const r=await p.evaluate(async l=>{const W=ms=>new Promise(r=>setTimeout(r,ms));D.lang=l;D.log={};D.coinPopOn=false;D.courses=[{id:'c1',l,n:'K'}];
  D.texts=[{id:'x1',l,c:'c1',n:'A',t:'one two three four five six'},{id:'x2',l,c:'c1',n:'B',t:'seven eight nine'}];localStorage.removeItem('lexora-ders-oturum');LXS=null;
  const k=dkey(),add=(f,v)=>{const e=D.log[k]=D.log[k]||{};e[f+'_'+l]=(+e[f+'_'+l]||0)+v},o={};
  const tiles=x=>{const box=document.createElement('div');box.innerHTML=lxFinishHtml(x,0,false);return{t:[...box.querySelectorAll('.lxfin-tile')].map(e=>e.textContent),c:(box.querySelector('.vl-finish-progress-label b')||{}).textContent||''}};
  openL(0);await W(50);add('rt',30);add('rd',40);add('rw',40);add('rs',20);lxSesSync();
  o.a=[lxSesVal(D.texts[0],'rt'),lxSesVal(D.texts[0],'rd')];
  // Lexi moduna geç: oradaki iş derse yazılmaz
  tab='cards';lxSesSync();add('rt',100);add('rd',300);lxSesSync();
  // başka ders
  openL(1);await W(50);add('rt',7);lxSesSync();o.x2=lxSesVal(D.texts[1],'rt');
  // aynı derse dön
  openL(0);await W(50);add('rt',20);lxSesSync();o.b=[lxSesVal(D.texts[0],'rt'),lxSesVal(D.texts[0],'rd')];
  // uygulama yeniden açıldı (bellek gitti, cihaz kaydı duruyor)
  LXS=null;o.re=[lxSesVal(D.texts[0],'rt'),lxSesVal(D.texts[0],'rd')];
  // başka cihazdan günlük kayıt birleşti: derse eklenmez
  lxSesSync();add('rt',900);add('rd',900);lxSesRebase(D.log);lxSesSync();o.sy=[lxSesVal(D.texts[0],'rt'),lxSesVal(D.texts[0],'rd')];
  // günlük kayıt silinse de ders hanesi eksiye düşmez
  // bitiş ekranı: hız 40 kelime / 20 sn = 120
  cur=0;tab='lesson';const f=tiles(D.texts[0]);o.tiles=f.t;o.crs0=f.c;
  // az okuma: —
  o.small=[lxWpm(26,5.5),lxWpm(19,60),lxWpm(20,14.9),lxWpm(20,15)];
  // depoda 53 ders var: kurs sayfasıyla aynı toplam
  const dr0=window.lxDepoRest;window.lxDepoRest=()=>({k:{k:'K1',nl:53,les:[]},L:[]});o.crs=tiles(D.texts[0]).c;window.lxDepoRest=dr0;
  // içe aktarılan bilinen kelime jeton vermez
  D.words={['house'+l]:{s:2,l},['tree'+l]:{s:1,lv:3,l}};D.wcst={};lxStatBase(1);o.wc=[D.wcst['house'+l],D.wcst['tree'+l]];
  return o},l);
 let e='';try{
  assert.deepStrictEqual(r.a,[30,40],'ders içi');assert.strictEqual(r.x2,7,'ikinci ders kendi hanesi');
  assert.deepStrictEqual(r.b,[50,40],'Lexi işi derse girmedi');assert.deepStrictEqual(r.re,[50,40],'yeniden açınca aynı');assert.deepStrictEqual(r.sy,[50,40],'eşitleme derse girmedi');
  assert(r.tiles[2].includes('0dk 50sn'),r.tiles[2]);assert(r.tiles[3].includes('120kel/dk'),r.tiles[3]);assert(r.tiles[5].includes('40'),r.tiles[5]);
  assert.deepStrictEqual(r.small,[0,0,0,80],'hız eşiği');assert(/^0 \/ 2 ders/.test(r.crs0),r.crs0);assert(/^0 \/ 53 ders · %0/.test(r.crs),r.crs);
  assert.deepStrictEqual(r.wc,[5,3],'içe aktarma jeton tabanı');assert(!err.length,err.join())}catch(x){e=x.message;bad++}
 console.log(e?'FAIL':'ok',l,JSON.stringify(r),e);await p.close()};
for(const l of['en','de','ru'])await run(l);
await b.close();if(bad)process.exit(1);console.log('PASS')})();
