// SÖZLÜĞE ELLE KELİME VE ANLAM EKLEME (Pilot 25.12: "kullanıcı dışarıdaki sözlüğe değil kendi sözlüğüne bakacak… depodaysa bulacak, değilse ekleyeyim mi diye soracak…
// sözlükte varsa 'buradan mı devam edelim'… eksik anlamı teyit edip eklesin, kelimeyle uyumsuzsa eklemesin").
// Sıra her dilde aynı: 1) kullanıcının sözlüğü (blow it up → blow up, blew up → blow up) 2) sözlük deposu 3) çevrim içi sözlükten GEÇİCİ anlam.
// Örnek cümle, İngilizce, ipucu metin otomasyonundan; resim resim otomasyonundan gelir. Burada kart metni UYDURULMAZ.
// Kullanıcının yazdığı anlam çevrim içi sözlükte iki yönlü doğrulanır (kelime→Türkçe karşılıkları, Türkçe→kelime karşılıkları). Hazır kartın metnine hemen yazılmaz:
// w.umean=[{t,ok:1 doğrulandı|0 ayrıntılı denetim istendi,at,no?}] olarak bekler, metin otomasyonuna "KULLANICI ANLAMI" işi gider, cümlesiyle birlikte karta girer.
(function(){
const E=s=>esc(String(s==null?'':s)),ic=n=>typeof lxIcon==='function'?lxIcon(n,'solo'):'',LN=l=>typeof lxLangTr==='function'?lxLangTr(l):l;
const tl=s=>String(s||'').replace(/<[^>]*>/g,'').replace(/\([^)]*\)/g,' ').replace(/[^\p{L}\p{N}\s'’-]/gu,' ').replace(/\s+/g,' ').trim().toLocaleLowerCase('tr');
const stem=s=>s.replace(/(?<=\p{L}{2})m[ae]k?$/u,'');
const MAX=4;
/* ---- sözlük biçimi: baştaki to/artikel/sich ve öbeğin içindeki zamir (it, sb, etw…) */
const HEAD={en:/^(?:to|the|an?)\s+/i,de:/^(?:der|die|das|ein|eine|sich|zu)\s+/i,el:/^(?:ο|η|το|οι|τα|να)\s+/i};
const PRON={en:'it them him her me us you sth sb something somebody someone oneself',de:'es sie ihn ihm mich dich sich mir dir uns euch etwas etw jemanden jemandem jdn jdm',ru:'что-то кого-то кому-то себя его её их',el:'το τον την τους τις τα κάτι κάποιον κάποια'};
const PLACE=new Set('sth sb etw jdn jdm etwas jemanden jemandem что-то кого-то кому-то κάτι κάποιον'.split(' '));
const pset={};for(const l in PRON)pset[l]=new Set(PRON[l].split(' '));
const tidy=s=>String(s||'').replace(/<[^>]*>/g,'').replace(/’/g,"'").replace(/\s+/g,' ').trim().replace(/^[.,;:!?"“”„«»()\s]+|[.,;:!?"“”„«»()\s]+$/g,'');
function bare(l,q){let t=tidy(q);const h=HEAD[l]?t.replace(HEAD[l],''):t;if(h)t=h;const a=t.split(' ');if(a.length>2&&pset[l]){const b=a.filter(x=>!pset[l].has(x.toLowerCase()));if(b.length>=2)t=b.join(' ')}else if(a.length===2){/* iki kelimede yalnız yer tutucu düşer: etwas aufgeben → aufgeben; make it kalır */const b=a.filter(x=>!PLACE.has(x.toLowerCase()));if(b.length===1)t=b[0]}return t}
const live=w=>w&&!w.sn&&(w.s==1||w.s==2);
const root=k=>{const w=D.words[k];return w&&w.of&&D.words[w.of]?w.of:w&&w.lem&&D.words[w.lem]&&!w.note?w.lem:k};
function find(l,q){const t=tidy(q);if(!t)return null;const b=bare(l,t),hit=k=>{if(!live(D.words[k]))return null;const r=root(k);return live(D.words[r])?r:k};
 let k=hit(wkey(l,t));if(k)return{k,how:k===wkey(l,t)?'same':'form'};
 if(b!==t&&(k=hit(wkey(l,b))))return{k,how:'bare'};
 if(!/\s/.test(b)){try{const r=findLemma(l,b);if(r&&live(D.words[r]))return{k:r,how:'form'}}catch(e){}return null}
 const p=b.split(' ');for(let i=0;i<p.length;i++){let r=null;try{r=findLemma(l,p[i])}catch(e){}if(!r)continue;const x=p.slice();x[i]=D.words[r].w||r.slice(l.length+1);if((k=hit(wkey(l,x.join(' ')))))return{k,how:'form'}}
 const nb=nk(b);for(const kk in D.words){if(!kk.startsWith(l+':')||!kk.includes(' ')||kk.includes('#'))continue;if(live(D.words[kk])&&nk(bare(l,kk.slice(l.length+1)))===nb)return{k:hit(kk)||kk,how:'bare'}}
 return null}
async function depot(l,q){if(!window.lxSozluk)return null;const t=tidy(q),b=bare(l,t);for(const x of b!==t?[t,b]:[t]){try{const r=await lxSozluk.lookup(l,x);if(r)return r}catch(e){}}return null}
/* ---- çevrim içi geçici anlam ve yazım önerisi */
async function online(l,q){const g=await gtxFull(q,l,'tr');if(!g)return null;const echo=nk(g.main)===nk(q),S=[],seen=new Set(),put=x=>{const n=tl(x);if(n&&!seen.has(n)&&n!==tl(q)||n&&!seen.has(n)&&g.pos.length){seen.add(n);S.push(String(x).trim().replace(/[.!?]$/,''))}};
 if(!echo||g.pos.length)put(g.main);const P=g.pos.map(p=>p.t.map(e=>e.t));for(let i=0;i<4;i++)for(const a of P)if(a[i])put(a[i]);
 let known=!echo&&!!S.length||g.pos.length>0,fix='';
 if(!g.pos.length){let wk=null;try{wk=await wikt(q,l)}catch(e){}if(wk)known=true;else if(!/\s/.test(q)||echo){fix=await spell(l,q);if(fix||echo)known=false}}
 return{T:S.slice(0,8),known,fix}}
async function spell(l,q){const ac=new AbortController(),t=setTimeout(()=>ac.abort(),6000);try{const r=await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&dt=qca&sl='+l+'&tl=tr&q='+encodeURIComponent(q),{signal:ac.signal});if(!r.ok)return'';const j=await r.json(),s=tidy(j[7]&&j[7][1]||'');return s&&nk(s)!==nk(q)?s:''}catch(e){return''}finally{clearTimeout(t)}}
/* ---- anlamın doğrulanması: 'ok' | 'no' | 'net' */
async function verify(l,word,mean){const m=tl(mean);if(!m)return'no';const[f,r]=await Promise.all([gtxFull(word,l,'tr'),gtxFull(String(mean).trim(),'tr',l)]);
 const F=f?[...f.main.split(/[,;/]/),...f.pos.flatMap(p=>p.t.map(e=>e.t))].map(tl):[],same=a=>a&&(a===m||stem(a)===stem(m)&&stem(m).length>1);
 if(F.some(same)&&!(m===tl(word)&&!(f&&f.pos.length)))return'ok';
 const w=nk(bare(l,word)),R=r?[r.main,...r.pos.flatMap(p=>p.t.map(e=>e.t))]:[];if(m!==tl(word)&&R.some(x=>nk(bare(l,x))===w))return'ok';
 return f&&r?'no':'net'}
const parts=t=>String(t||'').split(/\s*[,;/\n]\s*/).map(x=>x.trim()).filter(Boolean);
function has(w,mean){const m=tl(mean),L=senseList(w.tr);for(let i=0;i<L.length;i++)if(parts(cleanM(L[i])).some(x=>tl(x)===m))return i;return-1}
/* ---- kayıt */
function addWord(l,word,tr){const w0=tidy(word),k=wkey(l,w0),o=D.words[k];if(o&&live(o))return k;const now=Date.now(),snap={[k]:o?JSON.parse(JSON.stringify(o)):null};
 const w={...(o||{}),w:o&&o.w||w0,l,s:1,lv:1,int:0,prep:1,due:now,addAt:now,amod:now,src:'elle'};delete w.unign;if(tr&&!w.tr&&!w.note)w.tr=tr;D.words[k]=w;try{logAct('lq',1,l)}catch(e){}commit(1);return{k,snap}}
// v1150 (kılavuz O87, Pilot 28.12 18:10, acting → vekil): bu cümledeki anlam kartta yokken verilen seviye O ANLAMINDIR, kelimenin öteki anlamlarına geçmez. Anlam seviyesiyle birlikte beklemeye alınır (umean.lv), karta girince seviye o anlama yazılır.
const umKey=(l,word)=>{const k=l+':'+String(word||'').toLowerCase(),own=D.words[k];let lk=null;try{lk=/\s/.test(word)?null:findLemma(l,word)}catch(e){}const base=lk&&lk!==k?D.words[lk]:null;return base&&!lxRich(own)?lk:own&&own.of&&D.words[own.of]?own.of:k};
// v1154 (O87, Pilot 28.12 19:20, in → -e): edat ve bağlacın kartta olmayan görevi (-e) yeni anlam olarak EKLENMEZ, ama seviyesi verilebilir; yalnız o göreve yazılır (w.fnLv) ve o görevin geçtiği her cümlede geçerlidir.
const fnK=t=>tl(t).replace(/^-a$/,'-e').replace(/^-ya$/,'-ye').replace(/^-da$/,'-de').replace(/^-dan$/,'-den').replace(/^-[ıuü]n$/,'-in');
window.lxUmPend=function(l,word,s,tr,n){try{if(!s||!word||/\s/.test(word))return null;const fn=!!(window.lxSmall&&lxSmall(l,word)),k=umKey(l,word),w=D.words[k];if(!w||!w.tr||w.of||w.sn||![1,2].includes(+w.s))return null;const own=D.words[l+':'+String(word).toLowerCase()],r=lxCtx(l,word,own&&own.tr&&lxRich(own)?own:w,String(s).trim(),tr||'',n);if(!r||r.i!=null||r.src!=='ai'||r.phs||r.ph||r.vb||!r.part||!r.SL.length)return null;const t=cleanM(r.part);if(fn){if(!t||!lxSmallOk(l,word,t)||has(w,t)>=0)return null;const v=(w.fnLv||{})[fnK(t)];return{k,t,fn:1,ag:r.ag,x:v?{t,lv:v}:null}}if(!t||t[0]==='-'||has(w,t)>=0)return null;return{k,t,ag:r.ag,x:(w.umean||[]).find(x=>!x.no&&!x.req&&tl(x.t)===tl(t))||null}}catch(e){return null}};
window.lxUmLv=function(l,word,s,tr,n){try{const a=D.words[l+':'+String(word||'').toLowerCase()],b=a&&lvW(a),A=[a,b];if(!A.some(w=>w&&w.fnLv||w&&Array.isArray(w.umean)&&w.umean.some(x=>x.lv&&!x.no)))return 0;const p=lxUmPend(l,word,s,tr,n);return p&&p.x&&+p.x.lv||0}catch(e){return 0}};
window.lxUmSet=function(p,l,word,lv,s,oc){const w=D.words[p.k];if(!w)return;lxGradeContext(l,word,s,oc,null,null,p.t);const snap={[p.k]:JSON.parse(JSON.stringify(w))};if(p.fn){(w.fnLv=w.fnLv||{})[fnK(p.t)]=lv;w.amod=Date.now();commit()}else{const ow=l+':'+String(word).toLowerCase();/* henüz kaydı olmayan biçim (acting → act) köke bağlanır, metinde rengi görünür; kökün seviyesi değişmez */if(ow!==p.k&&!D.words[ow]&&!(window.lxRec&&lxRec(l,word))){snap[ow]=null;D.words[ow]={w:String(word).toLowerCase(),l,s:w.s,lv:w.lv||1,of:p.k,due:w.due||Date.now()}}if(p.x){const x=w.umean.find(x=>tl(x.t)===tl(p.t)&&!x.no);x.lv=lv;if(p.ag===1&&!x.ok){x.ok=1;x.ai=1}w.amod=Date.now();commit()}else{addMean(p.k,p.t,p.ag===1);const x=w.umean.find(x=>tl(x.t)===tl(p.t));x.lv=lv;if(p.ag===1)x.ai=1;if(s)x.s=String(s).slice(0,240);commit()}}try{lxSurfRefresh()}catch(e){}try{lxDecorRefresh(word)}catch(e){}try{undoBar(`${word} (${p.t}) → ${lv>=5?'biliniyor':'seviye '+lv}`,snap);const b=document.querySelector('#undob button');if(b)b.addEventListener('click',()=>setTimeout(()=>{try{lxSurfRefresh()}catch(e){}},60))}catch(e){}};
function addMean(k,t,ok){const w=D.words[k];if(!w)return;const L=(w.umean||[]).filter(x=>tl(x.t)!==tl(t));L.push({t:t.trim(),ok:ok?1:0,at:Date.now()});w.umean=L.slice(-3);w.amod=Date.now();commit()}
/* yeni kelime arkadaki sözlük listesinde hemen görünür; yalnız anlam eklenince liste yerinden oynamaz */
function commit(list){try{DV++}catch(e){}save();try{const d=list&&tab==='dict'&&document.getElementById('dlist');if(d){d.parentNode._all=memo('dall'+lang(),()=>dictAll(lang()));dictList()}}catch(e){}}
/* ---- metin otomasyonu bağlantısı (claudefix.js ve gemdrive.js çağırır) */
window.lxUmOpen=w=>!!w&&Array.isArray(w.umean)&&!w.of&&!w.sn&&[1,2].includes(+w.s)&&w.umean.some(x=>!x.no);
window.lxUmSig=w=>(lxUmOpen(w)?'u'+Math.max(...w.umean.filter(x=>!x.no).map(x=>x.at)).toString(36):'')+(window.lxUed?lxUed.sig(w):'');
window.lxUmIssue=w=>w.umean.filter(x=>!x.no).map(x=>x.req?'KULLANICI İSTEĞİ: '+x.req:'KULLANICI ANLAMI: kullanıcı bu karta şu anlamı ekletmek istiyor: "'+x.t+'". '+(x.ai?'Dersi denetleyen yapay zekâ bu anlamı'+(x.s?' şu cümlede':' cümlede')+' buldu'+(x.s?': "'+x.s+'"':'')+'; yine de kendin denetle.':x.ok?'Çevrim içi sözlük bu karşılığı doğruladı, yine de kendin denetle.':'Çevrim içi sözlük bu karşılığı DOĞRULAMADI; iyi bir sözlükle ayrıntılı denetle.')+' Bu, kullanıcının kendi isteğidir: "nadir anlam ekleme" kuralı bu anlam için geçerli değildir. Kelimenin gerçek bir anlamıysa, en yaygın anlamlardan olmasa bile, "from":0 ile kendi cümlesiyle ekle ve tr içinde kullanıcının yazdığı karşılık aynen geçsin. Var olan bir anlamla aynı ya da çok yakınsa yeni anlam açma, o anlamın tr alanına virgülle ekle. Kartta zaten 4 anlam varsa en yakın anlamın yanına ekle; hiçbirine yakın değilse ekleme. Eski anlamların hiçbirini silme. Kelimeyle uyumsuzsa EKLEME, kartı olduğu gibi bırak');
/* düzeltme karta uygulandıktan sonra: karta giren anlam bekleme listesinden düşer; iş gönderilmiş ve anlam girmemişse uygun bulunmamıştır, bir daha gönderilmez */
window.lxUmDone=function(k){const w=D.words[k];if(!w||!Array.isArray(w.umean))return;/* v1150 (O87): anlam karta girdi, bekleyen seviyesi yalnız o anlama yazılır */for(const x of w.umean){if(!x.lv||x.no)continue;const i=has(w,x.t);if(i<0)continue;const l=k.slice(0,k.indexOf(':')),n=senseList(w.tr).length,T=window.toast;try{window.toast=()=>{};if(n<2)setLevel(w,x.lv);else if(lxRich(w)&&w.lem&&D.words[w.lem])lxRichSet({k,lok:w.lem,l,word:w.w},i,x.lv);else lxSenseLevelSet(k,i,x.lv,l,k)}catch(e){console.error(e)}finally{window.toast=T}}const s=D.txtOut&&D.txtOut.sent&&D.txtOut.sent[k],at=s?+s[0]:0;w.umean=w.umean.filter(x=>x.req?!(at>=x.at):has(w,x.t)<0).map(x=>!x.no&&!x.req&&at>=x.at?{...x,no:1}:x);if(!w.umean.length)delete w.umean};
window.lxUmHtml=function(k){const w=D.words[k],ud=window.lxUed?lxUed.html(k):'',UM=w&&Array.isArray(w.umean)?w.umean:[];if(!w||!UM.length&&!ud)return'';return`<div class="wa-um">${ud}${UM.map((x,i)=>`<div class="${x.no?'no':''}"><span><b>${E(x.t)}</b><small>${x.no?'Bu kelimenin anlamı olarak doğrulanamadı, eklenmedi':x.req?'Ayırdığın anlam · örnek cümlesi ve resmi hazırlanıyor':x.ok?'Eklediğin anlam'+(x.lv?x.lv>=5?' · biliniyor':' · seviye '+x.lv:'')+' · örnek cümlesi hazırlanıyor':(x.lv?(x.lv>=5?'Biliniyor':'Seviye '+x.lv)+' · ':'')+'Ayrıntılı denetleniyor, uygunsa eklenecek'}</small></span><button type="button" aria-label="Kaldır" data-k="${E(k)}" onclick="lxWA.drop(this.dataset.k,${i},this)">${ic('close')}</button></div>`).join('')}</div>`};
/* ---- pencere */
let S=null;
const box=()=>document.querySelector('#sh2 .wa'),err=t=>`<p class="wa-note warn">${t}</p>`;
function shell(title,sub){document.getElementById('sh2')?.remove();const m=document.createElement('div');m.id='sh2';m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh wa-sh"><b>${E(title)}</b><small>${E(sub)}</small><div class="wa"></div><button type="button" onclick="this.closest('#sh2').remove()">Kapat</button></div>`;document.body.append(m);try{lxMenuDress(m.querySelector('.msh'))}catch(e){}}
const btn=(id,t,main)=>`<button type="button" class="wa-b${main?' main':''}" data-a="${id}">${t}</button>`;
const list=(tr)=>`<ol class="wa-ms">${senseList(tr).map(x=>`<li>${E(cleanM(x))}</li>`).join('')}</ol>`;
/* v1043 (Pilot 27.12: "anlam değil, anlama ek gizli anlam eklemek istiyorum… gizli anlam kısmı nereye gitti"): Eksik anlam penceresinde gizli karşılıklar (w.alt) anlamının altında görünür, ✕ ile kaldırılır; yazılan karşılık bir anlama dokunarak o anlamın gizli karşılığı yapılır. */
const hidOf=(w,i)=>String((w.alt||{})[i]||'').split(/\s*,\s*/).filter(Boolean);
const listH=k=>{const w=D.words[k];return`<ol class="wa-ms">${senseList(w.tr).map((x,i)=>{const H=hidOf(w,i);return`<li>${E(cleanM(x))}${H.length?`<span class="wa-hid"><small>gizli karşılık:</small>${H.map(t=>`<button type="button" data-a="xh" data-i="${i}" data-t="${E(t)}" aria-label="${E(t)}: gizli karşılığı kaldır">${E(t)}${ic('close')}</button>`).join('')}</span>`:''}</li>`}).join('')}</ol>`};
const hidPick=k=>{const SL=senseList(D.words[k].tr);return SL.length?`<div class="wa-hp"><small class="wa-s">Yeni anlam değil de var olan anlamın başka bir söylenişi mi? Anlamına dokun, gizli karşılığı olsun: kartta görünmez, cümlede o anlamı seçtirir.</small><div class="wa-chips">${SL.map((x,i)=>`<button type="button" data-a="h" data-i="${i}">${i+1}. ${E(cleanM(x))}</button>`).join('')}</div></div>`:''};
function reSense(k){const b=box();if(!b)return;const o=b.querySelector('.wa-ms');if(o)o.outerHTML=listH(k);const u=b.querySelector('.wa-um'),n=lxUmHtml(k);if(u)u.outerHTML=n;else if(n)b.querySelector('form').insertAdjacentHTML('beforebegin',n);on(S.act);refreshCard(k)}
function hidDone(k){const w=D.words[k];w.amod=Date.now();commit();try{lxDecorRefresh(w.w)}catch(e){}reSense(k)}
function senseAct(a,x){const k=S.k,w=D.words[k],i=document.getElementById('waM');if(!w||!i)return;
 if(a==='k'){i.value=(i.value.trim()+' '+x.textContent.toLocaleLowerCase('tr')).trim();i.focus();return}
 if(a==='xh'){const j=+x.dataset.i,t=tl(x.dataset.t),H=hidOf(w,j).filter(y=>tl(y)!==t);if(w.alt){if(H.length)w.alt[j]=H.join(', ');else delete w.alt[j];if(!Object.keys(w.alt).length)delete w.alt}hidDone(k);out(`<p class="wa-note"><b>${E(x.dataset.t)}</b> gizli karşılıklardan kaldırıldı.</p>`);return}
 if(a==='h'){const j=+x.dataset.i,P=[...new Set(parts(i.value))].slice(0,3);if(!P.length){out(err('Önce karşılığı yaz ya da çeviriden seç, sonra anlamına dokun.'));i.focus();return}
  const vis=P.filter(p=>has(w,p)>=0),New=P.filter(p=>has(w,p)<0);/* aynı karşılık başka anlamın gizli listesindeyse oradan alınır: iki anlam birden seçilmesin */
  if(w.alt)for(const q of Object.keys(w.alt)){if(+q===j)continue;const H=hidOf(w,q).filter(y=>!New.some(p=>tl(p)===tl(y)));if(H.length)w.alt[q]=H.join(', ');else delete w.alt[q]}
  const had=New.filter(p=>hidOf(w,j).some(y=>tl(y)===tl(p))),n=altAdd(w,j,New);
  if(n||had.length){/* aynı karşılık "yeni anlam" olarak bekliyorsa o istek düşer */if(w.umean){w.umean=w.umean.filter(u=>u.req||!New.some(p=>tl(p)===tl(u.t)));if(!w.umean.length)delete w.umean}i.value=''}
  hidDone(k);const ok=New.filter(p=>hidOf(w,j).some(y=>tl(y)===tl(p)));
  out((ok.length?`<p class="wa-note good"><b>${E(ok.join(', '))}</b>, ${j+1}. anlamın gizli karşılığı oldu. Kartta görünmez; cümlelerde bu anlamı seçtirir.</p>`:'')+(vis.length?`<p class="wa-note"><b>${E(vis.join(', '))}</b> kartta zaten yazıyor.</p>`:'')+(New.length>ok.length?err(`<b>${E(New.filter(p=>!ok.includes(p)).join(', '))}</b> eklenemedi: bir anlamda en çok 10 gizli karşılık olur, her biri en çok 26 harf.`):''))}}
function on(fn){const b=box();if(!b)return;b.querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>fn(x.dataset.a,x))}
// 1. adım: kelime
function open(q){const l=lang();S={l,q:tidy(q||'')};shell('Kelime ekle',LN(l)+' sözlüğüne');const b=box();
 b.innerHTML=`<form class="wa-f"><input id="waQ" lang="${l}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" maxlength="60" placeholder="${E(LN(l))} kelime ya da öbek" aria-label="Eklenecek kelime" value="${E(S.q)}"><button class="wa-b main" type="submit">Bak</button></form><div id="waR" aria-live="polite"></div>`;
 const i=b.querySelector('#waQ');b.querySelector('form').onsubmit=e=>{e.preventDefault();i.blur();look(i.value)};if(S.q)look(S.q);else setTimeout(()=>i.focus(),80)}
const out=h=>{const r=document.getElementById('waR');if(r)r.innerHTML=h;return!!r};
let tok=0;
async function look(q,sep){const l=S.l,my=++tok;q=tidy(q);if(q.length<1){out('');return}S.q=q;const i=document.getElementById('waQ');if(i&&i.value!==q)i.value=q;const alive=()=>my===tok&&document.getElementById('waR');
 const o=sep?null:find(l,q);
 if(o){const w=D.words[o.k],d=nk(w.w)!==nk(q);out(`<div class="wa-c"><p class="wa-note">${d?`“${E(q)}”, sözlüğünde <b>${E(w.w)}</b> olarak kayıtlı.`:'Bu kelime sözlüğünde var.'} Buradan mı devam edelim?</p><div class="wa-w">${E(w.w)}</div>${list(w.tr)}${lxUmHtml(o.k)}</div>${btn('mean','Eksik anlam ekle',1)}${btn('card','Kartı aç')}${d?`<button type="button" class="wa-l" data-a="sep">“${E(q)}” ayrı kart olsun</button>`:''}`);
  on(a=>a==='mean'?sense(o.k):a==='card'?card0(o.k):look(q,1));return}
 out('<p class="wa-note">Bakılıyor…</p>');const dp=await depot(l,q);if(!alive())return;
 if(dp){const w=dp.w||q,k0=wkey(l,w);if(live(D.words[k0])&&!sep)return look(w);out(`<div class="wa-c"><p class="wa-note">Sözlük deposunda hazır kartı var.</p><div class="wa-w">${E(w)}</div>${list(dp.c.senses.map(s=>s.tr).join(' / '))}</div>${btn('add','Sözlüğüme ekle',1)}`);
  on(async()=>{const r=addWord(l,w,'');out('<p class="wa-note">Ekleniyor…</p>');const k=r.k||r;try{await lxSozluk.fill(k)}catch(e){}done(k)});return}
 if(/[çğıöşİÇĞŞ]/.test(q)&&l!=='de'){const g=await gtxFull(q,'tr',l);if(!alive())return;const U=g?[...new Set([g.main,...g.pos.flatMap(p=>p.t.map(e=>e.t))].map(tidy).filter(Boolean))].slice(0,8):[];if(U.length){out(`<p class="wa-note">Bu Türkçe görünüyor. ${E(LN(l))} karşılığını seç:</p><div class="wa-chips">${U.map(x=>`<button type="button" data-a="w">${E(x)}</button>`).join('')}</div>`);on((a,x)=>look(x.textContent));return}}
 const g=await online(l,q);if(!alive())return;const b=bare(l,q),sug=[g&&g.fix,b!==q&&nk(b)!==nk(q)?b:''].filter(Boolean);
 const alt=sug.length?`<p class="wa-note">Bunu mu demek istedin?</p><div class="wa-chips">${sug.map(x=>`<button type="button" data-a="w">${E(x)}</button>`).join('')}</div>`:'';
 const T=g?g.T:[],pick=new Set(T.slice(0,Math.min(3,T.length)));
 const top=!g?err('İnternete ulaşılamadı. Kelimeyi şimdi ekleyebilirsin; anlamı sonra tamamlanır.'):!g.known?err(`“${E(q)}” çevrim içi sözlükte bulunamadı. Yazımını kontrol et.`):`<p class="wa-note">“${E(q)}” sözlüğünde ve depoda yok. Ekleyeyim mi?</p>`;
 out(`${top}${alt}${g&&g.known&&T.length?`<div class="wa-c"><div class="wa-w">${E(q)}</div><small class="wa-s">Çevrim içi sözlükten geçici anlam; istemediğine dokun</small><div class="wa-chips">${T.map(t=>`<button type="button" data-a="t" aria-pressed="${pick.has(t)}" class="${pick.has(t)?'on':''}">${E(t)}</button>`).join('')}</div></div>`:''}${btn('add',g&&!g.known?'Yazımı doğru, yine de ekle':'Sözlüğüme ekle',!g||g.known)}`);
 on((a,x)=>{if(a==='w')return look(x.textContent);if(a==='t'){const t=x.textContent;pick.has(t)?pick.delete(t):pick.add(t);x.classList.toggle('on',pick.has(t));x.setAttribute('aria-pressed',pick.has(t));return}const r=addWord(l,q,g&&g.known?T.filter(t=>pick.has(t)).join(', '):'');done(r.k||r)})}
function done(k){const w=D.words[k],rdy=!!(w.hint&&w.tr);if(!out(`<div class="wa-c ok"><p class="wa-note"><b>${E(w.w)}</b> sözlüğüne eklendi.</p>${w.tr?list(w.tr):''}<p class="wa-note">${rdy?'Hazır kartı depodan geldi.':'Örnek cümlesi, ipucu ve resmi kendiliğinden tamamlanacak.'}</p></div>${btn('mean','Eksik anlam ekle')}${btn('card','Kartı aç')}${btn('new','Başka kelime ekle')}`))return;on(a=>a==='mean'?sense(k):a==='card'?card0(k):open(''));try{setTimeout(()=>{try{lxAutoPrep()}catch(e){}},25000)}catch(e){}}
function card0(k){document.getElementById('sh2')?.remove();lxRowOpen(k)}
// 2. adım: eksik anlam
function sense(k,ctx){const w=D.words[k];if(!w)return;const l=k.slice(0,k.indexOf(':')),full=senseList(w.tr).length>=(typeof lxSenseMax==='function'?lxSenseMax(l,w.w):MAX),toks=ctx&&ctx.tr?[...new Set((ctx.tr.match(/\p{L}+/gu)||[]).filter(x=>x.length>=4))].slice(0,12):[];S={l,k,ctx};shell('Eksik anlam ekle',w.w);const b=box();
 b.innerHTML=`${w.tr?listH(k):''}${lxUmHtml(k)}${full?'<p class="wa-note">Kartta 4 anlam dolu. Yazdığın anlam, yakın olduğu anlamın yanına eklenir.</p>':''}${toks.length?`<small class="wa-s">Cümlenin çevirisinden seçebilirsin</small><div class="wa-chips">${toks.map(t=>`<button type="button" data-a="k">${E(t)}</button>`).join('')}</div>`:''}<form class="wa-f"><input id="waM" lang="tr" autocomplete="off" enterkeyhint="done" maxlength="60" placeholder="Türkçe anlam (ör. patlamak)" aria-label="Eklenecek Türkçe anlam"><button class="wa-b main" type="submit">Ekle</button></form><div id="waR" aria-live="polite"></div>${hidPick(k)}`;
 const i=b.querySelector('#waM');S.act=senseAct;on(S.act);b.querySelector('form').onsubmit=e=>{e.preventDefault();i.blur();check(k,i.value)};if(!toks.length)setTimeout(()=>i.focus(),80)}
async function check(k,v){const w=D.words[k],my=++tok,P=[...new Set(parts(v))].slice(0,3);if(!w||!P.length){out(err('Önce bir anlam yaz.'));return}const l=k.slice(0,k.indexOf(':'));out('<p class="wa-note">Doğrulanıyor…</p>');
 const R=[];for(const p of P){const i=has(w,p);R.push(i>=0?{p,s:'dup',i}:(w.umean||[]).some(x=>!x.no&&tl(x.t)===tl(p))?{p,s:'wait'}:{p,s:await verify(l,w.w||k.slice(3),p)})}
 if(my!==tok||D.words[k]!==w)return;const good=R.filter(x=>x.s==='ok'),bad=R.filter(x=>x.s==='no'||x.s==='net');for(const x of good)addMean(k,x.p,1);
 const h=R.map(x=>x.s==='ok'?`<p class="wa-note good"><b>${E(x.p)}</b> doğrulandı ve eklendi. Örnek cümlesi ve resmi kendiliğinden hazırlanacak.</p>`:x.s==='dup'?`<p class="wa-note"><b>${E(x.p)}</b> zaten var: ${x.i+1}. anlam.</p>`:x.s==='wait'?`<p class="wa-note"><b>${E(x.p)}</b> zaten ekleniyor.</p>`:err(x.s==='net'?`İnternete ulaşılamadı, <b>${E(x.p)}</b> doğrulanamadı ve eklenmedi.`:`<b>${E(x.p)}</b>, “${E(w.w)}” için doğrulanamadı ve eklenmedi.`)).join('');
 if(!out(h+(bad.length?btn('deep','Ayrıntılı denetlet, uygunsa eklensin'):'')))return;
 const u=document.querySelector('#sh2 .wa-um');if(good.length){const n=lxUmHtml(k);if(u)u.outerHTML=n;else document.querySelector('#sh2 .wa form').insertAdjacentHTML('beforebegin',n);const i=document.getElementById('waM');if(i)i.value='';refreshCard(k)}
 S.act=(a,x)=>{if(a==='deep'){for(const y of bad)addMean(k,y.p,0);out('<p class="wa-note">Denetime gönderildi. Uygunsa karta kendiliğinden eklenecek, değilse eklenmeyecek.</p>');reSense(k)}else senseAct(a,x)};on(S.act)}
function refreshCard(k){const n=window._sn,a=document.getElementById('ankim');if(!n||n.ok!==k||!a)return;document.querySelector('#sh .wa-um')?.remove();a.insertAdjacentHTML('afterend',lxUmHtml(k))}
function drop(k,i,b){const w=D.words[k];if(!w||!w.umean)return;w.umean.splice(i,1);if(!w.umean.length)delete w.umean;w.amod=Date.now();commit();const u=b&&b.closest('.wa-um');if(u)u.outerHTML=lxUmHtml(k);refreshCard(k)}
window.lxWA={refresh:k=>refreshCard(k),open,find,depot,sense,drop,verify,fromCard:()=>{const n=window._sn;if(n&&D.words[n.ok])sense(n.ok,{tr:n.ctxTr,s:n.ctxS,i:n.ctxI})}};
})();
