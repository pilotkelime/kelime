// v915: TEK DİL KAYDI. Dile bağlı her bilgi (ad, bayrak, ses, alfabe, örnek, sözlük bağlantısı) buradan okunur.
// YENİ DİL EKLEMEK: LX_LANG_DB'ye bir kayıt + (varsa) freq-<dil>.txt. Başka dosyaya dokunmak gerekmez; kart, puan, tekrar ve takip bütün dillerde aynı kodla çalışır.
// Alanlar: n Türkçe ad · e İngilizce ad (yapay zekâ istemleri) · own dilin kendi adı · s kısa kod · f bayrak · tts okuma sesi · v sesle arama · az sözlük harf çubuğu
//   one tek harfli gerçek kelimeler · sc yazı (harf) kalıbı: metnin dilini tanımak için · core 1 = ilk kurulumda açık gelir · rv Reverso dil adı · wk Vikisözlük
//   smp örnekler: day [günün kelimesi (sözlük boşken), Türkçesi], w kelime, tr Türkçesi, read 4 kelimelik cümle, sent [cümle, kelime, Türkçe], mean [kelime, İngilizce, eş anlamlı, ikinci Türkçe], gl [önce, işaretli, sonra, kök], voice ses denemesi
const LX_LANG_DB={
 en:{n:'İngilizce',e:'English',own:'English',s:'EN',f:'🇬🇧',tts:'en-US',v:'en-GB',az:'ABCDEFGHIJKLMNOPQRSTUVWXYZ',one:'ai',core:1,rv:'english',wk:'en',
  smp:{w:'book',read:['I','read','this','book'],sent:['I read a book.','book','kitap'],mean:['book','a written work','','rezervasyon yapmak'],gl:['The ','soothing',' power of books','soothing'],voice:'Hello! This is how this voice sounds.',day:['serendipity','beklenmedik güzel keşif']}},
 de:{n:'Almanca',e:'German',own:'Deutsch',s:'DE',f:'🇩🇪',tts:'de-DE',v:'de-DE',az:'ABCDEFGHIJKLMNOPQRSTUVWXYZ',core:1,rv:'german',wk:'de',
  smp:{w:'Buch',read:['Ich','lese','ein','Buch'],sent:['Ich lese ein Buch.','Buch','kitap'],mean:['Buch','book','das Werk','defter'],gl:['Die ','beruhigende',' Kraft der Bücher','beruhigend'],voice:'Hallo! So klingt diese Stimme.',day:['Fernweh','uzaklara özlem duyma']}},
 ru:{n:'Rusça',e:'Russian',own:'Русский',s:'RU',f:'🇷🇺',tts:'ru-RU',v:'ru-RU',az:'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЫЭЮЯ',one:'аивкосуя',sc:/[\u0400-\u04FF]/,core:1,rv:'russian',wk:'ru',
  smp:{w:'книга',read:['Я','читаю','эту','книгу'],sent:['Я читаю книгу.','книгу','kitap'],mean:['книга','book','том','defter'],gl:['','Успокаивающая',' сила книг','успокаивающий'],voice:'Привет! Вот как звучит этот голос.',day:['тоска','derin özlem, iç sıkıntısı']}},
 el:{n:'Yunanca',e:'Greek',own:'Ελληνικά',s:'EL',f:'🇬🇷',tts:'el-GR',v:'el-GR',az:'ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ',one:'ηοήω',sc:/[\u0370-\u03FF\u1F00-\u1FFF]/,rv:'greek',wk:'el',
  smp:{w:'βιβλίο',read:['Εγώ','διαβάζω','αυτό','το βιβλίο'],sent:['Διαβάζω ένα βιβλίο.','βιβλίο','kitap'],mean:['βιβλίο','book','τόμος','defter'],gl:['Η ','καταπραϋντική',' δύναμη των βιβλίων','καταπραϋντικός'],voice:'Γεια σου! Έτσι ακούγεται αυτή η φωνή.',day:['φιλοξενία','konukseverlik']}},
 es:{n:'İspanyolca',e:'Spanish',own:'Español',s:'ES',f:'🇪🇸',tts:'es-ES',v:'es-ES',az:'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ',one:'aeouy',rv:'spanish',wk:'es',
  smp:{w:'libro',read:['Yo','leo','este','libro'],sent:['Leo un libro.','libro','kitap'],mean:['libro','book','obra','defter'],gl:['El ','relajante',' poder de los libros','relajante'],voice:'¡Hola! Así suena esta voz.',day:['sobremesa','yemekten sonra sofrada sohbet']}}
};
const LX_LANG_ALL=Object.keys(LX_LANG_DB),LX_LANG_CORE=LX_LANG_ALL.filter(l=>LX_LANG_DB[l].core);
const lxLangIs=l=>Object.prototype.hasOwnProperty.call(LX_LANG_DB,l);
// Kayıtta olmayan kod (eski veri, elle içe aktarma) için İngilizceye DÜŞÜLMEZ: adı kodun kendisidir, dile özel kural uygulanmaz.
function lxLang(l){return LX_LANG_DB[l]||{n:String(l||'').toUpperCase(),e:String(l||''),own:String(l||''),s:String(l||'').toUpperCase(),f:'',tts:String(l||'en'),v:String(l||'en'),az:LX_LANG_DB.en.az,smp:LX_LANG_DB.en.smp}}
const lxLangTr=l=>lxLang(l).n,lxLangEn=l=>lxLang(l).e,lxLangFlag=l=>lxLang(l).f,lxLangTts=l=>lxLang(l).tts;
const lxLangSmp=(l,k)=>(lxLang(l).smp||{})[k]||LX_LANG_DB.en.smp[k];
// {kod: alan} haritası (eski FLAG / LNAME gibi tabloların yerine); extra ile Türkçe gibi öğrenilmeyen diller eklenir
const lxLangMap=(k,extra)=>{const o={};for(const l of LX_LANG_ALL)o[l]=LX_LANG_DB[l][k];return Object.assign(o,extra||{})};
// Metnin yazısından dil: Kiril → ru, Yunan → el. Latin yazılı diller sık kelimelerle ayrılır (importer.js / weblesson.js).
function lxScriptLang(chars){if(!chars||!chars.length)return'';for(const l of LX_LANG_ALL){const re=LX_LANG_DB[l].sc;if(re&&chars.filter(c=>re.test(c)).length>chars.length*0.4)return l}return''}
// ---- Kullanıcının dilleri: D.langs (sıralı liste). Uygulamadaki bütün dil seçiciler LX_APP_LANGS'i okur; liste yerinde güncellenir.
const LX_APP_LANGS=LX_LANG_CORE.map(l=>[l,LX_LANG_DB[l].s,LX_LANG_DB[l].n]);
function lxLangs(){return LX_APP_LANGS.map(x=>x[0])}
// Açılışta ve eşitlemeden sonra: liste yoksa ilk kurulum dilleri; verisi (kelimesi ya da dersi) olan dil listede yoksa kendiliğinden girer
// (başka cihazda eklenen dil buraya dersle birlikte gelir). Kullanıcının listeden kaldırdığı dil (D.langOff) verisi olsa da geri gelmez.
function lxLangsInit(){if(typeof D==='undefined'||!D)return false;const off=D.langOff&&typeof D.langOff==='object'?D.langOff:(D.langOff={});
 let a=Array.isArray(D.langs)?D.langs.filter((l,i,x)=>lxLangIs(l)&&x.indexOf(l)===i&&!off[l]):null;const first=!a;if(first)a=LX_LANG_CORE.filter(l=>!off[l]);
 const has=new Set();for(const t of D.texts||[])if(t&&t.l)has.add(t.l);if(D.words){const seen={};for(const k in D.words){const p=k.slice(0,k.indexOf(':'));if(!seen[p]){seen[p]=1;has.add(p)}}}
 for(const l of LX_LANG_ALL)if(has.has(l)&&!a.includes(l)&&!off[l])a.push(l);
 if(!a.length)a=[lxLangIs(D.lang)?D.lang:'en'];
 const ch=first||!Array.isArray(D.langs)||D.langs.join()!==a.join();D.langs=a;LX_APP_LANGS.length=0;for(const l of a)LX_APP_LANGS.push([l,LX_LANG_DB[l].s,LX_LANG_DB[l].n]);
 if(!a.includes(D.lang))D.lang=a[0];return ch}
function lxLangAdd(l){if(!lxLangIs(l))return false;if(D.langOff)delete D.langOff[l];if(!Array.isArray(D.langs))lxLangsInit();if(!D.langs.includes(l))D.langs.push(l);lxLangsInit();return true}
// Listeden kaldırma veriyi SİLMEZ: kelimeler, dersler ve ilerleme durur; dil yeniden eklenince olduğu gibi geri gelir.
function lxLangHide(l){if(!Array.isArray(D.langs)||D.langs.length<2||!D.langs.includes(l))return false;(D.langOff=D.langOff||{})[l]=Date.now();D.langs=D.langs.filter(x=>x!==l);lxLangsInit();return true}
// ---- Arayüz: üst çubuk, "Dil ekle" penceresi, dil menüsü (bütün ekranlarda aynı pencere)
// Üst çubuk: 3 dile kadar yan yana düğmeler; daha çok dilde tek düğme (geçerli dil), dokununca dil penceresi açılır (çubuk taşmaz).
function lxLangBar(){const e=document.getElementById('appLang');if(!e||typeof D==='undefined'||!D)return;const cur=typeof lang==='function'?lang():'en',many=LX_APP_LANGS.length>3,key=(many?cur+'|':'')+LX_APP_LANGS.map(x=>x[0]).join();if(e.dataset.k!==key){e.dataset.k=key;
 e.innerHTML=many?`<button type="button" class="on app-lang-one" data-l="${cur}" aria-label="Dil: ${lxLangTr(cur)}. Değiştirmek için dokun" onclick="lxLangSheet()">${lxLang(cur).s}<svg class="lx-i solo" viewBox="0 0 24 24" aria-hidden="true"><use href="#lxi-chevron"/></svg></button>`
  :LX_APP_LANGS.map(([k,s,n])=>`<button type="button" data-l="${k}" aria-label="${n}" title="${n}" onclick="setAppLang('${k}')">${s}</button>`).join('')}
 e.querySelectorAll('button').forEach(b=>{const on=b.dataset.l===cur;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))})}
const lxLangCnt=l=>{let w=0,t=0;try{w=typeof knownRoots==='function'?knownRoots(l):0}catch(e){}for(const x of (typeof D!=='undefined'&&D&&D.texts)||[])if(x&&x.l===l)t++;return{w,t}};
const lxLangEmpty=l=>{for(const x of D.texts||[])if(x&&x.l===l)return false;const p=l+':';for(const k in D.words||{})if(k.startsWith(p))return false;return true};
function lxLangShut(){const m=document.getElementById('sh2');if(m)m.remove();const d=document.querySelector('details.lx-language[open]');if(d)d.open=false}
function lxLangSheet(){lxLangShut();try{lxLangsInit()}catch(e){}const cur=lang(),ic=n=>typeof lxIcon==='function'?lxIcon(n,'solo'):'',f=n=>Number(n).toLocaleString('tr'),mine=lxLangs(),rest=LX_LANG_ALL.filter(l=>!mine.includes(l)),m=document.createElement('div');m.id='sh2';
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh lsort lx-langsh" role="dialog" aria-label="Diller"><div class="lx-langsh-h"><b>Diller</b><button type="button" class="lx-langsh-x" aria-label="Kapat" onclick="this.closest('#sh2').remove()">${ic('close')}</button></div>
 <small>Dillerim</small>${mine.map(l=>{const c=lxLangCnt(l);return`<div class="lx-langrow${l===cur?' cur':''}"><button type="button" class="lx-langrow-m" data-l="${l}" aria-pressed="${l===cur}" onclick="lxLangGo('${l}')"><span class="lx-langrow-f" aria-hidden="true">${lxLangFlag(l)}</span><span class="lx-langrow-t"><b>${lxLangTr(l)}</b><i>${f(c.w)} bilinen kelime · ${f(c.t)} ders</i></span></button><button type="button" class="lx-langrow-a" aria-label="${lxLangTr(l)} seçenekleri" onclick="lxLangMenu('${l}')">${ic('more')}</button></div>`}).join('')}
 ${rest.length?`<small>Eklenebilir diller</small>${rest.map(l=>`<div class="lx-langrow"><button type="button" class="lx-langrow-m" data-add="${l}" onclick="lxLangGo('${l}',1)"><span class="lx-langrow-f" aria-hidden="true">${lxLangFlag(l)}</span><span class="lx-langrow-t"><b>${lxLangTr(l)}</b><i>${lxLang(l).own}</i></span></button><button type="button" class="lx-langrow-a add" aria-label="${lxLangTr(l)} ekle" onclick="lxLangGo('${l}',1)">${ic('plus')}</button></div>`).join('')}`:'<small>Eklenebilecek başka dil şimdilik yok.</small>'}
 <small class="lx-langsh-n">Her dilin kelimeleri, dersleri, tekrar sırası ve istatistikleri ayrıdır; kartlar ve puanlama bütün dillerde aynı çalışır.</small></div>`;document.body.append(m)}
// Dile geç (add=1: önce listeye ekle). Yeni eklenen dilde ders yoksa Keşfet açılır: ilk adım oradan ders seçmek.
function lxLangGo(l,add){if(!lxLangIs(l))return;const isNew=!lxLangs().includes(l);if(isNew&&!add)return;if(isNew)lxLangAdd(l);lxLangShut();const empty=lxLangEmpty(l);D.lang=l;try{if(typeof ast!=='undefined')ast.deck=''}catch(e){}
 if(typeof saveUi==='function')saveUi();if(isNew&&empty&&typeof go==='function'&&typeof depoScreen==='function'){go('depo');try{toast(lxLangFlag(l)+' '+lxLangTr(l)+' eklendi. İlk dersini buradan seç.',4200)}catch(e){}}else{if(typeof draw==='function')draw();if(isNew)try{toast(lxLangFlag(l)+' '+lxLangTr(l)+' eklendi')}catch(e){}}}
function lxLangMenu(l){const c=lxLangCnt(l),f=n=>Number(n).toLocaleString('tr'),cur=lang()===l,one=lxLangs().length<2,m=document.getElementById('sh2')||document.createElement('div');m.id='sh2';
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh lsort lx-langsh" role="dialog" aria-label="${lxLangTr(l)} seçenekleri"><div class="lx-langsh-h"><b>${lxLangFlag(l)} ${lxLangTr(l)}</b><button type="button" class="lx-langsh-x" aria-label="Geri" onclick="lxLangSheet()">${typeof lxIcon==='function'?lxIcon('back','solo'):''}</button></div><small>${f(c.w)} bilinen kelime · ${f(c.t)} ders</small>
 ${cur?'':`<button type="button" onclick="lxLangGo('${l}')"><span>Bu dile geç</span></button>`}
 <button type="button" data-hide="${l}" ${one?'disabled':''} onclick="lxLangHideAsk('${l}')"><span>Listeden kaldır</span></button>
 <small class="lx-langsh-n">${one?'Listede en az bir dil kalmalı.':'Listeden kaldırmak hiçbir şeyi silmez: kelimelerin, derslerin ve ilerlemen durur; dili yeniden eklediğinde olduğu gibi geri gelir.'}</small></div>`;if(!m.isConnected)document.body.append(m)}
function lxLangHideAsk(l){if(!lxLangHide(l))return;if(typeof saveUi==='function')saveUi();if(typeof draw==='function')draw();lxLangSheet();try{toast(lxLangTr(l)+' listeden kaldırıldı. Verilerin duruyor.',3200)}catch(e){}}
