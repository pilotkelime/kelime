// v1184 (G17; Pilot 29.12: "hata yaptıysam o kelimenin doğru çekimlerini göstersin" + "kuralı alt alta, renkli, görsel anlat"): tarayıcısız mantık testi.
// Kuralı öğren kartı soruya özel: Bu soruda bloğu, kelimenin kendi tablosu (doğru yeşil, seçilen kırmızı), kuralın renkli kalıpları. Bütün dillerin bütün soruları.
const vm=require('vm'),fs=require('fs'),assert=require('assert'),R=__dirname+'/../';
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='style'||k==='dataset'?{}:k==='classList'?{add(){},remove(){},toggle(){},contains(){return false}}:k==='querySelectorAll'?()=>[]:el(),apply:()=>el()});
const c={console,setTimeout,clearTimeout,localStorage:{getItem(){return null},setItem(){},removeItem(){}},navigator:{},location:{href:'',search:'',hash:''},addEventListener(){},matchMedia:()=>({matches:false,addEventListener(){}})};
c.document={getElementById:()=>null,querySelector:()=>null,querySelectorAll:()=>[],createElement:()=>el(),addEventListener(){},body:el(),documentElement:el()};c.window=c;c.self=c;vm.createContext(c);
vm.runInContext("var esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;');var lxIcon=n=>'<svg></svg>';",c);
for(const f of['gramer.js','gramerneden.js','gramerodak.js','gramerkart.js','gramerkartek.js','gramerogret.js'])vm.runInContext(fs.readFileSync(R+f,'utf8'),c,{filename:f});
const E=s=>vm.runInContext(s,c),bal=(h,t)=>assert.equal((h.match(new RegExp('<'+t+'[ >]','g'))||[]).length,(h.match(new RegExp('</'+t+'>','g'))||[]).length,'etiket dengesi '+t);
// 1) ekran resmindeki soru: Sie [spricht] … ; yanlış seçim "spreche"
const sp={tp:'konj',name:'Fiil çekimi',pre:'Sie ',ans:'spricht',post:' sehr gut Deutsch!',ex:'sprechen düzensizdir: er / sie / es spricht.',opts:['spricht','spreche','sprecht','sprechen'],tr:'Çok iyi Almanca konuşuyor!',l:'de'};
let F=c.lxGrFocus(sp,'de','spreche');assert(F,'sprechen tablosu yok');assert.equal(F.word,'sprechen');
assert.deepEqual(F.tb.rows.map(r=>r[2]),['spreche','sprichst','spricht','sprechen','sprecht','sprechen']);assert.deepEqual(F.tb.hr,[2]);assert.deepEqual(F.tb.pr,[0]);assert(/e → i/.test(F.nt),F.nt);
let k=c.lxGrLearn(sp,'de'),h=c.lxGrLearnHtml(k,'de',sp,'spreche');
assert(/BU SORUDA/.test(h)&&/<b class="grl-a">spricht<\/b>/.test(h)&&/aria-label=\"Senin cevabın spreche, doğrusu spricht\"><span class=\"no\"><i aria-hidden=\"true\">✕<\/i>spreche<\/span>/.test(h)&&/Neden değil\?<\/b> spreche: ich biçimi/.test(h)&&/<tr class="hl">/.test(h)&&/<tr class="pk">/.test(h),h.slice(0,600));
assert(!/>mache</.test(h),'genel machen tablosu kalmamalı');['div','span','table','p'].forEach(t=>bal(h,t));
// doğru cevapta da kelimeye özel tablo, kırmızı satır yok
h=c.lxGrLearnHtml(k,'de',sp,'spricht');assert(/<tr class="hl">/.test(h)&&!/class="pk"/.test(h)&&!/Senin cevabın/.test(h));
// 2) welche (Akkusativ çoğul): welch- tablosunda Akkusativ · çoğul hücresi
const wx={tp:'indef',pre:'Und ',ans:'welche',post:' Sprachen sprichst du, Nico?',ex:'welcher, der gibi çekilir; çoğul Akkusativde biçimi welche olur.',opts:['welche','welcher','welchen','welches'],l:'de'};
F=c.lxGrFocus(wx,'de','welcher');assert(F&&F.word==='welch-er',F&&F.word);assert(F.tb.oc.some(([i,j])=>i===1&&j===4),JSON.stringify(F.tb.oc));assert(F.tb.pc.length);
// 3) İngilizce: is spoken → speak · 3. hâl; seçilen speaks satırı kırmızı
const en={tp:'pass',pre:'English ',ans:'is spoken',post:' all over the world.',ex:'Edilgen: be + 3. hâl.',opts:['is spoken','speaks','is speaking','is speak'],l:'en'};
F=c.lxGrFocus(en,'en','speaks');assert.equal(F.word,'speak');assert.deepEqual(F.tb.hr,[3]);assert.deepEqual(F.tb.pr,[1]);assert(F.st&&F.st.length===2);
// 4) renkli kalıp: so · such · too · enough alt alta 5 satır, such satırı vurgulu ve örnekli
const fm=c.lxGrFormula('so + sıfat, such + (sıfat) + isim; too + sıfat, sıfat + enough, enough + isim.','en','such','It was <b>such</b> a nice day.');
assert.equal((fm.match(/class="grl-fl/g)||[]).length,5);assert.equal((fm.match(/grl-fl on/g)||[]).length,1);assert(/grl-kw on">such/.test(fm)&&/grl-pt opt">sıfat/.test(fm)&&/grl-fe/.test(fm));bal(fm,'div');bal(fm,'span');
assert.equal(c.lxGrFormula('Bu yazıda artı yok.','en','',''),'','artısız yazı düz kalır');
// hiçbir kelime düşmez: formülün düz metni kaynakla aynı
for(const l in E('GR_PLAN'))for(const r of E('GR_PLAN')[l]){const f=c.lxGrFormula(r[3],l,'','');if(!f)continue;const t=f.replace(/<i>\+<\/i>/g,' + ').replace(/<\/div><div/g,'</div> <div').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim(),o=r[3].replace(/[;,]\s+/g,' ').replace(/\s+/g,' ').trim();
 const nz=v=>v.replace(/[();, ]+/g,' ').replace(/ \./g,'.').trim();assert.equal(nz(t),nz(o),'kalıpta kelime kayboldu: '+r[0]);bal(f,'div');bal(f,'span')}
// 5) bütün sorular: tablo varsa cevap tabloda (yeşil), HTML dengeli; yanlış seçim gösterilir
let n=0,nf=0;for(const l of E('Object.keys(GR)'))for(const x of E(`grBank('${l}')`)){n++;const pick=(x.opts||[]).find(o=>o!==x.ans)||'',F=c.lxGrFocus(x,l,pick,x.tp),k=c.lxGrLearn(x,l),h=c.lxGrLearnHtml(k,l,x,pick);
 ['div','span','table','p','s'].forEach(t=>bal(h,t));assert(/BU SORUDA/.test(h)&&/Senin cevabın/.test(h),x.id);assert(!(/class="grl-sw/.test(h)&&/Senin cevabın:<\/b>/.test(h)),'seçim iki kez yazıldı '+x.id);
 if(F){nf++;assert(F.tb&&F.tb.rows.length,'boş tablo '+x.id);assert((F.tb.hr&&F.tb.hr.length)||(F.tb.oc&&F.tb.oc.length),'cevap tabloda işaretli değil '+l+':'+x.id+' '+x.ans);
  const cells=F.tb.rows.flat().map(v=>String(v).toLowerCase());assert(x.ans.toLowerCase().replace(/n['’]t\b/g,'').split(/\s+/).some(w=>cells.some(cc=>cc.split(/ · | … | /).includes(w))),'cevap tabloda yok '+x.id)}}
assert(nf>n*0.6,'kelime tablosu az: '+nf+'/'+n);
// 6) ders kalıbı (L-…) ve plan kartları da açılır, kart düğmesi seçimi taşır
assert(/Kuralı öğren/.test(c.lxGrLearnBtn(sp,'de','spreche')));
// genel tabloda sorunun satırı (in · on · at): cevap satırı yeşil, seçilen kırmızı
{const q={tp:'prep',name:'in · on · at',pre:'We usually get up early ',ans:'in',post:' the morning.',opts:['at','to','on','in'],tr:'Sabahları erken kalkarız.',ex:'Günün bölümleri: in the morning.'};const h=c.lxGrLearnHtml(c.lxGrLearn(q,'en'),'en',q,'at');assert(/<tr class="hl"><th scope="row">in/.test(h),'in satırı yeşil değil');assert(/<tr class="pk"><th scope="row">at/.test(h),'at satırı kırmızı değil')}
// Partizip I terimi Partizip II'nin içinde eşleşip çift karşılık eklemesin
{const g=c.lxGrGloss('Partizip II’de bitişik, Partizip I ise','de');assert.equal((g.match(/gr-trm/g)||[]).length,2,g);assert(!/sıfat fiil\)<\/span> <span class="gr-trm">\(fiilin/.test(g),g);assert.equal(c.lxGrGloss(g,'de'),g,'ikinci geçişte yeni karşılık eklendi')}
// v1189: yanlış → doğru çipleri, bölüm başlıkları, renk anahtarı, renkli kural satırları
{const q={tp:'prep',name:'in · on · at',pre:'We usually get up early ',ans:'in',post:' the morning.',opts:['at','to','on','in'],tr:'Sabahları erken kalkarız.'};const h=c.lxGrLearnHtml(c.lxGrLearn(q,'en'),'en',q,'at');
 assert(/class="grl-sw"[^>]*><span class="no"><i aria-hidden="true">✕<\/i>at<\/span><b aria-hidden="true"><\/b><span class="yes"><i aria-hidden="true">✓<\/i>in<\/span>/.test(h),'çipler yok');
 assert(/grl-h"><i aria-hidden="true">📋<\/i> Tablo/.test(h)&&/class="grl-lg"><span class="ok">doğrusu<\/span><span class="pk">senin seçimin/.test(h),'tablo başlığı / anahtar yok');
 const h2=c.lxGrLearnHtml(c.lxGrLearn(q,'en'),'en',q,'in');assert(!/grl-sw/.test(h2)&&!/senin seçimin/.test(h2),'doğru cevapta çip / kırmızı anahtar olmamalı');
 const h3=c.lxGrLearnHtml(c.lxGrLearn(sp,'de'),'de',sp,'spricht');assert(!/grl-sw/.test(h3));
 const pp={tp:'pass',name:'Passive',pre:'The car ',ans:'was repaired',post:' yesterday.',opts:['was repaired','repaired','is repair','repairing']};const h4=c.lxGrLearnHtml(c.lxGrLearn(pp,'en'),'en',pp,'repaired');
 assert(/📖<\/i> Kural/.test(h4)&&/class="grl-r( fm)? c0"/.test(h4)&&/class="grl-r( fm)? c1"/.test(h4),'kural satırları renkli değil')}
console.log(`PASS gramer-odak-v1184 (${n} soru, ${nf} soruda kelimenin kendi tablosu)`);
