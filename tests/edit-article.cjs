// Anki çalışmasında ⋮ menüsünün ilk satırı "Kartı düzenle"; Almanca kartta artikel (der/die/das/yok) seçilip kaydedilince kartın başlığı ve Kelime alanı düzelir
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
await p.route(/translate|wiktionary|youtube|googleapis|ytimg|wikipedia|mymemory/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{D.lang='de';D.words={'de:Beutel':{w:'Beutel',l:'de',s:1,lv:1,tr:'kese',ar:'die Beutel',pos:'Nomen',ex:'Der Beutel ist voll.',due:0,sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0}}};save();
 const o={before:lxArticle('de',D.words['de:Beutel'])};rv={k:'de:Beutel',only:true,ans:false,list:['de:Beutel'],i:0};try{revMenu()}catch(e){o.err=e.message}await new Promise(r=>setTimeout(r,200));o.first=(document.querySelector('.rv-menu button')||{}).textContent;try{closeSheet()}catch(_){}
 await openEditor('de:Beutel',()=>{});await new Promise(r=>setTimeout(r,300));o.btns=[...document.querySelectorAll('#edart button')].map(b=>b.textContent+(b.classList.contains('on')?'*':'')).join(' ');edArt('der');await saveEditor();await new Promise(r=>setTimeout(r,200));const w=D.words['de:Beutel'];o.after=lxArticle('de',w);o.ar=w.ar;o.head=lxHead('de',w,'Beutel','');
 await openEditor('de:Beutel',()=>{});edArt('-');await saveEditor();o.none=lxArticle('de',D.words['de:Beutel'])+'|'+lxHead('de',D.words['de:Beutel'],'Beutel','');return o});
console.log(JSON.stringify(r));
chk('menüde ilk satır Kartı düzenle',/Kartı düzenle/.test(r.first||''));
chk('düzenleyicide artikel seçimi',/die\*/.test(r.btns)&&/yok/.test(r.btns));
chk('der kaydedildi, başlık der Beutel',r.after==='der'&&r.head==='der Beutel');
chk('yok: artikel gösterilmez',r.none==='|Beutel');
console.log(ok?'OK edit-article':'FAIL');await b.close();process.exit(ok?0:1)})();
