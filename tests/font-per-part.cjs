// v739: Ayarlar > Görünüm > YAZI TİPİ — ders metni / kelime altı / kelime listesi / hızlı bakış ayrı ayrı; en/de/ru, metin okuyucu (video aynı CSS seçicilerini kullanır).
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1500);await p.reload();await p.waitForTimeout(1500);
const T={en:['The soothing power of books. We read every day.','soothing','yatıştırıcı'],de:['Ich lese ein gutes Buch. Wir lernen jeden Tag.','Buch','kitap'],ru:['Я читаю книгу. Мы учимся каждый день.','книгу','kitap']};
for(const l of ['en','de','ru']){
 await p.evaluate(([l,t])=>{D.readerPrefs={gloss:'all'};D.words={};D.words[wkey(l,t[1].toLowerCase())]={w:t[1].toLowerCase(),tr:t[2],s:1,lv:2};setAppLang(l);D.courses=[{id:'c1',l,n:'K'}];D.texts=[{id:'t1',l,c:'c1',n:'Own',t:t[0],trs:{0:'Çeviri bir.',1:'Çeviri iki.'}}];D.vtr=true;save();cur=0;mode='read';tab='lesson';draw();applyReaderPrefs();window.readerPrefTab='theme';window.rpFontK='main';readerPrefsMenu()},[l,T[l]]);
 await p.waitForTimeout(300);
 // menü: 5 parça (ilki tam genişlik), ızgara simetrik, pencere açık kalır
 const m=await p.evaluate(()=>{const bs=[...document.querySelectorAll('#sh2 details.rp-sec[data-k="YAZI TİPİ"] .rp-font-part button')];document.querySelector('#sh2 details.rp-sec[data-k="YAZI TİPİ"]').open=true;const r=bs.map(x=>x.getBoundingClientRect());return{n:bs.map(x=>x.textContent),w:r.map(x=>Math.round(x.width)),on:bs.filter(x=>x.classList.contains('on')).length}});
 assert.deepEqual(m.n,['Ders metni','Çeviri','Kelime altı','Kelime listesi','Kelime penceresi']);assert(new Set(m.w.slice(1)).size===1&&m.w[0]>m.w[1]*2&&m.on===1,JSON.stringify(m));
 const pick=async(part,font)=>{await p.evaluate(k=>rpFontPart(k),part);await p.evaluate(f=>document.querySelector('#sh2 .reader-fonts [data-font="'+f+'"]').click(),font);await p.waitForTimeout(120);assert(await p.$('#sh2 .reader-fonts'),'menü kapandı')};
 await pick('main','book');await pick('translation','cond');await pick('gloss','mono');await pick('list','serif');await pick('peek','fun');
 const s=await p.evaluate(()=>{const rp=readerPrefs(),sum=document.querySelector('#sh2 details.rp-sec[data-k="YAZI TİPİ"] .rp-sec-v').textContent,pv=document.querySelector('#sh2 .rp-preview'),ff=q=>getComputedStyle(pv.querySelector(q)).fontFamily;return{font:rp.font,ap:rp.appearance,sum,pvS:ff('.rp-pv-s'),pvT:ff('.rp-pv-t'),pvG:ff('.rp-pv-w i'),pvL:ff('.rp-pv-l b'),size:rp.size,ls:rp.listSize,gs:rp.glSize}});
 assert.equal(s.font,'book');assert.deepEqual(s.ap,{translation:{font:'cond'},gloss:{font:'mono'},list:{font:'serif'},peek:{font:'fun'}});
 assert(/Kelime penceresi · Komik/.test(s.sum),s.sum);assert(/Palatino/.test(s.pvS)&&/condensed/.test(s.pvT)&&/monospace/.test(s.pvG)&&/Georgia/.test(s.pvL),JSON.stringify(s));
 assert(s.ls===undefined&&s.gs===undefined&&s.size===17,'boyutlar değişmemeli');
 // gerçek ders metni
 await p.evaluate(()=>{document.querySelector('#sh2').remove();lxRerender()});await p.waitForTimeout(500);
 const g=await p.evaluate(()=>{const w=document.querySelector('#txt .w.hasgl'),t=document.querySelector('#txt');return w&&{txt:getComputedStyle(t).fontFamily,gl:getComputedStyle(w,'::after').fontFamily,glSize:parseFloat(getComputedStyle(w,'::after').fontSize),ts:parseFloat(getComputedStyle(w).fontSize)}});
 assert(g,'kelime altı anlam yok ('+l+')');assert(/Palatino/.test(g.txt)&&/monospace/.test(g.gl),JSON.stringify(g));assert(Math.abs(g.glSize-g.ts*.4)<.6,'kelime altı boyutu aynı kalmalı '+JSON.stringify(g));
 // hızlı bakış balonu
 await p.evaluate(()=>{const w=document.querySelector('#txt .w.hasgl');w.click()});await p.waitForTimeout(400);
 const k=await p.evaluate(()=>{const pk=document.getElementById('lxpk');return pk&&{f:getComputedStyle(pk).fontFamily,c:getComputedStyle(pk.querySelector('b,span,div')).fontFamily}});
 assert(k&&/Comic|casual/.test(k.f)&&/Comic|casual/.test(k.c),'balon '+JSON.stringify(k));
 await p.evaluate(()=>{const pk=document.getElementById('lxpk');if(pk)pk.remove()});
 // cümle modu kelime listesi
 await p.evaluate(()=>{D.texts[0].si=0;mode='sent';draw()});await p.waitForTimeout(700);
 const L=await p.evaluate(()=>{const e=document.querySelector('.vswr b'),s=document.querySelector('.vswr small');return e&&{b:getComputedStyle(e).fontFamily,s:s&&getComputedStyle(s).fontFamily,px:parseFloat(getComputedStyle(e).fontSize)}});
 assert(L&&/Georgia/.test(L.b)&&(!L.s||/Georgia/.test(L.s)),'liste '+JSON.stringify(L));assert(Math.abs(L.px-17*.8)<.8,'liste boyutu aynı kalmalı '+JSON.stringify(L));
 // cümle çevirisi: cümle modu (#trb), metin okuyucu (.rdtr) ve video (satır/sayfa/cümle) kendi yazı tipinde, boyut aynı
 const tf=q=>p.evaluate(q=>{const e=document.querySelector(q);return e&&{t:e.textContent.trim(),f:getComputedStyle(e).fontFamily}},q);
 const tS=await tf('#trb');assert(tS&&/condensed/.test(tS.f),'cümle modu çevirisi '+JSON.stringify(tS));
 await p.evaluate(()=>{mode='read';draw()});await p.waitForTimeout(600);
 const tR=await tf('#txt .rdtr');assert(tR&&/condensed/.test(tR.f),'okuyucu çevirisi '+JSON.stringify(tR));
 for(const c of ['<div id="vls"><div class="vs"><div class="str">a</div></div></div>','<div id="vsent"><div class="str">a</div></div>','<div id="vpage"><span class="str vps-tr">a</span></div>']){
  const f=await p.evaluate(h=>{const d=document.createElement('div');d.innerHTML=h;document.querySelector('#v').append(d);const f=getComputedStyle(d.querySelector('.str')).fontFamily;d.remove();return f},c);assert(/condensed/.test(f),'video çevirisi '+c+f)}
 // geri al: ders metniyle aynı
 await p.evaluate(()=>{window.readerPrefTab='theme';window.rpFontK='gloss';readerPrefsMenu();document.querySelector('#sh2 .rp-font-same').click()});
 const z=await p.evaluate(()=>({ap:readerPrefs().appearance,on:document.querySelector('#sh2 .reader-fonts .on').dataset.font,hid:document.querySelector('#sh2 .rp-font-same').hidden}));
 assert.deepEqual(z.ap,{translation:{font:'cond'},list:{font:'serif'},peek:{font:'fun'}});assert(z.on==='book'&&z.hid,JSON.stringify(z));
 await p.evaluate(()=>{const s=document.querySelector('#sh2');if(s)s.remove()});
}
assert.deepEqual(er,[]);console.log('PASS font-per-part en/de/ru');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
