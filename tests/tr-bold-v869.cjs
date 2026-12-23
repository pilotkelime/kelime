// v869: örnek cümlenin Türkçe çevirisinde hedef kelimenin karşılığı her yüzeyde kalın (kelime penceresi/sözlük + çalışma kartı), en/de/ru
const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:384,height:832},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{const o={u:{},s:{}},K=h=>{const m=/class="lxtr"[^>]*>(.*?)<\/(?:span|div)>/s.exec(h);return m?m[1]:'NONE:'+String(h).slice(-400)},B=h=>[...String(h).matchAll(/<b>([^<]+)<\/b>/g)].map(x=>x[1]).join('|');
 // 1) kural: Türkçe ek ve ses olayları
 const U=[['Kitabı masaya koydu.','kitap','Kitabı'],['Okula gidiyor.','gitmek','gidiyor'],['Evi terk etti.','terk etmek','terk etti'],['Onu yarın bekliyorum.','beklemek','bekliyorum'],['Bana gerçeği söyledi.','söylemek, demek','söyledi'],
  ['Burnuna su kaçtı.','burun','Burnuna'],['Çocuğun rengi soldu.','renk','rengi'],['Bir şey yedi.','bir şey yemek','yedi'],['Hayır dedi ve gitti.','demek','dedi'],['Bu çok değerli bir etki.','etmek',''],['Ağacın altında durdu.','ağaç','Ağacın'],['Kanadı kırıldı.','kanat','Kanadı'],['Yardım ediyor.','yardım etmek','Yardım ediyor'],['Bu olay önemli.','olmak','']];
 U.forEach(([s,tr,exp])=>{o.u[s]=[B(trBold(esc(s),tr,0,1)),exp]});
 // çok anlamlı: kendi anlamı tutmazsa diğer anlam
 o.multi=B(trBold(esc('Bankada para yatırdı.'),'kıyı / banka',0,2));o.own=B(trBold(esc('Nehrin kıyısında banka var.'),'kıyı / banka',0,2));
 o.keep=lxTrHl('Zaten <b>kalın</b> var.',1,{tr:'x'},0,1);o.raw=lxTrHl('Düz <b>etiketli</b> kayıt.',0,{tr:'x'},0,1);
 // 2) yüzeyler × diller
 const m=BUILTIN;D.models={1:{...m,id:1,flds:['Kelime','Resim','Cümle','Türkçe','İngilizce','Etiketler'],tmpls:[{name:'k',qfmt:m.qfmt,afmt:m.afmt}],css:m.css}};
 const C={en:['book','I read the book 📖.','Kitabı okudum.','kitap'],de:['gehen','Er geht 🚶 zur Schule.','Okula gidiyor.','gitmek'],ru:['книга','Я читаю книгу 📖.','Kitabı okuyorum.','kitap']};
 for(const l of Object.keys(C)){const[w,ex,tr,mean]=C[l],x=o.s[l]={};D.lang=l;D.words={};
  // a) notsuz düz kayıt
  const plain={w,l,s:1,lv:1,tr:mean,en:'x',ex,extr:tr,deck:'D'};D.words[l+':'+w]=plain;
  x.sheetPlain=B(pairsHtml(plain,plain,null,w).split('class="str"')[1]);x.cardPlain=B(K(await cardHtml(plain,true,true)));
  // b) notlu kart, çeviride kalın yok
  const note={...plain,note:{mid:1,ord:0,f:[w,'','<div>'+ex+' <span>🇹🇷</span><span style="display:none">'+tr+'</span></div>',mean,'x','']}};
  x.sheetNote=B(pairsHtml(note,note,null,w).split('class="str"')[1]);x.cardNote=B(K(await cardHtml(note,true,true)));
  // c) ana kartta kalın var, anlam kartında düz metne inmiş (anlamdan bulunamayacak karşılık: "eser")
  const par={w,l,s:1,lv:1,tr:'kitap / rezervasyon',en:'a / b',deck:'D',note:{mid:1,ord:0,f:[w,'','<div>1. '+ex+' <span>🇹🇷</span><span style="display:none">Bu <b>eseri</b> okudum.</span><br>2. X <span>🇹🇷</span><span style="display:none">Y</span></div>','kitap / rezervasyon','a / b','']}};
  D.words[l+':'+w]=par;const kid={w,l,s:1,lv:1,tr:'kitap',en:'a',ex,extr:'Bu eseri okudum.',deck:'D',of:l+':'+w,sn:1};D.words[l+':'+w+'#1']=kid;
  x.sheetKid=B(pairsHtml(kid,kid,null,w).split('class="str"')[1]);x.cardKid=B(K(await cardHtml(kid,true,true)));
  // d) iki resimli çok anlamlı kart (yan yana düzen)
  const two={w,l,s:1,lv:1,tr:mean+' / rezervasyon',en:'a / b',ex:ex+' / Zweite 📌.',extr:tr+' / Rezervasyonu yaptım.',imgs:['1.jpg','2.jpg'],img:'1.jpg',deck:'D'};
  const pf=pairField(two)||'';x.pair=B(pf.replace(/<b class="pcn">[^<]*<\/b>/g,''));
  // e) kayıtlı çeviri yok → anlık çeviri kalın
  const none={w,l,s:1,lv:1,tr:mean,en:'x',ex,deck:'D'};const hh=pairsHtml(none,none,null,w);x.need=/data-need="1" data-trm="[^"]+" data-i="0" data-n="1"/.test(hh)}
 return o});
console.log(JSON.stringify(r,null,1));
for(const[s,[got,exp]]of Object.entries(r.u))assert.equal(got,exp,s);
assert.equal(r.multi,'Bankada');assert.equal(r.own,'kıyısında');assert.equal(r.keep,'Zaten <b>kalın</b> var.');assert.equal(r.raw,'Düz <b>etiketli</b> kayıt.');
for(const l of ['en','de','ru']){const x=r.s[l],e=l==='de'?'gidiyor':'Kitabı';assert.equal(x.sheetPlain,e,l+' sheetPlain');assert.equal(x.cardPlain,e,l+' cardPlain');assert.equal(x.sheetNote,e,l+' sheetNote');assert.equal(x.cardNote,e,l+' cardNote');assert.equal(x.sheetKid,'eseri',l+' sheetKid');assert.equal(x.cardKid,'eseri',l+' cardKid');assert.ok(x.pair.includes(e)&&x.pair.includes('Rezervasyonu'),l+' pair '+x.pair);assert.ok(x.need,l+' need')}
assert.deepEqual(errs,[]);console.log('OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
