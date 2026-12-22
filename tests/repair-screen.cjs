// v622: Kart onarımı tek ekran — Sözlük ve Veri Merkezi'nden giriş; Claude/Gemini ana düğmeleri; bayrak sayıları; eski araçlar "Diğer araçlar"da
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
const r=await p.evaluate(async()=>{const w=(o)=>({l:'de',s:1,lv:1,...o});D.lang='de';D.words={'de:haus':w({w:'Haus',tr:'ev',ex:'Das Haus.',flag:1}),'de:auto':w({w:'Auto',tr:'araba',ex:'Das Auto.',flag:2})};DV++;
 const o={};go('bak');await new Promise(r=>setTimeout(r,300));o.bak=!!document.querySelector('.lx-rep-entry');o.bakOld=!!document.querySelector('[aria-label="Kart inceleme dosyası"]');
 go('dict');await new Promise(r=>setTimeout(r,600));o.dict=!!document.querySelector('.lx-rep-entry');
 go('repair');await new Promise(r=>setTimeout(r,300));const t=document.querySelector('.lx-rep').textContent;
 o.main=['Eksiği olan kartları bul ve indir','Çalıştığım kartlar','Düzeltme dosyasını yükle','Gemini paketi indir','Paketi yükle','Sarı bayraklı · tüm diller (1)','Kırmızı bayraklı kartlar (1)'].map(x=>t.includes(x));
 o.moreClosed=!document.querySelector('.lx-rep-more').open;o.ids=['gslN','gslS','lxClaudeStatus','lxPhotoStatus','bjson','lxRepairStatus'].every(i=>document.getElementById(i));
 o.langs=document.querySelectorAll('.lx-rep-langs button').length;o.hdr=document.querySelectorAll('#brandbar .app-lang-wrap button').length;return o});
console.log(JSON.stringify(r));
chk('Veri Merkezi: tek giriş, eski kutular yok',r.bak&&!r.bakOld);chk('Sözlük: giriş satırı',r.dict);chk('ana düğmeler ve bayrak sayıları',r.main.every(Boolean));
chk('Diğer araçlar kapalı, eski araçlar duruyor',r.moreClosed&&r.ids);chk('v760: dil yalnız üst çubuktan seçilir (ekranda ayrı dil sekmesi yok)',r.langs===0&&r.hdr===3);
chk('hata yok',!errs.filter(e=>!/serviceWorker/.test(e)).length);console.log(ok?'OK repair-screen':'FAIL');await b.close();process.exit(ok?0:1)})();
