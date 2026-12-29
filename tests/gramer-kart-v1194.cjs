// v1194 (G17, A31; Pilot 29.12: "doğru bildim, kuralı açtım, geri döndüm, soru yeniden soruluyor gibi takılıyor" + "daha görsel, daha öğretici"):
// 1) Planlı her gramer konusunun (EN + DE) tam kuralı var: kalıp, en az 2 satır, örnek, Doğru mu yanlış mı çiftleri. Tek satırlık kart kalmaz.
// 2) Kartta 🚦 Doğru mu, yanlış mı? bölümü; doğru cevapta "Neden doğru?" satırı.
// 3) index.html: cevaplanmış soru ekran yeniden çizilince cevaplı kalır (bütün modlar), eski kelime kartı kapatma işi yalnız kelime kartında çalışır.
const vm=require('vm'),fs=require('fs'),assert=require('assert'),R=__dirname+'/../';
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='style'||k==='dataset'?{}:k==='classList'?{add(){},remove(){},toggle(){},contains(){return false}}:k==='querySelectorAll'?()=>[]:el(),apply:()=>el()});
const c={console,setTimeout,clearTimeout,localStorage:{getItem(){return null},setItem(){},removeItem(){}},navigator:{},location:{href:'',search:'',hash:''},addEventListener(){},matchMedia:()=>({matches:false,addEventListener(){}})};
c.document={getElementById:()=>null,querySelector:()=>null,querySelectorAll:()=>[],createElement:()=>el(),addEventListener(){},body:el(),documentElement:el()};c.window=c;c.self=c;vm.createContext(c);
vm.runInContext("var esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;');var lxIcon=n=>'<svg></svg>';",c);
for(const f of['gramer.js','gramerneden.js','gramerodak.js','gramerkart.js','gramerkartek.js','gramerogret.js'])vm.runInContext(fs.readFileSync(R+f,'utf8'),c,{filename:f});
const bal=(h,t)=>assert.equal((h.match(new RegExp('<'+t+'[ >]','g'))||[]).length,(h.match(new RegExp('</'+t+'>','g'))||[]).length,'etiket dengesi '+t);
const P={en:c.LX_GR_PLUS_EN,de:c.LX_GR_PLUS_DE};let n=0;
for(const l of['en','de']){assert(P[l]&&Object.keys(P[l]).length>=30,l+' kart dosyası yüklenmedi');
 for(const id in P[l]){const C=P[l][id];n++;
  assert(C.t&&C.top&&/ \+ /.test(C.top),l+'/'+id+' kalıp yok');assert(Array.isArray(C.r)&&C.r.length>=2,l+'/'+id+' kural satırı az');assert(C.ex,l+'/'+id+' örnek yok');
  assert(Array.isArray(C.yy)&&C.yy.length>=2&&C.yy.every(p=>p[0]&&p[1]&&p[0]!==p[1]),l+'/'+id+' doğru/yanlış çifti yok');
  const s=JSON.stringify(C);assert(!/[—–]/.test(s),l+'/'+id+' uzun çizgi');
  const x={tp:id,l,pre:'',ans:'a',post:'',ex:'Örnek açıklama.',opts:['a','b']};const k=c.lxGrLearn(x,l);
  assert(k&&k.r&&k.r.length>=2,l+'/'+id+' öğren kartı hâlâ tek satır');
  for(const pick of['a','b']){const h=c.lxGrLearnHtml(k,l,x,pick);['div','span','p','b','s'].forEach(t=>bal(h,t));
   assert(/Doğru mu, yanlış mı\?/.test(h)&&/class="grl-yy"/.test(h),l+'/'+id+' 🚦 bölümü yok');
   assert(pick==='a'?/Neden doğru\?<\/b> Örnek açıklama\./.test(h):/Doğrusu neden\?<\/b>|Doğrusu:<\/b>/.test(h),l+'/'+id+' neden satırı ('+pick+')');}
 }}
// v1195: elle yazılmış kartlar da aynı düzeyde: her kartta emoji, renkli kalıp, 🚦 çiftleri, en az 3 kural satırı ya da tablo; İngilizce ve Almanca aynı standart
for(const l of['en','de'])for(const id in c.LX_GR_CARD[l]){const C=c.LX_GR_CARD[l][id];assert(C.e&&C.top&&/ \+ /.test(C.top),l+'/'+id+' emoji ya da kalıp eksik');assert(Array.isArray(C.yy)&&C.yy.length>=2,l+'/'+id+' 🚦 çifti eksik');assert((C.r||[]).length>=3||(C.r||[]).length>=2&&C.tb||C.tb&&(C.r||[]).length>=1,l+'/'+id+' kural satırı az ('+(C.r||[]).length+')')}
// v1195: aynı yazılan biçimde satırı cümle seçer (does it cost → yalın V1)
{const F=c.lxGrFocus({tp:'quest',pre:'How much ',ans:'does it cost',post:'?',ex:'',opts:['it costs','do it cost','does it costs','does it cost']},'en','does it costs');assert(F&&F.tb&&F.tb.hr.length===1&&F.tb.hr[0]===0,'cost yalın satırı seçilmedi '+JSON.stringify(F&&F.tb&&F.tb.hr))}
// elle yazılmış kartlar ezilmez (case konuları G17 v1184 testinde)
assert.ok(c.LX_GR_CARD.de&&c.LX_GR_CARD.en);
// 3) index.html bekçileri
const I=fs.readFileSync(R+'index.html','utf8'),L=fs.readFileSync(R+'lingq.js','utf8'),S=fs.readFileSync(R+'sw.js','utf8');
assert(/<script src="gramerkart.js"><\/script><script src="gramerkartek.js"><\/script><script src="gramerogret.js">/.test(I)&&/'gramerkart.js'/.test(S),'gramerkart.js sayfaya ya da önbelleğe eklenmedi');
assert(/window\._cardClose&&s\.querySelector\('\.lq'\)/.test(I)&&/window\._cardClose&&sh0\.querySelector\('\.lq'\)/.test(I),'geri tuşu eski kelime kartını çalıştırıyor');
assert(/if\(window\._cardClose===close\)window\._cardClose=null/.test(L),'kelime kartı kapanınca _cardClose temizlenmiyor');
// draw bekçisi: cevaplı soru yeniden çizilince eski hâli geri gelir
const w=I.match(/\(function\(\)\{const d0=draw,ans=[\s\S]*?\}\)\(\);/);assert(w,'draw bekçisi yok');
const P2={innerHTML:'',scrollTop:0,firstElementChild:1},d={getElementById:i=>i==='p'?P2:null};
const z={document:d,tab:'study',mode:'gram',q:{i:2,cur:'Q2',done:true},draw(){P2.innerHTML='CEVAPSIZ'}};vm.createContext(z);vm.runInContext(w[0],z);
P2.innerHTML='CEVAPLI';vm.runInContext('draw()',z);assert.equal(P2.innerHTML,'CEVAPLI','cevaplı soru korunmadı');
vm.runInContext('q.done=false;draw()',z);assert.equal(P2.innerHTML,'CEVAPSIZ','cevapsız soru normal çizilmeli');
vm.runInContext("q={i:0,answered:true};mode='cloze'",z);P2.innerHTML='BOSLUK-CEVAPLI';vm.runInContext('draw()',z);assert.equal(P2.innerHTML,'BOSLUK-CEVAPLI','Boşluk modunda korunmadı');
vm.runInContext("q={i:0,done:true,cur:'A'};draw=(d=>function(){q.i++;q.done=false;return d()})(draw)",z);P2.innerHTML='ESKI';vm.runInContext('draw()',z);assert.equal(P2.innerHTML,'CEVAPSIZ','Devam ile sonraki soru çizilmeli');
console.log('PASS gramer-kart-v1194 ('+n+' planlı konu kartı, 🚦 bölümü, Neden doğru?, cevaplı soru korunur, bütün kartlar aynı düzeyde)');
