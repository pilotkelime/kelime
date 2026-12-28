// v1107 (kılavuz K35, Pilot 28.12 09:21: "like-minded olması gereken sadece minded alınmış"): TİRELİ KELİME BÜTÜNDÜR.
// 1) LingQ tireli kelimeyi parçalıyordu (like-minded → minded). Yalnız bileşik içinde yaşayan yarımlar bütün kelimeye çevrilir: yarımın seviyesi, tekrarı, resmi ve cümlesi bütün kelimeye geçer; yarım kart silinmez, Lexi'den çekilir (askı).
//    Bütün kelime zaten kartlıysa yalnız yarım çekilir. Tek başına da kelime olanlar (volt, refundable) listede yoktur. Bilinen (✓) karta ve cümlesi değişmiş karta dokunulmaz.
// 2) Metindeki özel tireler (U+2010, U+2011) normal tireye çevrilir, gizli heceleme işareti (U+00AD) çıkarılır; önce kelimeyi ikiye bölüyorlardı. Okuma yeri ve çeviriler korunur. Bütün diller.
(function(){
const H={en:{
 committal:['non-committal'],minded:['like-minded'],seater:['two-seater'],upmanship:['one-upmanship'],duper:['super-duper'],begotten:['ill-begotten'],toothed:['wide-toothed'],sleeved:['long-sleeved'],quenching:['thirst-quenching'],nitty:['nitty-gritty'],criss:['criss-crossing'],
 decker:['double-decker','iki katlı otobüs','two-level bus','DOUBLE (çift) + DECK (kat) → çift katlı 🚌'],
 natured:['gentle-natured','uysal, yumuşak huylu','mild, good-tempered','GENTLE (nazik) + NATURE (huy) → yumuşak huylu'],
 hued:['golden-hued','altın renkli','gold-coloured, golden','GOLDEN (altın) + HUE (renk tonu) → altın renkli'],
 sightedness:['near-sightedness','miyopluk','myopia, short-sightedness','NEAR (yakın) + SIGHT (görme) → yalnız yakını görme: miyopluk 👓'],
 bodied:['full-bodied','dolgun, yoğun (tat, şarap, kahve)','rich, robust','FULL (dolu) + BODY (gövde) → dolgun gövdeli'],
 offs:['trade-offs','ödünleşimler, artı ve eksiler','compromises, balances','TRADE-OFF (takas) + -S → bir şeyi alırken ötekinden vazgeçme'],
 mindedness:['open-mindedness','açık fikirlilik','receptiveness, broad-mindedness','OPEN (açık) + MIND (zihin) + -NESS → açık fikirlilik'],
 starred:['Michelin-starred','Michelin yıldızlı','awarded Michelin stars','MICHELIN + STAR (yıldız) + -ED → Michelin yıldızlı'],
 handedly:['single-handedly','tek başına','alone, unaided','SINGLE (tek) + HAND (el) → tek elle, tek başına'],
 tongued:['sharp-tongued','sivri dilli','harsh, caustic','SHARP (keskin) + TONGUE (dil) → sivri dilli'],
 borne:['water-borne','suyla bulaşan, su yoluyla taşınan','carried by water','WATER (su) + BORNE ← bear (taşımak) → suyla taşınan'],
 panky:['hanky-panky','dalavere, gizli iş','mischief, trickery'],
 brained:['hare-brained','akılsızca, kuş beyinli','foolish, absurd','HARE (yabani tavşan) + BRAIN (beyin) → tavşan beyinli: akılsızca'],
 eared:['dog-eared','köşeleri kıvrılmış, yıpranmış (kitap, sayfa)','worn, shabby','DOG (köpek) + EAR (kulak) → köpek kulağı gibi kıvrık sayfa köşesi'],
 willed:['strong-willed','güçlü iradeli, azimli','determined, resolute','STRONG (güçlü) + WILL (irade) → güçlü iradeli'],
 turvy:['topsy-turvy','altüst, karmakarışık','upside down, in total disorder'],
 blooded:['red-blooded','ateşli, coşkulu, sıkı','spirited, vigorous','RED (kırmızı) + BLOOD (kan) → kanı kaynayan, ateşli'],
 chock:['chock-full','tıka basa dolu','packed, crammed'],
 lipped:['thin-lipped','ince dudaklı','having thin lips','THIN (ince) + LIP (dudak) → ince dudaklı'],
 hander:['left-hander','solak','lefty, southpaw'],
 eds:['op-eds','görüş yazıları, köşe yazıları','opinion pieces'],
 fledged:['full-fledged','tam gelişmiş, tam teşekküllü','fully developed'],
 haw:['yee-haw','yaşasın, hey (kovboy narası)','cowboy shout','YEE-HAW ≈ "yii-ho": kovboyun sevinç narası 🤠']
},de:{midlife:['Midlife-Crisis','orta yaş krizi','midlife crisis','MIDLIFE (orta yaş) + CRISIS (kriz) → orta yaş krizi','die Midlife-Crisis','Noun']}};
const X=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),plain=h=>String(h||'').replace(/<[^>]*>/g,''),cp=o=>o===undefined?undefined:JSON.parse(JSON.stringify(o));
function run(){if(typeof D==='undefined'||!D||!D.words)return 0;let n=0;
 for(const l in H)for(const half in H[l]){const hk=l+':'+half,w=D.words[hk],[full,tr,en,hint,head,pos]=H[l][half];
  if(!w||w.hyOk||+w.s!==1||w.of||w.sn||w.spl>1||(window.lxUed&&lxUed.open&&lxUed.open(w))||!plain(w.ex).toLowerCase().includes(full.toLowerCase()))continue;
  const fk=l+':'+full.toLowerCase(),o=D.words[fk],has=o&&(o.of||o.tr&&+o.s!==0),now=Date.now();if(!has&&!tr)continue;
  if(!has){const c=cp(w),b=h=>String(h||'').replace(new RegExp('((?:[\\p{L}\\p{N}]+-)*)<b>('+X(half)+')</b>((?:-\\p{L}+)*)','giu'),'<b>$1$2$3</b>');
   Object.assign(c,{w:full,tr,en,lem:undefined,nolink:1,flag:0,amod:now,hyFrom:hk});if(o){c.lv=o.lv||c.lv;c.addAt=o.addAt||c.addAt}if(hint)c.hint=hint;if(pos)c.pos=pos;for(const q of['fr','fy','fyn','def','alt','ar'])delete c[q];if(c.lem===undefined)delete c.lem;if(head)c.ar=head;c.ex=b(c.ex);
   const m=c.note&&D.models&&D.models[c.note.mid];if(m&&Array.isArray(m.flds)&&Array.isArray(c.note.f)){c.note.f=m.flds.map((q,i)=>{const v=c.note.f[i]||'';return q==='Kelime'?head||full:q==='Türkçe'?tr:q==='İngilizce'?en:q==='Cümle'?b(v):q==='Etiketler'&&hint?v.replace(/(💡 Hafıza ipucu<\/span>)[\s\S]*?(<\/div>)/,(z,a,e)=>a+hint+e):v});if(half==='borne')c.note.f=c.note.f.map(v=>String(v).replace('su yoluyla bulaşan','<b>su yoluyla bulaşan</b>').replace('<b>kaynatın</b>','kaynatın'));if(c.note.guid)c.note.guid+='-hy';delete c.note.nid;delete c.note.cid}
   if(Array.isArray(c.aiSenses)&&c.aiSenses[0])c.aiSenses[0].ex=b(c.aiSenses[0].ex);D.words[fk]=c}
  w.susp=true;w.hyOk=fk;if([1,2,12].includes(w.flag))w.flag=0;delete w.fr;delete w.fy;delete w.fyn;w.amod=now;n++}
 if(n){try{DV++;lemmaIdx=null}catch(_){}save()}return n}
// ---- metindeki özel tireler
const BAD=/[\u2010\u2011\u00ad]/,fx=s=>String(s).replace(/[\u2010\u2011]/g,'-').replace(/\u00ad/g,'');
function lesson(x){if(!x)return false;const C=Array.isArray(x.cues)?x.cues:[],tb=typeof x.t==='string'&&BAD.test(x.t);if(!tb&&!C.some(q=>q&&BAD.test(q.t||'')))return false;
 const sg=s=>window.lxTrSig?lxTrSig(s):'',S=()=>{try{return x.t?sentsOf(x).map(([a,b])=>sg(x.t.slice(a,b).trim())):[]}catch(_){return[]}},A=S(),ca=C.map(q=>q?sg(q.t):'');
 if(tb){if(x.po>0)x.po=fx(x.t.slice(0,x.po)).length;x.t=fx(x.t)}C.forEach(q=>{if(q&&BAD.test(q.t||''))q.t=fx(q.t)});
 const B=S(),cb=C.map(q=>q?sg(q.t):''),mv=(h,a,b)=>{if(h&&typeof h==='object')for(const i in h)if(h[i]===a[i]&&b[i])h[i]=b[i]};
 C.forEach((q,i)=>{if(q&&q.trh&&q.trh===ca[i])q.trh=cb[i]});if(A.length===B.length)mv(x.trh,A,B);for(const g of Object.values(x.translations||{}))if(g){mv(g.ch,ca,cb);if(A.length===B.length)mv(g.sh,A,B)}
 return true}
function lessons(){if(typeof D==='undefined'||!D)return 0;let n=0;for(const x of D.texts||[])if(lesson(x))n++;if(n){try{DV++}catch(_){}save()}return n}
window.lxTireli={run,lesson,lessons,fx,H};
const go=()=>{try{if(!window.booted||typeof D==='undefined')return setTimeout(go,1500);run();lessons()}catch(e){}};setTimeout(go,4000);
setInterval(()=>{try{if(window.booted&&document.visibilityState==='visible'&&!(typeof rv!=='undefined'&&rv)&&!(typeof tab!=='undefined'&&(tab==='lesson'||tab==='study')))run()}catch(e){}},6e5);
})();
