// v1004 (Pilot 26.12: "depo için öneri kuyruğunu kur; kullanıcının düzeltmesi doğru değilse, daha doğrusu varsa kullanıcının hatalı düzeltmesi de düzelsin"): KULLANICI DÜZELTMESİ KUYRUĞU (kılavuz S10).
// Kullanıcı bir kartın metnini elle değiştirince (Kartı düzenle, Anlamı böl / birleştir, anlam ekle) kartta w.ued kalır: {at, h: ne yaptı, b: önceki anlamlar}. Kart, metin otomasyonunun AYNI paketine öncelikle girer
// (claudefix.js lxTextGaps → gemdrive.js sendText); pakete önceki hâl ve ORTAK DEPODAKİ hâl de yazılır. Görev ("Metin tamamlama Lexora") üç hâli karşılaştırır:
//   doğruysa kart korunur, eksik cümle tamamlanır; yanlışsa doğrusu yazılır ve kullanıcının kartı düzelir. Depo ancak gerekiyorsa, görevin koyduğu 4 ile başlayan paketle düzelir.
// TELEFON DEPOYA HİÇ YAZMAZ (S4). Kullanıcı düzeltmesi doğrulanmadan depoya girmez.
(function(){
const P=s=>typeof lxCPlain==='function'?lxCPlain(s):String(s||'').replace(/<[^>]*>/g,'').trim(),H=s=>esc(String(s==null?'':s));
const KEEP=14*864e5;
const root=(k,w)=>!!w&&!w.of&&!w.sn&&!k.includes('#')&&[1,2].includes(+w.s);
function senses(k){const w=D.words[k];if(!w||!w.tr)return[];let I=[];try{I=lxSlotInfo(w)}catch(e){}const T=senseList(w.tr).map(P),E=senseList(w.en||'').map(P);return T.map((t,i)=>{const s=I.length===T.length?I[i]:{};return{tr:t,en:E[i]||'',ex:P(s.ex),extr:P(s.extr)}})}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
// before = değişiklikten ÖNCEKİ senses(k). Hazır olmayan (anlamı ya da cümlesi olmayan) kart zaten eksik diye gider; kuyruğa ayrıca girmez.
function mark(k,before,how){const w=D.words[k];if(!root(k,w)||!before||!before.length||!before.some(s=>s.ex))return false;const now=senses(k),b=w.ued&&w.ued.b||before;delete w.uedr;
 if(same(now,b)){delete w.ued;return false}const h=[...new Set([...(w.ued&&w.ued.h||[]),how])].slice(-4);w.ued={at:Date.now(),h,b};w.amod=Date.now();try{DV++}catch(e){}return true}
const open=w=>!!(w&&w.ued&&w.ued.at&&!w.of&&!w.sn&&[1,2].includes(+w.s));
const line=L=>L.map((s,i)=>(i+1)+') '+s.tr+(s.en?' ['+s.en+']':'')+(s.ex?' — '+s.ex:'')).join(' | ').slice(0,900);
async function issue(k){const w=D.words[k];if(!open(w))return'';let d=null;try{d=window.lxSozluk&&await lxSozluk.lookup(w.l||k.split(':')[0],w.w||k.slice(k.indexOf(':')+1))}catch(e){}
 return'KULLANICI DÜZELTMESİ: kullanıcı bu kartı elle değiştirdi ('+w.ued.h.join(', ')+'). ÖNCEKİ HÂLİ: '+line(w.ued.b)+'. ŞİMDİKİ HÂLİ karttadır. ORTAK DEPODAKİ HÂLİ: '+(d?line(d.c.senses.map(s=>({tr:P(s.tr),en:P(s.en),ex:P(s.sentence)}))):'depoda yok')
 +'. Üçünü iyi bir sözlük gibi karşılaştır. Kullanıcı haklıysa değişikliğini koru, yalnız eksik cümleyi, çeviriyi, İngilizceyi tamamla. Haksızsa ya da depodaki daha doğruysa doğrusunu yaz; kullanıcının yanlış böldüğü ve örnek cümlesi olmayan anlam "drop" ile kaldırılabilir. Kartın yanına (card ile aynı düzeyde) "karar":"doğru" | "kısmen" | "yanlış", "not":"kısa Türkçe gerekçe", "depo":true | false yaz (true = depodaki kart da düzeltilmeli ya da eklenmeli)'}
// Cevap karta uygulandıktan sonra (claudefix.js lxClaudeAuto). was = uygulanmadan önceki anlamlar
function done(k,x,was){const w=D.words[k];if(!w||!w.ued)return;const now=senses(k),ch=!same(was.map(s=>[s.tr,s.en]),now.map(s=>[s.tr,s.en])),q=String(x&&x.karar||'').toLocaleLowerCase('tr'),r=/^yanl/.test(q)?'yanlis':/^k[ıi]sm/.test(q)?'kismen':q?'dogru':ch?'kismen':'dogru';
 w.uedr={at:Date.now(),r,n:P(x&&x.not).slice(0,200),d:x&&x.depo===true?1:0};if(ch)w.uedr.p=was.map(s=>s.tr).join(' / ').slice(0,200);delete w.ued;w.amod=Date.now()}
function html(k){const w=D.words[k];if(!w)return'';if(open(w))return'<div class="ued"><span><b>Düzeltmen denetlenecek</b><small>Doğruysa ortak depo da düzelir, yanlışsa kartın doğrusuyla düzelir</small></span></div>';
 const r=w.uedr;if(!r||Date.now()-r.at>KEEP)return'';const t=r.r==='dogru'?'Düzeltmen doğru bulundu':r.r==='kismen'?'Düzeltmen tamamlandı':'Düzeltmen yanlıştı, kart düzeltildi';
 return`<div class="ued ${r.r}"><span><b>${t}${r.d?' · depo da düzeltiliyor':''}</b>${r.n||r.p?`<small>${H(r.n)}${r.p?(r.n?' · ':'')+'Senin yazdığın: '+H(r.p):''}</small>`:''}</span><button type="button" aria-label="Kapat" data-k="${H(k)}" onclick="lxUed.close(this.dataset.k,this)">${typeof lxIcon==='function'?lxIcon('close','solo'):'✕'}</button></div>`}
function close(k,b){const w=D.words[k];if(w){delete w.uedr;w.amod=Date.now();save()}const u=b.closest('.wa-um');b.closest('.ued').remove();if(u&&!u.children.length)u.remove()}
window.lxUed={senses,mark,open,issue,done,html,close,sig:w=>open(w)?'d'+w.ued.at.toString(36):''};
})();
