// EKRAN TANITIMLARI (Pilot 28.12 10:58: "Yeni kullanıcı için sıkmadan tanıtım olmalı. Her yeni açtığım sayfa için. Kullanım ve bilgi vermeli"). Kılavuz D5.
// Her ekran İLK açıldığında altta küçük bir kutu çıkar: ne işe yarar + en çok üç kısa ipucu. "Anladım" ile kapanır, bir daha gelmez. Ekranı kilitlemez; başka ekrana geçince kendiliğinden kalkar.
// Yalnız yeni kullanıcıda (boş kurulum ya da davetle gelen konuk) açık başlar; Ayarlar › Yardım'dan kapatılır ya da baştan gösterilir. Yeni ekran = S'ye bir satır.
// Kayıt cihazdadır (localStorage), eşitlemeye ve yedeğe karışmaz.
(function(){
const K='lexora-tanitim',rd=()=>{try{return JSON.parse(localStorage.getItem(K)||'null')}catch(e){return null}},wr=v=>{try{localStorage.setItem(K,JSON.stringify(v))}catch(e){}};
let st=rd();const C=(c,t)=>`<mark class="${c}">${t}</mark>`;
/* ekran: [simge, başlık, ne işe yarar, [[simge, ipucu], …]] */
const S={
home:['home','Ana sayfa','Her gün buradan başla.',[['bookopen','Son açtığın ders en üstte durur; dokununca kaldığın yerden sürer.'],['repeat','Günün tekrarı hazırsa altta görünür.'],['plus','Alttaki + ile kendi metnini, bir videoyu ya da web sayfasını ders yaparsın.']]],
lib:['bookopen','Kütüphane','Derslerin ve hazır dersler burada.',[['search','Keşfet’ten seviyene uygun bir ders seç, dokununca kütüphanene eklenir.'],['video','Videolu ve sesli dersler ayrı raflardadır.']]],
depo:['globe','Keşfet','Hazır derslerin ortak rafı.',[['level','Önce seviyeni, sonra bir kategori seç.'],['plus','Beğendiğin dersi eklersin; yalnız o iner, cihazın dolmaz.']]],
course:['folder','Kurs','Aynı konunun dersleri sırayla burada.',[['play','Bir derse dokun, okumaya başla.'],['checkc','Bitirdiğin ders ✓ ile işaretlenir.']]],
read:['bookopen','Okuma','Bilmediğin kelimeye dokunarak oku.',[['tag',C('b','mavi')+' yeni kelime, '+C('y','sarı')+' öğrendiğin kelime. Bildiklerin renksizdir.'],['swipe','Sayfayı sola kaydırınca sıradaki sayfa gelir.'],['play','Altta ▶ metni sana okur.']]],
scroll:['scroll','Kaydırma modu','Ders tek uzun sayfa olarak akar.',[['swipe','Aşağı kaydırarak oku.'],['play','▶ okurken metin de seninle ilerler.']]],
sent:['sentence','Cümle modu','Her seferinde tek cümle.',[['translate','Üstteki çeviri düğmesi cümlenin Türkçesini açar.'],['plus','Alttaki listeden + ile kelimeyi öğrenmeye alırsın.']]],
video:['video','Videolu ders','İzlerken metin de seninle ilerler.',[['tag','Kelimeye dokununca video durur, anlamı açılır.'],['repeat','Anlamadığın cümleyi alttaki geri düğmesiyle yeniden dinle.']]],
pk:['tag','Kelime penceresi','Kelimenin bu cümledeki anlamı.',[['level','1 yeni, 4 neredeyse öğrendin. Seviyeni seç.'],['check','Biliyorsan ✓’e dokun, rengi kalkar.'],['dictionary','Sözlük’e dokununca kelimenin bütün kartı açılır.']]],
card:['cards','Kelime kartı','Kelimenin bütün anlamları, resmi ve örnek cümlesi.',[['speaker','Hoparlör kelimeyi ve cümleyi okur.'],['flagRed','Hata görürsen bayrağa dokun, düzeltilsin.']]],
fin:['check','Ders bitti','Şimdi kelimeleri pekiştirme zamanı.',[['cards','Çalış, yalnız bu dersin kelimelerini sorar.'],['next','Sonraki ders düğmesiyle devam et.']]],
dict:['dictionary','Sözlük','Eklediğin bütün kelimeler burada.',[['search','Türkçe ya da yabancı dilde ara; mikrofonla da söyleyebilirsin.'],['filter','Filtreyle seviyeye ya da derse göre süz.']]],
rev:['repeat','Tekrar','Kelimeler unutmadan önce yeniden sorulur.',[['cards','Lexi modu: günün kartları, sırası gelen kelimeler.'],['target','Atölye: test, eşleştirme, yazma ve gramer.']]],
lexi:['cards','Lexi modu','Kartı gör, anlamını düşün, sonra cevabı aç.',[['repeat','Hatırlamadıysan Tekrar, kolaysa Kolay. Ne zaman yeniden geleceğini Lexora ayarlar.'],['check','Biliyorum dersen kart bir daha gelmez.']]],
add:['plus','Ders ekle','Her metin derse dönüşür.',[['clipboard','Metin yapıştır ya da dosya seç.'],['globe','Bir web sayfasının ya da YouTube videosunun adresini ver.']]],
settings:['gear','Ayarlar','Lexora’yı kendine göre düzenle.',[['text','Yazı boyu ve renkler: Ders ayarları.'],['bulb','Bu tanıtımları Yardım bölümünden kapatabilir ya da baştan açabilirsin.']]],
stats:['chart','İstatistik','Ne kadar ilerlediğini gösterir.',[['flame','Her gün biraz çalışınca serin uzar.']]],
rset:['gear','Ders ayarları','Bu ekranın ayarları.',[['text','Okuma: yazı boyu, kelime altı anlam ve çeviri.'],['cards','Çalış: bu dersin kelimeleriyle alıştırma.']]],
'st-fc':['cards','Kart','Kelimeyi gör, anlamını düşün, kartı çevir.',[['check','Ne kadar iyi bildiğini seç; ona göre yeniden sorulur.']]],
'st-learn':['bulb','Öğren','Doğru anlamı seç. Yanlışlar aynı turda yeniden gelir.',[['gear','Çarktan soru sayısını ve türünü değiştirebilirsin.']]],
'st-match':['select','Eşleştir','Kelimeyle anlamını süreye karşı eşleştir.',[['clock','Yanlış eşleştirme süreye 1 saniye ekler.']]],
'st-test':['edit','Test','Karışık sorular, sonunda puan.',[['repeat','Bitince hangi soruyu bildiğini, hangisini bilmediğini görürsün.']]],
'st-write':['edit','Yaz','Türkçesini gör, kelimeyi yaz.',[['bulb','Fiilin asıl biçimini ya da metindeki biçimini yazabilirsin.']]],
'st-cloze':['sentence','Boşluk','Cümlede eksik kelimeyi bul.',[['translate','🇹🇷 düğmesi cümlenin Türkçesini gösterir.']]],
'st-build':['sort','Cümle kur','Karışık kelimeleri doğru sıraya diz.',[['translate','Takılırsan 🇹🇷 ile Türkçesine bak.']]],
'st-dict':['headphones','Dikte','Dinle ve duyduğunu yaz.',[['bulb','İpucu düğmesi anlamı gösterir.']]],
'st-fast':['flame','Hızlı','Süre dolmadan doğru anlama dokun.',[]],
'st-weak':['target','Zayıf','En çok zorlandığın kelimeler önce gelir.',[]],
'st-say':['mic','Söyle','Türkçesini duy, kelimeyi sesli söyle.',[['speaker','Mikrofon açılmazsa yazarak da cevap verebilirsin.']]],
'st-gram':['bulb','Gramer','On kısa soru; seviyene göre zorlaşır.',[['bulb','Yanlış seçince nedeni hemen yazar.']]]};
window.LX_TOUR=S;
const vis=e=>!!(e&&e.isConnected&&e.offsetHeight>0&&e.innerHTML.trim());
/* şu an en üstte duran ekranın adı; tanınmayan bir pencere açıksa boş (araya girilmez) */
function scr(){const $1=s=>document.querySelector(s);if($1('#lxpk'))return'pk';if($1('#lxCreate'))return'add';const s2=$1('#sh2');if(s2)return s2.querySelector('.lxfin')?'fin':s2.querySelector('.reader-prefs')?'rset':'';if(vis($1('#sh')))return $1('#sh .lq,#sh #ankim')?'card':'';if($1('dialog[open],.lx-anki-modal,#ed,#lxLes,#lxed'))return'';
 const t=tab;if(t==='lesson'){if($1('#p .lxfin'))return'fin';return{read:'read',scroll:'scroll',sent:'sent'}[mode]||''}if(t==='vlesson')return'video';if(t==='study')return'st-'+mode;if(t==='rev')return typeof rv!=='undefined'&&rv?'lexi':'rev';if(t==='lib')return typeof libView!=='undefined'&&libView==='home'?'home':'lib';return S[t]?t:''}
let box=null,cur0='',at=0,last=0,shown='';
function hide(ok){if(!box)return;if(ok||Date.now()-last>1500){st.seen[shown]=1;wr(st)}box.remove();box=null;last=Date.now()}
function show(k){const[ic,t,d,L]=S[k],i=n=>typeof lxIcon==='function'?lxIcon(n,'solo'):'',b=document.createElement('div');b.id='lxTour';b.setAttribute('role','note');b.setAttribute('aria-label',t+' tanıtımı');
 b.innerHTML=`<div class="lxt-h"><span class="lxt-i">${i(ic)}</span><div><b>${t}</b><small>${d}</small></div></div>${L.length?`<ul>${L.map(([n,x])=>`<li><span>${i(n)}</span><p>${x}</p></li>`).join('')}</ul>`:''}<div class="lxt-b"><button type="button" class="lxt-off">Tanıtımları kapat</button><button type="button" class="lxt-ok">Anladım</button></div>`;
 /* kelime penceresi alt yarıdaysa kutu üstte açılır, seviye düğmelerini örtmez */if(k==='pk'){const r=document.querySelector('#lxpk').getBoundingClientRect();if(r.top+r.height/2>innerHeight/2)b.classList.add('top')}
 for(const e of['pointerdown','touchstart','click'])b.addEventListener(e,x=>x.stopPropagation());b.querySelector('.lxt-ok').onclick=()=>hide(true);b.querySelector('.lxt-off').onclick=()=>{hide(true);st.on=0;wr(st);try{toast('Tanıtımlar kapandı. Ayarlar › Yardım’dan yeniden açabilirsin.',2600)}catch(e){}};
 document.body.append(b);box=b;shown=k;last=Date.now()}
function tick(){try{if(!st||!st.on||typeof tab==='undefined'||!window.booted||document.visibilityState!=='visible')return;const k=scr();if(box){if(k!==shown)hide(false);return}if(k!==cur0){cur0=k;at=Date.now();return}if(!k||!S[k]||st.seen[k]||Date.now()-at<700||Date.now()-last<1200)return;show(k)}catch(e){}}
/* yeni kurulum mu: veri yok ya da davetli konuk. Kendi bilgisayarımızdaki deneme sunucusunda kendiliğinden açılmaz (testler ayrıca açar) */
function init(){const n=Object.keys(D.words||{}).length,g=typeof lxGuest==='function'&&lxGuest();
 if(!st){const fresh=(g||!n&&!(D.texts||[]).length&&!(D.revlog||[]).length)&&location.hostname!=='localhost';st={on:fresh?1:0,nu:fresh?1:0,seen:{}};wr(st);if(fresh)try{draw()}catch(e){}}
 /* sahibin yeni cihazı: eşitleme sözlüğünü getirince yeni kullanıcı sayılmaz */else if(st.nu&&!g&&n>200){st.nu=0;st.on=0;wr(st)}
 /* v1247 (D4): ders yazısının ilk boyu */const nu=!!(g||st.nu);if(window.lxRdSizeFix&&(nu||n||(D.texts||[]).length))lxRdSizeFix(nu)}
const t=setInterval(()=>{if(typeof D==='undefined'||!window.booted)return;clearInterval(t);init();setInterval(tick,350);setInterval(()=>{if(st&&st.nu)init()},20000)},120);
/* yeni kullanıcının ilk ayarları: kelime altı anlam "mavi + sarı" (kullanıcı değiştirirse kendi seçimi geçer) */
window.lxNu=()=>{if(st===null)st=rd();return!!(st&&st.nu)};
window.lxTour={on:()=>!!(st&&st.on),set(v){st=st||{seen:{}};st.on=v?1:0;wr(st);if(!v)hide(true)},again(){st=st||{};st.on=1;st.seen={};wr(st);cur0='';try{toast('Tanıtımlar baştan gösterilecek')}catch(e){}const c=document.getElementById('lxTourSw');if(c)c.checked=true},scr};
})();
