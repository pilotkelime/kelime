// Sözlükte: kelime penceresinde 🟥/🟨 bayrak düğmeleri (aç/kapa); çoklu seçim (☑ Seç ya da basılı tut) ile seçilenlere toplu kırmızı/sarı bayrak ve kaldırma; kırmızı bayraklılar Kart onarımı sayısına yansır
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',hasTouch:true})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
await p.route(/translate|wiktionary|youtube|googleapis|ytimg|wikipedia|mymemory/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{D.lang='de';D.words={};['wettbewerb','lateinisch','haus','baum','floh'].forEach((w,i)=>D.words['de:'+w]={w,l:'de',s:1,lv:2,tr:'anlam'+i,ex:'Der '+w+' ist hier.'});save();DV++;go('dict');await new Promise(r=>setTimeout(r,700));
 const o={};const row=k=>document.querySelector('#dlist .drow[data-k="'+k+'"]');
 row('de:wettbewerb').click();await new Promise(r=>setTimeout(r,700));o.flagRow=!!document.getElementById('lxflags');o.noGreenRow=document.querySelectorAll('#lxflags button').length===2&&!document.querySelector('#lxflags button[data-f="3"]');document.querySelector('#lxflags button[data-f="1"]').click();o.dotNow=!!row('de:wettbewerb').querySelector('.dflag.f1');o.f1=D.words['de:wettbewerb'].flag;document.querySelector('#lxflags button[data-f="1"]').click();o.f0=D.words['de:wettbewerb'].flag;document.querySelector('#lxflags button[data-f="1"]').click();document.getElementById('sh').innerHTML='';
 // çoklu seçim
 document.querySelector('.dselbtn').click();row('de:lateinisch').click();row('de:haus').click();o.bar=document.getElementById('dselbar').querySelector('b').textContent;o.selCls=document.querySelectorAll('#dlist .drow.dsel-on').length;o.noCard=!document.querySelector('#sh .lvl');
 [...document.querySelectorAll('#dselbar button')].find(b=>/Resim hatası/.test(b.textContent)).click();await new Promise(r=>setTimeout(r,50));o.dotsNow=['lateinisch','haus'].every(w=>row('de:'+w).querySelector('.dflag.f1'));o.flags=['lateinisch','haus','baum'].map(w=>D.words['de:'+w].flag||0);o.barGone=!document.getElementById('dselbar');
 o.redCount=lxFlagCount(1,'de');
 // basılı tutma ile seçim + kaldır
 const rr=row('de:haus');rr.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));await new Promise(r=>setTimeout(r,700));rr.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}));rr.click();o.lpSel=window.dSel&&dSel.has('de:haus');[...document.querySelectorAll('#dselbar button')].find(b=>/kaldır/.test(b.textContent)).click();o.hausAfter=D.words['de:haus'].flag;
 // yeşil (kontrol edildi) + süzgeç
 // v767: yeşil 'Kontrol edildi' düğmesi kalktı (kelime penceresi, seçim çubuğu, süzgeç); eski yeşil kayıtlar durur ve 'kontrol edilmedi' süzgecinde sayılmaz
 dSelStart('de:baum');dSel.add('de:floh');dSelBar();o.noGreenBar=![...document.querySelectorAll('#dselbar button')].some(b=>/Kontrol edildi/.test(b.textContent));dSelEnd();D.words['de:baum'].flag=3;D.words['de:floh'].flag=3;o.green=['baum','floh'].map(w=>D.words['de:'+w].flag);D.df={...dfo(),flag:'unchk'};save();draw();await new Promise(r=>setTimeout(r,500));o.unchk=[...document.querySelectorAll('#dlist .drow')].map(r=>r.dataset.k.slice(3)).sort().join(',');D.df={...dfo(),flag:'grn'};draw();await new Promise(r=>setTimeout(r,500));o.grnOff=dfo().flag;o.grn=document.querySelectorAll('#dlist .drow').length;o.dot=document.querySelectorAll('#dlist .dflag.f3').length;D.df={...dfo(),flag:'all'};save();
 row('de:haus')&&0;
 // v672: toplu silme (onaylı): kök + anlam kartı gider, bağlı biçimin bağı çözülür
 {D.words['de:zzsil']={w:'zzsil',l:'de',s:1,lv:1,tr:'a / b'};D.words['de:zzsil#1']={w:'zzsil',l:'de',of:'de:zzsil',sn:1,tr:'a'};D.words['de:zzsile']={w:'zzsile',l:'de',s:1,of:'de:zzsil'};
  window.dSel=new Set(['de:zzsil']);dSelBar();o.delBtn=!!document.querySelector('#dselbar button.del');
  window.confirm=()=>false;dSelDel();o.delCancel=!!D.words['de:zzsil'];window.dSel=new Set(['de:zzsil']);
  window.confirm=()=>true;dSelDel();o.delDone=!D.words['de:zzsil']&&!D.words['de:zzsil#1']&&!!D.words['de:zzsile']&&!D.words['de:zzsile'].of&&!document.getElementById('dselbar');delete D.words['de:zzsile']}
 // v673: boş kayıt temizliği — yalnız içi tamamen boş olanlar
 {D.words['de:zzbos']={w:'zzbos',l:'de',s:0};/* v735: a bare known/learning word is the user's status, not an empty record */D.words['de:zzdolu']={w:'zzdolu',l:'de',s:2,ex:'Ein Satz.'};D.words['de:zzign']={w:'zzign',l:'de',s:3};
  const e=lxEmptyWords('de');o.emptyList=e.includes('de:zzbos')&&!e.includes('de:zzdolu')&&!e.includes('de:zzign')&&!e.includes('de:haus');
  window.confirm=()=>true;const before=Object.keys(D.words).length;lxEmptyClean();o.emptyDone=!D.words['de:zzbos']&&!!D.words['de:zzdolu']&&!!D.words['de:zzign']&&!!D.words['de:haus']&&Object.keys(D.words).length===before-e.length;delete D.words['de:zzdolu'];delete D.words['de:zzign']}
 go('lib');await new Promise(r=>setTimeout(r,300));o.barAfterLeave=!document.getElementById('dselbar');return o});
console.log(JSON.stringify(r),errs.slice(0,2));
chk('kelime penceresinde bayrak düğmeleri, aç/kapa',r.flagRow&&r.f1===1&&r.f0===0);
chk('☑ Seç ile seçim: kart açılmaz, 2 seçili',r.bar==='2 kelime seçili'&&r.selCls===2&&r.noCard);
chk('toplu kırmızı bayrak yalnız seçilenlere',JSON.stringify(r.flags)==='[1,1,0]'&&r.barGone);
chk('kırmızı bayrak sayısı (onarım ekranı) 3',r.redCount===3);
chk('basılı tutunca seçim, bayrağı kaldır',r.lpSel&&r.hausAfter===0);
chk('bayrak işareti listede hemen görünür',r.dotNow&&r.dotsNow);
chk('yeşil Kontrol edildi düğmesi yok (pencere + seçim çubuğu)',r.noGreenRow&&r.noGreenBar);
chk('süzgeç: kontrol edilmeyenler durur, yeşil süzgeç ve yeşil nokta yok',r.unchk==='haus,lateinisch,wettbewerb'&&r.grnOff==='all'&&r.grn===5&&r.dot===0);
chk('toplu silme: düğme, vazgeç, sil',r.delBtn&&r.delCancel&&r.delDone);
chk('boş kayıt temizliği yalnız boşları siler',r.emptyList&&r.emptyDone);
chk('sözlükten çıkınca seçim çubuğu kapanır',r.barAfterLeave);
chk('hata yok',!errs.filter(e=>!/onerror/.test(e)).length);
console.log(ok?'OK dict-flags':'FAIL');await b.close();process.exit(ok?0:1)})();
