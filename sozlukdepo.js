// v878: SÖZLÜK DEPOSU (Pilot 23.12: "depodaki sözlük benim hesabımdan fazlası olsun; mavi kelimeye dokununca hazır kart gelsin").
// Drive'da Claude'un "Depo büyütme" görevi 'lexora-sozluk-<dil>-<tarih>-<no>.json' paketleri biriktirir (yalnız EKLENİR, hiçbiri değişmez;
// aynı kelime sonraki pakette yeniden gelirse yenisi geçerlidir). Biçim: {format:'lexora-sozluk-depo-v1',l,cards:[{w,card}],forms:[[biçim,kök,çeviri]]}.
// card = Claude düzeltme dosyasındaki kartla aynı şablon (CLAUDE-KART-SABLONU.md), bütün anlamlar from:0.
// Telefon paketleri yalnız OKUR (drive.readonly), yeni gelenleri küçük ayrı veritabanına ('lexora-sozluk') yazar; yedeğe ve eşitlemeye girmez.
// ORTAK / KİŞİSEL ayrımı: depodaki kart kimsenin hesabına kendiliğinden girmez. Kullanıcı mavi kelimeye dokununca kart KOPYALANIR ve
// seviye, tekrar, bayrak, resim bundan sonra yalnız onun hesabında yaşar. Kart, metin otomasyonundan gelen kartla aynı yoldan uygulanır (lxClaudeAuto).
(function(){
const API='https://www.googleapis.com/drive/v3/',RX=/^lexora-sozluk-([a-z]{2})-\d{8}-\d+\.json$/,RXA=/^lexora-ana-sozluk-([a-z]{2})-\d{2}\.json$/,FMT='lexora-sozluk-depo-v1',EVERY=6*3600e3,q=encodeURIComponent;
const nk=s=>String(s||'').trim().toLowerCase().replace(/’/g,"'");
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('lexora-sozluk',1);r.onupgradeneeded=()=>{r.result.createObjectStore('c');r.result.createObjectStore('k')};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const get=async(st,k)=>{try{const d=await idb();return await new Promise(ok=>{const g=d.transaction(st).objectStore(st).get(k);g.onsuccess=()=>{ok(g.result==null?null:g.result);d.close()};g.onerror=()=>{ok(null);d.close()}})}catch(e){return null}};
const putAll=async(st,rows)=>{const d=await idb();await new Promise((ok,no)=>{const t=d.transaction(st,'readwrite'),o=t.objectStore(st);for(const[k,v]of rows)o.put(v,k);t.oncomplete=()=>{d.close();ok()};t.onerror=t.onabort=()=>{d.close();no(t.error||new Error('Sözlük deposu yazılamadı'))}})};
let META=null,busy=null,lastTry=0;
const meta=async()=>META||(META=(await get('k','meta'))||{seen:{},at:0,n:{}});
async function call(url,t){let r;for(let i=0;;i++){try{r=await fetch(url,{headers:{Authorization:'Bearer '+t}});break}catch(e){if(i>=2)throw new Error('NET');await new Promise(z=>setTimeout(z,700*2**i))}}if(r.status===401)throw new Error('GIRIS');if(!r.ok)throw new Error('Drive yanıtı '+r.status);return r}
// Paketin içinden yalnız şablona uyan kartlar alınır; bozuk kart depoya girmez (eksik raporu çıkmaz, kelime olağan metin akışına düşer)
function clean(c,l,w){if(!c||typeof c!=='object'||!Array.isArray(c.senses)||!c.senses.length||c.senses.length>(c.bolundu===true?lxSplitMax(l,w):lxSenseMax(l,w))/* v1260 (K39) */)return null;const T=v=>typeof v==='string'&&v.replace(/<[^>]*>/g,'').trim().length>0;
 const S=[];for(const s of c.senses){if(!s||![s.tr,s.en,s.sentence,s.sentence_tr].every(T)||!/<b>[^<]+<\/b>/.test(s.sentence))return null;const o={tr:s.tr,en:s.en,sentence:s.sentence,sentence_tr:s.sentence_tr,from:0};if(T(s.def))o.def=s.def;if(T(s.image_prompt))o.image_prompt=s.image_prompt;S.push(o)}
 if(!T(c.hint)||!T(c.pos)||!/^[ABC][12]$/.test(c.cefr||'')||![1,2,3].includes(+c.freq))return null;const o={pos:c.pos,cefr:c.cefr,freq:+c.freq,yds:!!c.yds,hint:c.hint,senses:S};if(T(c.category))o.category=c.category;if(T(c.forms))o.forms=c.forms;return o}
async function sync(inter){if(busy)return busy;if(!navigator.onLine||typeof lxDriveRoTok!=='function')return 0;lastTry=Date.now();
 return busy=(async()=>{let got=0;try{const M=await meta(),t=await lxDriveRoTok(!!inter);let L=[],pt='';
   do{const j=await(await call(API+'files?q='+q((typeof lxGuest==='function'&&lxGuest()?"'"+lxGuest.dir.soz+"' in parents and ":'')+"name contains '"+'lexora-sozluk-'+"' and trashed=false")+'&fields=nextPageToken,files(id,name,modifiedTime)&pageSize=1000'+(pt?'&pageToken='+q(pt):''),t)).json();L=L.concat(j.files||[]);pt=j.nextPageToken||''}while(pt);
   L=L.filter(f=>RX.test(f.name)).sort((a,b)=>a.name<b.name?-1:a.name>b.name?1:0);
   // v1066: konuk, sahibin hazır kartlarını da okur (temel kelimeler; ortak.js lxAna). Önce bunlar, sonra depo paketleri.
   if(typeof lxGuest==='function'&&lxGuest()){const j=await(await call(API+'files?q='+q("'"+lxGuest.dir.ek+"' in parents and name contains 'lexora-ana-sozluk-' and trashed=false")+'&fields=files(id,name,modifiedTime)&pageSize=1000',t)).json(),l0=typeof lang==='function'?lang():'';L=(j.files||[]).filter(f=>RXA.test(f.name)).sort((a,b)=>(RXA.exec(b.name)[1]===l0)-(RXA.exec(a.name)[1]===l0)||(a.name<b.name?-1:1)).concat(L)}
   for(const f of L){if(M.seen[f.id]===f.modifiedTime)continue;let j=null;try{j=await(await call(API+'files/'+f.id+'?alt=media',t)).json()}catch(e){if(/GIRIS|NET/.test(e.message))throw e}
    const rows=[];if(j&&j.format===FMT&&Array.isArray(j.cards)){const l=(RX.exec(f.name)||RXA.exec(f.name))[1];for(const x of j.cards){const w=nk(x&&x.w),c=clean(x&&x.card,l,w);if(w&&c&&!/[#:]/.test(w)){rows.push([l+':'+w,{w:String(x.w).trim(),c,f:f.name}]);if(l==='ru'&&w.includes('ё'))rows.push(['e|'+l+':'+w.replace(/ё/g,'е'),l+':'+w])}}
     for(const x of Array.isArray(j.forms)?j.forms:[])if(Array.isArray(x)&&nk(x[0])&&nk(x[1])&&nk(x[0])!==nk(x[1]))rows.push(['f|'+l+':'+nk(x[0]),{r:nk(x[1]),tr:String(x[2]||'')}]);
     /* v1004 (S10): adı 4 ile başlayan paket doğrulanmış düzeltmedir; o kelimenin kartını sonraki günlerin üretim (1, 2) ya da emoji (3) paketi eski hâline döndüremez, ancak daha yeni bir 4 paketi değiştirir */
     if(/-4\d{3}\.json$/.test(f.name)){M.fix=M.fix||{};for(const r of rows)if(r[1]&&r[1].c)M.fix[r[0]]=f.name}else if(M.fix)for(let i=rows.length;i--;)if(M.fix[rows[i][0]])rows.splice(i,1);
     if(rows.length)await putAll('c',rows);M.n[l]=(M.n[l]||0)+rows.filter(r=>r[0][1]!=='|').length;got+=rows.length}
    M.seen[f.id]=f.modifiedTime}
   M.at=Date.now();await putAll('k',[['meta',M]])}catch(e){}finally{busy=null}
  if(got){try{await pending()}catch(e){}if(window.lxEmo)lxEmo.depot()}return got})()}
// Rusça metinde ё çoğu zaman е yazılır: е'li yazılış da ё'li kartı bulur ('e|' kısayolu)
const lookup=async(l,word)=>{const k=l+':'+nk(word);let r=await get('c',k);if(!r&&l==='ru'){const a=await get('c','e|'+k);if(a)r=await get('c',a)}return r&&r.c?r:null};
// Öbekler de (worry about, eine Rolle spielen) depodan gelir.
// Depodaki kart yalnız HENÜZ HAZIRLANMAMIŞ kelimeye uygulanır: dokunulmuş (seviye 1) ya da kullanıcının ✓ dediği (v946, kılavuz Ç2) kök kayıt; notu/resmi/hazır metni yok
const ready=(k,w)=>!!w&&(w.s==1||w.s==2&&!(typeof lxAutoKnown==='function'&&lxAutoKnown(w)))&&!w.of&&!w.sn&&!k.includes('#')&&!w.note&&!w.hint&&!(w.aiSenses&&w.aiSenses.length)&&!w.img&&!(w.imgs&&w.imgs.some(Boolean))&&!lxFl(w,2);
async function apply(keys){if(typeof lxClaudeAuto!=='function'||typeof lxRevision!=='function')return[];const list=[],old=new Map();
 for(const k of keys){const w=D.words[k];if(!ready(k,w))continue;const r=await lookup(w.l||k.split(':')[0],w.w||k.slice(k.indexOf(':')+1));if(!r||!ready(k,D.words[k]))continue;
  // dokununca yazılan anlık çeviri geçicidir: hazır kart onun yerini alır (uygulanamazsa aşağıda geri konur)
  old.set(k,{tr:w.tr,en:w.en,ex:w.ex,extr:w.extr});delete w.tr;delete w.en;delete w.ex;delete w.extr;list.push({key:k,f:r.f,rev:lxRevision(w),card:JSON.parse(JSON.stringify(r.c))})}
 if(!list.length)return[];const back=k=>{const w=D.words[k],o=old.get(k);if(w&&o)for(const f of['tr','en','ex','extr'])if(o[f]!=null&&w[f]==null)w[f]=o[f]};let done=[];
 try{await lxClaudeAuto(list,()=>{});for(const x of list){const w=D.words[x.key];if(w&&w.hint&&w.tr){w.mau=1;w.depo=1;if(window.lxEmo&&!lxEmo.fresh(x.f))delete w.emv;/* emojisi henüz düzeltilmemiş paket */done.push(x.key)}else back(x.key)}}catch(e){for(const x of list)back(x.key)}
 if(done.length){try{window.lxKonukResim?.wake?.()}catch(e){}try{DV++}catch(e){}try{save()}catch(e){}}return done}
// Bekleyen (dokunulmuş ama metni hazırlanmamış) kelimeler: depoya yeni paket gelince ve açılışta bir kez topluca tamamlanır
async function pending(){if(typeof D==='undefined'||!D.words)return 0;const M=await meta();if(!Object.values(M.n||{}).some(Boolean))return 0;const ks=[];for(const k in D.words)if(D.words[k]&&(D.words[k].prep||D.words[k].s==2)&&ready(k,D.words[k]))ks.push(k);if(!ks.length)return 0;
 let n=0;for(let i=0;i<ks.length;i+=40)n+=(await apply(ks.slice(i,i+40))).length;for(const k of ks)if(ready(k,D.words[k])&&await linkForm(k))n++;if(n)try{toast('📚 '+n+' kelimenin hazır kartı sözlük deposundan geldi.',6000)}catch(e){}return n}
// Mavi kelimeye dokunulduğu an: depoda varsa kart hemen gelir; yoksa ve depo listesi eskiyse arka planda bir kez yenilenip yeniden bakılır
async function fill(k){try{let d=await apply([k]);if(!d.length&&Date.now()-lastTry>10*60000&&ready(k,D.words[k])){await sync(false);d=D.words[k]&&D.words[k].depo?[k]:await apply([k])}if(!d.length)return await linkForm(k);return d.length>0}catch(e){return false}}
// v1073: kendi kartı olmayan çekimli biçim (tengo, hermanas) depodaki biçim listesinden köküne bağlanır; kök sözlükte yoksa hazır kartıyla gelir. Bütün dillerde aynı.
async function linkForm(k){const w=D.words[k];if(!ready(k,w)||w.lem||w.nolink)return false;const l=w.l||k.split(':')[0],f=await get('c','f|'+l+':'+nk(w.w||k.slice(k.indexOf(':')+1)));if(!f||!f.r)return false;const rk=l+':'+f.r;let r=D.words[rk];if(rk===k||r&&(r.of||r.sn||r.s==3))return false;
 if(!r){const c=await lookup(l,f.r);if(!c||!ready(k,D.words[k])||D.words[rk])return false;r=D.words[rk]={w:c.w,l,s:1,lv:1,prep:1,addAt:Date.now()};if(!(await apply([rk])).length){if(D.words[rk]===r)delete D.words[rk];return false}}
 else if(ready(rk,r))await apply([rk]);
 const v=D.words[k];if(!ready(k,v)||!D.words[rk]||!D.words[rk].tr)return false;v.of=rk;delete v.prep;if(f.tr)v.tr=f.tr;v.amod=Date.now();try{DV++}catch(e){}try{save()}catch(e){}return true}
function auto(){try{if(typeof D==='undefined'||!window.booted||document.visibilityState!=='visible')return;meta().then(M=>{if(Date.now()-(M.at||0)>EVERY&&Date.now()-lastTry>15*60000)sync(false);else if(!auto.once){auto.once=1;pending().catch(()=>{})}})}catch(e){}}
setTimeout(auto,20000);setInterval(auto,10*60000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(auto,5000)});
// v920: depogor.js (geçici görüntüleyici) için bir dilin bütün kartları ya da yalnız sayısı; salt okuma
const all=async(l,cnt)=>{try{const d=await idb();return await new Promise(ok=>{const o=d.transaction('c').objectStore('c'),R=IDBKeyRange.bound(l+':',l+';',false,true),g=cnt?o.count(R):o.getAll(R);g.onsuccess=()=>{ok(cnt?g.result:g.result.filter(r=>r&&r.c));d.close()};g.onerror=()=>{ok(cnt?0:[]);d.close()}})}catch(e){return cnt?0:[]}};
window.lxSozluk={clean,sync,lookup,fill,pending,all,info:async()=>{const M=await meta();return{at:M.at,n:{...M.n}}},wipe:async()=>{META=null;lastTry=0;auto.once=0;const d=await idb();await new Promise(ok=>{const t=d.transaction(['c','k'],'readwrite');t.objectStore('c').clear();t.objectStore('k').clear();t.oncomplete=t.onerror=()=>{d.close();ok()}})}};
})();
