// v915 (Pilot 24.12): "Dil ekle". Tek dil kaydı (langs.js) + kullanıcının dil listesi (D.langs).
// Ana sayfa dil menüsü → Dil ekle → Diller penceresi → Yunanca eklenir, uygulama o dile geçer (ders yoksa Keşfet).
// Yeni dilde ders okunur, kelime işaretlenir, kart sözlüğe ve Anki modunun deste listesine girer; var olan diller (en/de/ru) aynen çalışır.
// Listeden kaldırma veri silmez; kaldırılan dil verisi olsa da kendiliğinden geri gelmez, yeniden eklenince olduğu gibi döner.
// 412 ve 384 genişlik, açık/koyu: yana taşma yok, penceredeki düğmeler simetrik.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
for(const W of[412,384])for(const th of['light','dark']){const id=W+'/'+th,cx=await b.newContext({viewport:{width:W,height:915},hasTouch:true,isMobile:true,serviceWorkers:'block'}),p=await cx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
 await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 // 1) ilk kurulum: üç dil; kayıt dört dili tanır
 let s=await p.evaluate(th=>{document.documentElement.dataset.theme=th;for(const l of['en','de','ru'])for(let i=0;i<12;i++)D.words[l+':w'+i]={w:'w'+i,l,s:i%3?1:2,lv:1+i%4,tr:'anlam',en:'syn',ex:'A w here.'};DV++;D.lang='en';tab='lib';libView='home';draw();
  return{langs:D.langs,app:LX_APP_LANGS.map(x=>x.join('|')),all:LX_LANG_ALL,names:[lxLangTr('el'),lxLangEn('el'),lxLangTts('el'),lxLangEn('ru'),lxLangTts('de'),LNAME.el,FLAG.el],bar:document.querySelectorAll('#appLang button').length}},th);
 assert.deepStrictEqual(s.langs,['en','de','ru'],id);assert.deepStrictEqual(s.app,['en|EN|İngilizce','de|DE|Almanca','ru|RU|Rusça'],id);assert.ok(s.all.includes('el'),id);
 assert.deepStrictEqual(s.names,['Yunanca','Greek','el-GR','Russian','de-DE','Yunanca','🇬🇷'],id);assert.strictEqual(s.bar,3,id+' üst çubuk 3 düğme');
 // 2) ana sayfa menüsü: üç dil + Dil ekle
 await p.evaluate(()=>{document.querySelector('details.lx-language').open=true});await p.waitForTimeout(150);
 s=await p.evaluate(()=>({rows:[...document.querySelectorAll('.lx-language-menu button')].map(e=>e.dataset.l||e.className),sw:document.scrollingElement.scrollWidth}));
 assert.deepStrictEqual(s.rows,['en','de','ru','lx-lang-add'],id);assert.ok(s.sw<=W,id+' menü yana taşıyor');
 await p.tap('.lx-lang-add');await p.waitForTimeout(500);
 s=await p.evaluate(()=>{const R=e=>e.getBoundingClientRect(),sh=document.querySelector('#sh2 .lx-langsh'),h=R(sh.querySelector('.lx-langsh-h')),t=R(sh.querySelector('.lx-langsh-h>b')),x=R(sh.querySelector('.lx-langsh-x')),S=R(sh);
  return{mine:[...sh.querySelectorAll('.lx-langrow-m[data-l]')].map(e=>e.dataset.l),add:[...sh.querySelectorAll('[data-add]')].map(e=>e.dataset.add),cur:sh.querySelector('.lx-langrow.cur [data-l]').dataset.l,menuOpen:!!document.querySelector('details.lx-language[open]'),
   tc:Math.abs((t.left+t.right)/2-(S.left+S.right)/2),xc:Math.abs((x.top+x.bottom)/2-(h.top+h.bottom)/2),
   rows:[...sh.querySelectorAll('.lx-langrow')].map(r=>{const a=R(r.children[0]),c=R(r.children[1]);return[Math.round(a.left-S.left),Math.round(S.right-c.right),Math.round(a.height-c.height),c.width>=44&&c.height>=44]}),sw:document.scrollingElement.scrollWidth,fits:S.bottom<=innerHeight+1&&S.top>=0}});
 assert.deepStrictEqual(s.mine,['en','de','ru'],id);assert.deepStrictEqual(s.add,['el'],id);assert.strictEqual(s.cur,'en',id);assert.strictEqual(s.menuOpen,false,id+' açılır menü pencerenin altında açık kalmış');
 assert.ok(s.tc<1.5,id+' başlık ortada değil '+s.tc);assert.ok(s.xc<1.5,id+' kapat düğmesi başlıkla hizalı değil');assert.ok(s.sw<=W&&s.fits,id+' pencere taşıyor');
 for(const r of s.rows){assert.strictEqual(r[0],r[1],id+' satır kenar boşlukları eşit değil '+r);assert.ok(Math.abs(r[2])<=1&&r[3],id+' satır düğmeleri eşit boyda değil '+r)}
 // 3) Yunanca ekle: listeye girer, uygulama o dile geçer, ders yokken Keşfet açılır, üst çubuk tek düğmeye döner
 await p.tap('[data-add="el"]');await p.waitForTimeout(400);
 s=await p.evaluate(()=>({lang:D.lang,langs:D.langs,tab,sh:!!document.getElementById('sh2'),bar:[...document.querySelectorAll('#appLang button')].map(e=>e.textContent.trim()+(e.classList.contains('on')?'*':'')),sw:document.scrollingElement.scrollWidth,
  bw:(()=>{const a=document.getElementById('brandbar').getBoundingClientRect(),c=[...document.querySelectorAll('#brandbar .brandactions>*')].filter(e=>e.getClientRects().length).map(e=>e.getBoundingClientRect());return c.every(r=>r.right<=a.right+0.5&&r.left>=a.left-0.5)})()}));
 assert.strictEqual(s.lang,'el',id);assert.deepStrictEqual(s.langs,['en','de','ru','el'],id);assert.strictEqual(s.tab,'depo',id+' ders yokken Keşfet açılmalı');assert.strictEqual(s.sh,false,id);
 assert.deepStrictEqual(s.bar,['EL*'],id+' dört dilde üst çubuk tek düğme');assert.ok(s.sw<=W&&s.bw,id+' üst çubuk taşıyor');
 // 4) ana sayfa (boş dil): Keşfet düğmesi, günün kelimesi Yunanca; sonra ders + kelime
 await p.evaluate(()=>{tab='lib';libView='home';draw()});await p.waitForTimeout(250);
 s=await p.evaluate(()=>({empty:!!document.querySelector('.lx-empty-lang button'),txt:document.querySelector('#v').innerText,cur:document.querySelector('.lx-lang-current b').textContent,sw:document.scrollingElement.scrollWidth}));
 assert.ok(s.empty,id+' boş dilde Keşfet düğmesi yok');assert.ok(/φιλοξενία/.test(s.txt)&&!/serendipity/.test(s.txt),id+' günün kelimesi dilin kendi kelimesi değil');assert.strictEqual(s.cur,'EL',id);assert.ok(s.sw<=W,id);
 await p.evaluate(()=>{D.courses.push({id:'cel',l:'el',n:'Ελληνικά 1'});D.texts.push({id:'tel',l:'el',c:'cel',n:'Ο Μιχάλης',t:'Ο Μιχάλης σηκώνεται στις έξι κάθε πρωί. Φτιάχνει πρωινό και πίνει καφέ. Η Άννα διαβάζει ένα βιβλίο.'});DV++;save();openL(D.texts.findIndex(x=>x.id==='tel'))});await p.waitForTimeout(900);
 const ws=await p.$$('#txt .w, .w');assert.ok(ws.length>=15,id+' Yunanca ders kelimelere ayrılmadı');
 await ws[2].tap();await p.waitForSelector('#lxpk [data-q="1"]');await p.waitForTimeout(450);await p.tap('#lxpk [data-q="1"]');await p.waitForTimeout(400);
 s=await p.evaluate(()=>{const k=Object.keys(D.words).filter(k=>k.startsWith('el:'));const w=D.words[k[0]]||{};w.tr='kalkar';w.ex='Ο Μιχάλης σηκώνεται στις έξι.';DV++;return{k,s:w.s,lv:w.lv,cl:cardLang(w),fw:fwFor(w).length,tts:lxLangTts(cardLang(w))}});
 assert.deepStrictEqual(s.k,['el:σηκώνεται'],id+' kelime Yunanca anahtarıyla kaydedilmedi');assert.strictEqual(+s.s,1,id);assert.strictEqual(s.cl,'el',id);assert.strictEqual(s.tts,'el-GR',id);
 // 5) sözlük ve Anki modu: yeni dilin kelimesi ve destesi
 await p.evaluate(()=>{go('dict')});await p.waitForTimeout(500);
 s=await p.evaluate(()=>({rows:[...document.querySelectorAll('.drow')].map(e=>e.innerText).join(' | '),az:[...document.querySelectorAll('#azbar span')].slice(0,3).map(e=>e.textContent).join(''),sw:document.scrollingElement.scrollWidth,decks:adLangs()}));
 assert.ok(/σηκώνεται/.test(s.rows),id+' sözlükte Yunanca kelime yok');assert.strictEqual(s.az,'ΑΒΓ',id+' harf çubuğu Yunan alfabesi değil');assert.ok(s.sw<=W,id);assert.ok(s.decks.includes('el'),id+' Anki modunda Yunanca destesi yok');
 // 6) dil tanıma ve sözlük bağlantıları: Yunanca metin kendi diline gider; öteki diller değişmedi
 s=await p.evaluate(()=>({g:webLang('Ο Μιχάλης σηκώνεται στις έξι κάθε πρωί και πίνει καφέ.',''),r:webLang('Привет, как дела? Я читаю эту книгу каждый день.',''),e:webLang('The cat is on the table and it is not happy with this.',''),d:webLang('Der Hund ist nicht im Haus und die Katze ist auch nicht da.',''),
  wl:lxWordsLang(['βιβλίο','καφές','πρωί','σπίτι'],'en'),wr:lxWordsLang(['книга','дом','утро','кофе'],'en'),
  el:dictLinks('βιβλίο','','el'),en:dictLinks('book','','en'),ru:dictLinks('книга','','ru'),lem:[lemmaCands('βιβλία','el').length,lemmaCands('books','en').includes('book')],one:[lxCountable('η','el'),lxCountable('a','en'),lxCountable('x','en')]}));
 assert.deepStrictEqual([s.g,s.r,s.e,s.d,s.wl,s.wr],['el','ru','en','de','el','ru'],id+' dil tanıma');
 assert.ok(/translate\.google/.test(s.el)&&/el\.wiktionary/.test(s.el)&&!/tureng|cambridge|pons|yandex/i.test(s.el),id+' Yunanca sözlük bağlantıları');assert.ok(/tureng/i.test(s.en)&&/yandex/i.test(s.ru),id+' en/ru sözlük bağlantıları değişmiş');
 assert.deepStrictEqual(s.lem,[0,true],id);assert.deepStrictEqual(s.one,[true,true,false],id);
 // 7) dil menüsü: listeden kaldır veri silmez, kaldırılan dil kendiliğinden dönmez, yeniden eklenince olduğu gibi gelir
 await p.evaluate(()=>{tab='lib';libView='home';draw();lxLangSheet()});await p.waitForTimeout(500);/* yeni açılan pencere ilk 250 ms dokunuşu yutar (hayalet dokunuş koruması) */await p.tap('.lx-langrow-a[aria-label="Rusça seçenekleri"]');await p.waitForTimeout(500);
 s=await p.evaluate(()=>{const sh=document.querySelector('#sh2 .lx-langsh'),R=e=>e.getBoundingClientRect(),S=R(sh);return{btn:[...sh.querySelectorAll(':scope>button')].map(e=>e.innerText.trim()),eq:[...sh.querySelectorAll(':scope>button')].map(e=>Math.round(R(e).left-S.left)===Math.round(S.right-R(e).right)).every(Boolean),sw:document.scrollingElement.scrollWidth}});
 assert.deepStrictEqual(s.btn,['Bu dile geç','Listeden kaldır'],id);assert.ok(s.eq&&s.sw<=W,id+' dil menüsü simetrik değil');
 await p.tap('[data-hide="ru"]');await p.waitForTimeout(300);
 s=await p.evaluate(()=>{const n=Object.keys(D.words).filter(k=>k.startsWith('ru:')).length;D.words['ru:новый']={w:'новый',l:'ru',s:1,lv:1,tr:'yeni'};DV++;lxLangsInit();const a=D.langs.slice();lxLangGo('ru',1);return{n,a,after:D.langs.slice(),lang:D.lang,off:Object.keys(D.langOff||{}),tab,sheetMine:null}});
 assert.strictEqual(s.n,12,id+' listeden kaldırınca kelimeler silinmiş');assert.deepStrictEqual(s.a,['en','de','el'],id+' kaldırılan dil kendiliğinden döndü');assert.deepStrictEqual(s.after,['en','de','el','ru'],id);assert.strictEqual(s.lang,'ru',id);assert.deepStrictEqual(s.off,[],id);
 assert.notStrictEqual(s.tab,'depo',id+' kelimesi/dersi olan dile dönüşte Keşfet açılmamalı');
 // 8) son dil kaldırılamaz; geçersiz dil kodu listeyi bozmaz; başka cihazdan dersle gelen dil kendiliğinden listeye girer
 s=await p.evaluate(()=>{const o={};D.langs=['en'];D.langOff={de:1,ru:1,el:1};lxLangsInit();o.one=[lxLangHide('en'),D.langs.join()];D.langOff={};D.langs=['en','xx','en'];D.lang='zz';D.texts=D.texts.filter(t=>t.l!=='el');for(const k in D.words)if(!k.startsWith('en:'))delete D.words[k];lxLangsInit();o.fix=[D.langs.join(),D.lang];
  D.texts.push({id:'t9',l:'ru',c:'c9',n:'x',t:'Привет, мир'});lxLangsInit();o.auto=D.langs.join();setAppLang('el');o.set=[D.langs.join(),D.lang];return o});
 assert.deepStrictEqual(s.one,[false,'en'],id);assert.deepStrictEqual(s.fix,['en,de','en'],id+' (hazır Almanca örnek dersi olduğu için de listede)');assert.strictEqual(s.auto,'en,de,ru',id);assert.deepStrictEqual(s.set,['en,de,ru,el','el'],id);
 assert.deepStrictEqual(er,[],id+' sayfa hatası: '+er.join(' | '));await cx.close()}
await b.close();console.log('PASS lang-add-v915')})().catch(e=>{console.error(e);process.exit(1)});
