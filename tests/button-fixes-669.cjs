// v669: (1) AnkiDroid "Lexora'ya dön" ana sayfaya gider (geçersiz 'home' sekmesi yok), ardından Playlist/Güncel kartları açılır;
// (2) Ayarlar > Tekrar ve deste ayarları deste ayarlarını açık getirir; (3) ana sayfa "Öğrenmeye devam et" yazısı düğmeden taşmaz
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={};
 go('rev');await w(200);document.body.classList.add('adfull');adExit();await w(300);o.exitTab=tab;o.exitView=libView;o.homeShown=!!document.querySelector('.lx-plcard');o.adfull=document.body.classList.contains('adfull');
 document.querySelector('.lx-plcard').click();await w(300);o.pl=libView;goHome();await w(200);document.querySelector('.lx-fdcard').click();await w(300);o.fd=libView;
 go('home');await w(200);o.goHomeTab=tab;
 go('settings');await w(300);const row=[...document.querySelectorAll('#v .lx-setrow')].find(b=>/Tekrar ve deste ayarları/.test(b.textContent));row.click();await w(300);const d=document.querySelector('#v details.box');o.deckOpen=!!(d&&d.open&&d.querySelector('#c1'));o.revTab=tab;
 goHome();await w(300);const c=document.querySelector('.lx-cta'),s=c&&c.querySelector('span');o.cta=c&&s?{fits:s.scrollWidth<=s.clientWidth+1&&s.getBoundingClientRect().right<=c.getBoundingClientRect().right-4}:null;
 return o});
console.log(JSON.stringify(r));
chk("Lexora'ya dön → ana sayfa (lib/home), adfull kalkar",r.exitTab==='lib'&&r.exitView==='home'&&r.homeShown&&!r.adfull);
chk('sonrasında Playlist ve Güncel kartları açılır',r.pl==='playlist'&&r.fd==='feed');
chk("go('home') geçersiz sekme bırakmaz",r.goHomeTab==='lib');
chk('Tekrar ve deste ayarları → deste ayarları açık',r.deckOpen&&r.revTab==='rev');
chk('Öğrenmeye devam et yazısı düğmeye sığar',r.cta&&r.cta.fits);
chk('hata yok',!errs.length);
console.log(ok?'OK button-fixes-669':'FAIL');await b.close();process.exit(ok?0:1)})();
