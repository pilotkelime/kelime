// Coin kuralları tüm dillerde birebir aynı (en/de/ru + yeni bir dil): LingQ gibi kelime değeri, tekrar kazanılmaz;
// çalışma cevapları kartın diline yazılır; coin kaynakları ve tüm diller özeti; kırmızı/sarı bayraklar
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});await ctx.addInitScript(()=>{window.__lxCut2='2000-01-01'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
const LS=['en','de','ru','xx'];
const r=await p.evaluate(async LS=>{D.log={};D.wcst={};delete D.wcInit;D.words={};const out={};
 LS.forEach(l=>{FQ[l]={m:new Map([['wort',500],['selten',50000]]),p:Promise.resolve(),failed:false};D.words[l+':wort']={w:'wort',s:0};D.words[l+':selten']={w:'selten',s:0}});
 const step=()=>{DV++;wcScan()};step();// ilk tarama: sessiz başlangıç
 LS.forEach(l=>{Object.assign(D.words[l+':wort'],{s:1,lv:1});Object.assign(D.words[l+':selten'],{s:1,lv:1})});step();
 LS.forEach(l=>{D.words[l+':wort'].lv=3});step();
 LS.forEach(l=>{D.words[l+':wort'].lv=1});step();LS.forEach(l=>{D.words[l+':wort'].lv=3});step();// düşüp yeniden çıkmak coin vermez
 LS.forEach(l=>{D.words[l+':wort'].s=2;D.words[l+':selten'].s=2});step();
 LS.forEach(l=>{out[l]={wv:dayVal(dkey(),'wv',l),word:coinsBy(dkey(),l).word,total:coinsF(dkey(),l)}});
 // çalışma cevabı kartın diline yazılır (ekran dili başka olsa da)
 D.words['de:lauf']={w:'lauf',s:1,lv:1,tr:'koşu',sc:{t:2,ivl:5,fac:2500,due:0,reps:3,lapses:0,lr:Date.now()-5*864e5}};
 lxStudyRes('de:lauf',true);out.studyLang=[dayVal(dkey(),'r3','de'),dayVal(dkey(),'r3','en')];
 return out},LS);
console.log(JSON.stringify(r));
for(const l of LS)chk(l+': wort 5×4=20, selten 5×1=5 → 25 coin',r[l].wv===25&&r[l].word===25);
chk('dört dilde birebir aynı',LS.every(l=>JSON.stringify(r[l])===JSON.stringify(r.en)));
chk('çalışma cevabı kartın diline (de) yazıldı',r.studyLang[0]===1&&r.studyLang[1]===0);
// bayraklar
const f=await p.evaluate(()=>{D.words={'en:cat':{w:'cat',s:1,lv:1,tr:'kedi',ex:'A cat.',img:'a.jpg',imgs:['a.jpg'],gs:[0]},'en:dog':{w:'dog',s:1,lv:1,tr:'köpek / takip etmek',ex:'A dog.',img:'b.jpg',imgs:['b.jpg','c.jpg'],gs:[0,1]},'en:dog#2':{w:'dog',of:'en:dog',sn:2,s:1,tr:'takip etmek'}};DV++;
 const before=imgGaps(D.words['en:cat']).length;D.words['en:cat'].flag=1;D.words['en:dog#2'].flag=1;DV++;
 return{before,after:imgGaps(D.words['en:cat']),red:[...lxRedSet('en')].sort(),names:[FLAGS[1][0],FLAGS[2][0]]}});
console.log(JSON.stringify(f));
chk('kırmızı bayrak: resim yeniden çizime girer',f.before===0&&f.after.length===1);
chk('anlam kartındaki kırmızı bayrak kökü bulur',JSON.stringify(f.red)===JSON.stringify(['en:cat','en:dog']));
chk('bayrak adları',/resim/.test(f.names[0])&&/metin/.test(f.names[1]));
// istatistik ekranı
const st=await p.evaluate(()=>{D.words={'en:a':{w:'a',s:2},'de:b':{w:'b',s:2},'ru:c':{w:'c',s:2}};tab='stats';draw();const t=document.body.textContent;return[/Coin nereden geldi/.test(t),/Tüm diller/.test(t),/Okuma/.test(t),/Dinleme/.test(t)]});
chk('istatistikte kaynaklar ve tüm diller',st.every(Boolean));
const e2=errs.filter(e=>!/serviceWorker/.test(e));chk('sayfa hatası yok',!e2.length);console.log(e2.join('|'));
console.log(ok?'OK coin-symmetry':'FAIL');await b.close();process.exit(ok?0:1)})();
