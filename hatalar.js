// v889: HATALARIM (Pilot 24.12: "sürekli yaptığım hataları düzeltecek bir şey olsa fena olmaz"; "İngilizce ise İngilizce, Almanca ise Almanca belirtmekte fayda var").
// Konuşma pratiğindeki düzeltmeler her gece 00:00'da Claude'un zamanlı görevi tarafından Drive'a yazılır:
//   Drive > "Lexora Otomasyon" > "Hatalarım" > lexora-hatalar-<dil>-<YYYYAAGG>[-NN].json   (yalnız EKLENİR; dosya değiştirilmez, her gece yeni dosya)
//   {format:'lexora-hatalar-v1', l:'en', at:'ISO', items:[{id, wrong, right, tr, note?, times?, dict?:['cut off', …]}]}
// Telefon dosyaları yalnız OKUR (drive.readonly), D.hatalar'a yazar (yedeğe ve eşitlemeye girer; iki cihaz kimliğe göre birleşir).
// Uygulamada iki yerde görünür: (1) Anki modunda dile göre ayrı "Hatalarım – <Dil>" destesi, kelime destelerinin üstünde
// (ön yüz Türkçe anlam, arka yüz doğru cümle + ses; tekrar eden hata öne geçer), (2) her gecenin dosyası "Hatalarım – <Dil>" kursunda bir ders olur ve
// Playlist'teki "Hatalarım – <Dil>" listesine girer (ses: Türkçesi → boşluk → doğru cümle iki kez; ekran kapalıyken de çalar).
// dict: hatadaki yaygın ve önemli kelime/öbek. Sözlükte yoksa normal kart olarak eklenir; metni olağan metin otomasyonundan,
// resmi Gemini akışından gelir (örnek cümle en yaygın kullanımı göstersin notu pakete eklenir).
(function(){
const API='https://www.googleapis.com/drive/v3/',RX=/^lexora-hatalar-([a-z]{2})-(\d{8})(?:-\d+)?\.json$/,FMT='lexora-hatalar-v1',q=encodeURIComponent,EVERY=2*3600e3,EL=LX_LANG_ALL;
const esc2=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LN=l=>(typeof LNAME!=='undefined'&&LNAME[l])||({en:'İngilizce',de:'Almanca',ru:'Rusça',fr:'Fransızca',es:'İspanyolca',it:'İtalyanca',ar:'Arapça',ja:'Japonca'}[l])||String(l).toUpperCase();
// v895 (Pilot 24.12: "My Mistakes dersini açınca Hatalarım yazıyor, Türkçe ifade olmaması lazım"): deste, kurs, ders ve Playlist listesi dersin kendi dilinde adlanır
const TTL={en:'My Mistakes',de:'Meine Fehler',ru:'Мои ошибки',fr:'Mes erreurs',es:'Mis errores',it:'I miei errori',el:'Τα λάθη μου',pt:'Meus erros',nl:'Mijn fouten'};
const NAME=l=>TTL[l]||TTL.en,MAXL=60;
const H=()=>{if(typeof D==='undefined')return{items:{},seen:{}};let h=D.hatalar;if(!h||typeof h!=='object'||Array.isArray(h))h=D.hatalar={v:1,items:{},seen:{}};if(!h.items||typeof h.items!=='object')h.items={};if(!h.seen||typeof h.seen!=='object')h.seen={};return h};
const norm=s=>String(s||'').normalize('NFC').toLowerCase().replace(/[’`´]/g,"'").replace(/[^\p{L}\p{N}' ]+/gu,' ').replace(/\s+/g,' ').trim();
const T=v=>typeof v==='string'&&v.trim()?v.replace(/\s+/g,' ').trim().slice(0,600):'';
const ds0=()=>typeof dayStart==='function'?dayStart():new Date().setHours(4,0,0,0);
const DAYMS=864e5;
const langs=()=>{const s=new Set();for(const it of Object.values(H().items))if(it&&it.l&&!it.del)s.add(it.l);return[...s].sort((a,b)=>(EL.indexOf(a)<0?9:EL.indexOf(a))-(EL.indexOf(b)<0?9:EL.indexOf(b))||(a<b?-1:1))};

// ---------- içe alma (aynı dosya/öğe iki kez sayılmaz; yeni gecede yine gelen hata "n. kez" olur ve öne geçer)
function addDict(l,d){const word=T(typeof d==='string'?d:d&&d.w);if(!word||word.length>60||word.split(' ').length>5||/[#:|]/.test(word))return 0;
 const k=typeof wkey==='function'?wkey(l,word):l+':'+word.toLowerCase();if(!k.slice(3))return 0;const o=D.words[k];
 if(o&&(o.s==1||o.s==2||o.s==3||o.of))return 0;/* sözlükte zaten var: dokunulmaz */
 const now=Date.now();D.words[k]={...(o||{}),w:(o&&o.w)||word,l,s:1,lv:1,int:0,prep:1,due:now,addAt:now,src:'hatalar',tags:'Hatalarım'};return 1}
/* v986: dict öğesi {w,tr} olabilir: tr = kelimenin BU cümledeki Türkçe anlamı (ör. cut out → sesi kesilmek). Yalnız Hatalarım'ın eklediği kelimeye anlam eklenir; senin kelimelerine dokunulmaz, hiçbir anlam silinmez. Anlam öne konur (anlam başına seviye/kart varsa sıra kaymasın diye sona), böylece kelime altı anlam doğru anlamı gösterir. */
function addSense(l,d){try{const word=T(d&&typeof d==='object'?d.w:''),tr=T(d&&typeof d==='object'?d.tr:'');if(!word||!tr||tr.length>60||/[\/|]/.test(tr))return 0;const k=typeof wkey==='function'?wkey(l,word):l+':'+word.toLowerCase(),w=D.words[k];if(!w||w.src!=='hatalar')return 0;
 const cur=String(w.tr||'').trim(),low=x=>x.toLocaleLowerCase('tr').replace(/\s+/g,' ').trim();if(cur&&cur.split(/\s+\/\s+|\n/).some(x=>low(x).includes(low(tr))))return 0;/* anlam başına seviye (w.sl) ya da anlam kartı (#n) varsa sıra kaymasın diye sona eklenir */const keep=Array.isArray(w.sl)&&w.sl.length||Object.keys(D.words).some(x=>x.startsWith(k+'#'));w.tr=!cur?tr:keep?cur+' / '+tr:tr+' / '+cur;w.mt=Date.now();return 1}catch(e){return 0}}
function ingest(j,src,lf){const out={n:0,again:0,dict:0,ok:0,ids:[]};if(!j||j.format!==FMT||!Array.isArray(j.items))return out;const l=String(lf||j.l||'').toLowerCase();if(!/^[a-z]{2}$/.test(l))return out;
 const h=H(),now=Date.now();
 /* v895: done = çözülen cümleler (doğru cümlenin kendisi). Önce bunlar işlenir; aynı dosyada yine hata olarak geçen cümle açık kalır. */
 for(const d of Array.isArray(j.done)?j.done.slice(0,400):[]){const r=T(typeof d==='string'?d:d&&(d.right||d.r));if(!r)continue;const it=h.items[l+'|'+norm(r)];if(it&&!it.done&&!it.del){it.done=now;it.ok=1;delete it.sc;delete it.rep;it.mt=now;out.ok=(out.ok||0)+1}}
 /* v983: "same" = aynı hata başka cümlede yeniden yapıldı; derste olan maddenin doğru cümlesi verilir. Yeni satır açılmaz, o madde ×N olur (cümlesi ve çevirisi değişmez). */
 j.items.forEach((x,i)=>{if(!x||typeof x!=='object')return;const sm=T(x.same),smId=sm&&l+'|'+norm(sm),smIt=smId&&h.items[smId];if(smIt){const sid=src+'#'+(T(String(x.id==null?'':x.id))||i);if(smIt.src&&smIt.src[sid])return;out.again++;if(smIt.del)delete smIt.del;delete smIt.done;delete smIt.sc;delete smIt.susp;delete smIt.bury;smIt.rep=1;smIt.src=smIt.src||{};smIt.src[sid]=1;smIt.n=(smIt.n||0)+1;smIt.weak=1;smIt.lt=now;smIt.mt=now;out.ids.push(smId);for(const d of Array.isArray(x.dict)?x.dict.slice(0,6):[])out.dict+=addDict(l,d);return}
  const r=T(x.right),tr=T(x.tr);if(!r||!tr)return;const id=l+'|'+norm(r);if(id.length<5)return;
  const sid=src+'#'+(T(String(x.id==null?'':x.id))||i),t=Math.max(1,Math.min(20,Math.round(+x.times)||1));let it=h.items[id];
  if(it&&it.src&&it.src[sid])return;
  if(!it){it=h.items[id]={l,r,tr,src:{},n:0,at:now};out.n++}else{out.again++;if(it.del)delete it.del;/* tekrar eden hata: yeniden öğrenilir, desteye en önden girer */delete it.done;delete it.sc;delete it.susp;delete it.bury;it.rep=1}
  out.ids.push(id);it.src[sid]=t;const ks=Object.keys(it.src);if(ks.length>40)for(const k of ks.slice(0,ks.length-40))delete it.src[k];
  it.n=(it.n||0)+t;if(it.n>1)it.weak=1;it.lt=now;it.mt=now;/* v989 (L18): elle düzeltilen cümlenin üzerine gece dosyası yazmaz */if(!it.ed){it.tr=tr;it.r=r}if(T(x.wrong))it.w=T(x.wrong);if(T(x.note))it.note=T(x.note);
  for(const d of Array.isArray(x.dict)?x.dict.slice(0,6):[])out.dict+=addDict(l,d)});
 for(const x of j.items)if(x&&typeof x==='object'&&Array.isArray(x.dict))for(const d of x.dict.slice(0,6))out.dict+=addSense(l,d);
 return out}
async function call(url,t){let r;for(let i=0;;i++){try{r=await fetch(url,{headers:{Authorization:'Bearer '+t}});break}catch(e){if(i>=2)throw new Error('NET');await new Promise(z=>setTimeout(z,700*2**i))}}if(r.status===401)throw new Error('GIRIS');if(!r.ok)throw new Error('Drive yanıtı '+r.status);return r}
let busy=null,lastTry=0;
async function sync(inter){if(busy)return busy;if(typeof lxGuest==='function'&&lxGuest())return 0;if(typeof D==='undefined'||!navigator.onLine||typeof lxDriveRoTok!=='function')return 0;lastTry=Date.now();
 return busy=(async()=>{const tot={n:0,again:0,dict:0,ok:0,files:0},LS=new Set();let err='';try{const h=H(),t=await lxDriveRoTok(!!inter);let L=[],pt='';
   do{const j=await(await call(API+'files?q='+q("name contains 'lexora-hatalar-' and trashed=false")+'&fields=nextPageToken,files(id,name,modifiedTime)&pageSize=1000'+(pt?'&pageToken='+q(pt):''),t)).json();L=L.concat(j.files||[]);pt=j.nextPageToken||''}while(pt);
   L=L.filter(f=>RX.test(f.name)).sort((a,b)=>a.name<b.name?-1:a.name>b.name?1:0);
   for(const f of L){if(h.seen[f.id]===f.modifiedTime)continue;let j=null;try{j=await(await call(API+'files/'+f.id+'?alt=media',t)).json()}catch(e){if(/GIRIS|NET/.test(e.message))throw e}
    const fb=f.name.replace(/\.json$/,''),r=ingest(j,fb,RX.exec(f.name)[1]);LS.add(RX.exec(f.name)[1]);tot.ok+=r.ok||0;tot.n+=r.n;tot.again+=r.again;tot.dict+=r.dict;tot.files++;h.seen[f.id]=f.modifiedTime}
   for(const l of LS)if(rebuild(l))tot.les=(tot.les||0)+1;
   h.at=Date.now()}catch(e){err=e.message==='GIRIS'?'Google izni gerekli.':e.message==='NET'?'İnternet yok.':e.message}finally{busy=null}
  const h=H();h.err=err;if(tot.files||tot.n||tot.again||tot.dict||tot.ok){try{if(tot.dict||tot.les)DV++}catch(e){}try{save()}catch(e){}}
  if(tot.n||tot.again||tot.dict||tot.ok){const m=[tot.n?tot.n+' yeni hata':'',tot.ok?tot.ok+' hata çözüldü':'',tot.again?tot.again+' tekrar eden hata':'',tot.dict?tot.dict+' kelime sözlüğe eklendi':'',tot.les?'ders güncellendi':''].filter(Boolean).join(', ');try{toast('📝 My Mistakes: '+m,6000)}catch(e){}
   try{if(tot.dict&&window.lxSozluk)lxSozluk.pending().catch(()=>{})}catch(e){}if(tot.les)setTimeout(auQueue,1500);refresh()}
  else if(inter)try{toast(err?'My Mistakes alınamadı: '+err:'Yeni hata yok.',4000)}catch(e){}
  return tot.n+tot.again})()}
function refresh(){try{if(document.body.classList.contains('reviewing'))return;if(document.getElementById('adlist')&&typeof adRender==='function')adRender();else if(document.getElementById('pllist')&&typeof draw==='function'&&!document.querySelector('dialog[open],#sh2,#sh:not(:empty)'))draw()}catch(e){}}
function auto(){try{if(typeof D==='undefined'||!window.booted||document.visibilityState!=='visible')return;const h=H();if(Date.now()-(h.at||0)>EVERY&&Date.now()-lastTry>15*60000)sync(false)}catch(e){}}
setTimeout(auto,25000);setInterval(auto,10*60000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(auto,6000)});

// ---------- sıra ve sayımlar (Anki ile aynı zamanlama: nextSc)
const SC=it=>it.sc&&typeof it.sc==='object'?it.sc:{t:0};
// v1092 (A25): My Mistakes destesi dil desteleriyle aynı düğmeleri taşır. Deste ayarı h.cfg[dil] = {nd: günlük yeni, rd: günlük tekrar, snd: sesi kendiliğinden oku}; bugünün sayaçları h.day.
const DK=['n','r','xn','xr','ah'],CF={nd:20,rd:200,snd:1};
const cfg=l=>({...CF,...((H().cfg||{})[l]||{})});
function cfgSet(l,k,v){const h=H();h.cfg=h.cfg||{};h.cfg[l]={...(h.cfg[l]||{}),[k]:v,mt:Date.now()};try{save()}catch(e){}}
function dayO(){const h=H(),d=ds0();if(!h.day||h.day.d!==d)h.day={d};for(const k of[...DK,'fg'])if(!h.day[k])h.day[k]={};return h.day}
const seenToday=it=>Array.isArray(it.hist)&&it.hist.length>0&&it.hist[it.hist.length-1][0]>=ds0();
function pools(l){const h=H(),now=Date.now(),d0=ds0(),eod=d0+DAYMS,L=[],R=[],N=[],y=dayO(),c=cfg(l),ah=(y.ah[l]||0)*DAYMS,fg=new Set(y.fg[l]||[]);
 for(const[id,it]of Object.entries(h.items)){if(!it||it.l!==l||it.done||it.del||it.susp||it.bury===d0)continue;const s=SC(it);if(!s.t)N.push(id);else if(s.t===2){if((s.due||0)<eod||(!seenToday(it)&&((ah&&s.due<eod+ah)||fg.has(id))))R.push(id)}else L.push(id)}
 const by=k=>(a,b)=>k(b)-k(a),it=id=>h.items[id];
 L.sort((a,b)=>(SC(it(a)).due||0)-(SC(it(b)).due||0));R.sort(by(id=>(it(id).n||1)*1e13-(SC(it(id)).due||0)));N.sort(by(id=>(it(id).rep?1e16:0)+(it(id).n||1)*1e13+(it(id).lt||0)));
 const nl=Math.max(0,c.nd+(y.xn[l]||0)-(y.n[l]||0)),Nq=N.filter((id,i)=>i<nl||it(id).rep);
 return{L,R:R.slice(0,Math.max(0,c.rd+(y.xr[l]||0)-(y.r[l]||0))),N:Nq,now}}
function counts(l){const p=pools(l),lim=Date.now()+20*60000;return{n:p.N.length,l:p.L.filter(id=>(SC(H().items[id]).due||0)<=lim).length,r:p.R.length}}
function pick(l){const p=pools(l),h=H(),due=id=>SC(h.items[id]).due||0;const L0=p.L.find(id=>due(id)<=p.now);if(L0)return L0;if(p.R.length)return p.R[0];if(p.N.length)return p.N[0];const LA=p.L.find(id=>due(id)<=p.now+20*60000);return LA||null}

// ---------- Anki modu: deste satırları (kelime destelerinin üstünde)
function rows(qy,showCounts){const qq=String(qy||'').trim().toLowerCase();let due=0,wide=0;const LL=langs(),last=typeof adLS!=='undefined'?adLS.get('last',''):'';if(!LL.length){const dl=typeof D!=='undefined'&&D.lang;LL.push(EL.includes(dl)?dl:'en')}const html=LL.map(l=>{const nm=NAME(l);if(qq&&!nm.toLowerCase().includes(qq))return'';const c=counts(l),z=v=>v?'':' z',id='!h:'+l,pz=typeof adPaused==='function'&&adPaused(id),pt=pz?'Beklemeden çıkar':'Beklemeye al';if(!pz){due+=c.n+c.l+c.r;wide=Math.max(wide,...[c.n,c.l,c.r].map(v=>String(v).length))}
  return`<div class="ad-row hx-row${last===id?' sel':''}${pz?' pz':''}" data-d="${id}" style="padding-left:16px"><button class="ad-chev none" tabindex="-1" aria-hidden="true">${typeof adI==='function'?adI('chev'):''}</button><span class="ad-name top">${esc2(nm)}</span><button class="ad-pzb" aria-label="${pt}" title="${pt}">${pz?'▶':'⏸'}</button>${pz?'<span class="ad-cnt"><span class="ad-pzt">Beklemede</span></span>':showCounts!==false?`<span class="ad-cnt"><b class="cn${z(c.n)}">${c.n}</b><b class="cl${z(c.l)}">${c.l}</b><b class="cr${z(c.r)}">${c.r}</b></span>`:''}</div>`}).join('');return{html,due,wide}}
function menu(l){if(typeof adMenuSheet!=='function'){start(l);return}const h=H(),n=Object.values(h.items).filter(it=>it&&it.l===l&&!it.del).length,d=Object.values(h.items).filter(it=>it&&it.l===l&&it.done&&!it.del).length,id='!h:'+l,pz=typeof adPaused==='function'&&adPaused(id),su=Object.values(h.items).filter(it=>it&&it.l===l&&it.susp&&!it.done&&!it.del).length;try{adLS.set('last',id)}catch(e){}
 adMenuSheet([`<b class="ad-mh">${esc2(NAME(l))} · ${n} cümle${d?', '+d+' bitti':''}</b>`,`<button onclick="closeSheet();lxHata.start('${l}')">Çalış</button>`,`<button onclick="closeSheet();lxHata.modes('${l}')">Çalışma modları</button>`,`<button onclick="closeSheet();lxHata.custom('${l}')">Özel çalışma</button>`,`<button onclick="closeSheet();adPauseSet('${id}',${!pz})">${pz?'Beklemeden çıkar':'Beklemeye al'}</button>`,`<button onclick="closeSheet();lxHata.set('${l}')">Deste ayarları</button>`,...(su?[`<button onclick="closeSheet();lxHata.unsusp('${l}')">Askıdakileri geri al (${su})</button>`]:[]),`<button onclick="closeSheet();lxHata.play('${l}')">Dinle (Playlist)</button>`,`<button onclick="closeSheet();lxHata.sync(true)">Drive'dan şimdi al</button>`])}

// ---------- çalışma ekranı (Anki modunun görünümüyle aynı: üst sayaç, alt beş düğme)
let S=null,cardA=null;
// v890: henüz hiç hata yoksa desteye dokununca Drive'dan alır (gerekirse Google izni sorar)
function start(l){if(!Object.values(H().items).some(it=>it&&it.l===l&&!it.del)){try{toast('☁️ '+NAME(l)+' Drive\'dan alınıyor…',3000)}catch(e){}sync(true).then(()=>{if(Object.values(H().items).some(it=>it&&it.l===l&&!it.del))start(l)});return}try{if(typeof rv!=='undefined')rv=null}catch(e){}S={l,k:null,ans:false};document.body.classList.add('reviewing');show()}
function back(){stopSay();document.getElementById('wb')?.remove();S=null;if(typeof revScreen==='function')revScreen();else{document.body.classList.remove('reviewing');try{draw()}catch(e){}}}
function show(){const v=document.getElementById('v');if(!v||!S)return;document.getElementById('wb')?.remove();const l=S.l,h=H();if(!S.ans||!S.k||!h.items[S.k])S.k=pick(l);const c=counts(l),it=S.k&&h.items[S.k],s=it?SC(it):null,ct=s?s.t:-1,u=x=>it&&((x==='cn'&&ct===0)||(x==='cl'&&(ct===1||ct===3))||(x==='cr'&&ct===2))?' cur':'';
 const top=`<div class="rtop rtop-anki"><button class="rback" title="Geri" aria-label="Geri" onclick="lxHata.back()">${lxIcon('back','solo')}</button><span class="rcounts"><b class="cn${u('cn')}">${c.n}</b><b class="cl${u('cl')}">${c.l}</b><b class="cr${u('cr')}">${c.r}</b></span>${typeof lxCoinChip==='function'?lxCoinChip():''}${it?(lv=>`<span class="rlvl rlv${lv}" role="button" tabindex="0" title="Seviyeyi değiştir" aria-label="Seviye ${lv}, değiştir" onclick="lxHata.lvPick(this)"><span class="rlb">${[1,2,3,4,5].map(i=>`<i class="${i<=lv?'on':''}"></i>`).join('')}</span><b>Sv ${lv}</b></span>`)(lvFromSc(s)):''}<span class="rsp"></span>${S.undo?`<button title="Geri al" aria-label="Geri al" onclick="lxHata.undo()">${lxIcon('undo','solo')}</button>`:''}${it?`<button title="Ayarlar" aria-label="Ayarlar" onclick="lxHata.gear()">${lxIcon('gear','solo')}</button><button title="Seçenekler" aria-label="Seçenekler" onclick="lxHata.more()">${lxIcon('more','solo')}</button>`:''}</div>`;
 if(!it){v.innerHTML=`<div class="rev hx-rev">${top}<div class="rdone"><h2>🎉 Tebrikler!</h2><p>${esc2(NAME(l))} için şimdilik bitti.</p>${S.undo?'<button onclick="lxHata.undo()">↶ Geri al</button>':''}<button onclick="lxHata.back()">Destelere dön</button></div></div>`;return}
 const now=Date.now(),lab=e=>typeof btnLabel==='function'?btnLabel(s,e,now):'';
 v.innerHTML=`<div class="rev hx-rev">${top}<div class="hx-card" id="hxcard"><div class="hx-tag">${it.mk?'⭐ ':''}${esc2(NAME(l))}${it.n>1?` · <b>${it.n}. kez</b>`:''}</div><div class="hx-q">${esc2(it.tr)}</div>${S.ans?`<div class="hx-sep"></div><div class="hx-a" lang="${l}">${esc2(it.r)}</div><button class="hx-say" onclick="lxHata.say()" aria-label="Dinle">${lxIcon('speaker','solo')}</button>${it.w?`<div class="hx-w"><s lang="${l}">${esc2(it.w)}</s><small>senin cümlen</small></div>`:''}${it.note?`<div class="hx-note">${esc2(it.note)}</div>`:''}`:''}</div>
 <div class="rbot">${S.ans?[['Tekrar','a1','↑'],['Zor','a2','←'],['İyi','a3','→'],['Kolay','a4','↓'],['Biliyorum','a5','✓']].map(([n,c2,ar],i)=>`<button class="${c2}" onclick="lxHata.answer(${i+1})"><small>${i===4?'bitir':lab(i+1)}</small>${n}<em class="ar">${ar}</em></button>`).join(''):'<button class="show" onclick="lxHata.reveal()">Cevabı göster</button>'}</div></div>`;
 if(S.ans&&!S.mute&&cfg(l).snd)say();S.mute=false}
function reveal(){if(!S)return;S.ans=true;show()}
function answer(e){if(!S||!S.ans||!S.k)return;const h=H(),it=h.items[S.k];if(!it){S.ans=false;show();return}const now=Date.now(),s0=SC(it);
 snap();{const y=dayO(),f=!s0.t?'n':s0.t===2?'r':'';if(f)y[f][S.l]=(y[f][S.l]||0)+1}
 if(e===5){it.done=1;delete it.sc;reLes(S.l)}else{let s;try{s=nextSc(s0,e,now,true)}catch(x){s={t:2,ivl:1,due:ds0()+DAYMS}}it.sc=s}
 delete it.rep;it.mt=now;(it.hist=it.hist||[]).push([now,e]);if(it.hist.length>30)it.hist.splice(0,it.hist.length-30);
 try{save()}catch(x){}stopSay();S.ans=false;S.k=null;show()}
// ---------- v1092: çalışma ekranının düğmeleri (Lexi modundaki geri al, çark ve ⋮ ile aynı). Her işlemden önce maddenin ve günün hâli saklanır.
const cp=x=>JSON.parse(JSON.stringify(x)),IC=n=>lxIcon(n,'solo'),row=(js,i,t,dis)=>`<button ${dis?'disabled':''} onclick="closeSheet();${js}"><span class="rvi">${i}</span><span>${t}</span></button>`;
const curIt=()=>S&&S.k&&H().items[S.k]||null;
function sheet(html,cls){closeSheet();const m=document.createElement('div');m.className='rmenu2 px-sheet';m.innerHTML=`<div class="mbg" onclick="closeSheet()"></div><div class="msh ${cls||'px'}">${html}</div>`;document.body.append(m)}
function reLes(l){setTimeout(()=>{try{if(rebuild(l)){save();auQueue()}}catch(x){}},400)}
function snap(){S.undo={k:S.k,it:cp(H().items[S.k]),day:cp(dayO())};S.redo=null}
function put(u){const h=H(),r={k:u.k,it:cp(h.items[u.k]),day:cp(dayO())},open=x=>!x.done&&!x.del;h.items[u.k]={...cp(u.it),mt:Date.now()};if(u.day.d===ds0())h.day=cp(u.day);if(open(r.it)!==open(u.it))reLes(S.l);return r}
function undo(){if(!S||!S.undo)return;const u=S.undo;stopSay();S.redo=put(u);S.undo=null;S.k=u.k;S.ans=true;S.mute=true;try{save()}catch(e){}show()}
function redo(){if(!S||!S.redo)return;const u=S.redo;S.undo=put(u);S.redo=null;S.k=null;S.ans=false;try{save()}catch(e){}show()}
function act(fn,msg,stay){const it=curIt();if(!it)return;snap();fn(it);it.mt=Date.now();try{save()}catch(e){}stopSay();if(stay)S.mute=true;else{S.ans=false;S.k=null}show();if(msg)try{toast(msg,4000)}catch(e){}}
function more(){const it=curIt();if(!it)return;rvPop(row('lxHata.edit()',IC('edit'),'Kartı düzenle')+`<button class="rvm-dis${S.redo?' on':''}" ${S.redo?'':'disabled'} onclick="closeSheet();lxHata.redo()"><span class="rvi rvi-redo">${IC('undo')}</span><span>Yeniden yap</span></button>`
 +row('lxHata.mark()',IC('star'),it.mk?'İşareti kaldır':'Notu İşaretle')+row('lxHata.bury()',RVI.bury,'Kartı Göm')+row('lxHata.susp()',IC('pause'),'Kartı Askıya Al')+row('lxHata.del()',IC('trash'),'Notu Sil')+row('revBoard()',RVI.board,'Yazı tahtasını etkinleştir'))}
function gear(){const it=curIt();if(!it)return;const s=SC(it);rvPop('<b class="ad-mh">Kart ve deste</b>'+row('lxHata.say()',IC('speaker'),'Seslendir')+row(`lxHata.set('${S.l}')`,IC('gear'),'Deste ayarları')+row('lxHata.info()',IC('text'),'Kart bilgisi')+row('lxHata.due()',IC('clock'),'Vadeyi ayarla')+row('lxHata.forget()',IC('repeat'),'Unut (yeni kart yap)')
 +`<small class="rv-sm">${it.n||1} kez yapılan hata · ${s.lapses||0} kez unutuldu · ${s.reps||0} tekrar</small>`)}
const mark=()=>act(it=>{if(it.mk)delete it.mk;else it.mk=1},'',true),bury=()=>act(it=>{it.bury=ds0()},'Kart yarına kadar gömüldü'),susp=()=>act(it=>{it.susp=1},'Kart askıya alındı');
function del(){sheet('<b>Cümle silinsin mi?</b><small>Desteden ve My Mistakes dersinden çıkar. Aynı hatayı yeniden yaparsan geri gelir.</small><button class="pxd" onclick="closeSheet();lxHata.delDo()">Sil</button><button onclick="closeSheet()">Vazgeç</button>')}
function delDo(){const l=S&&S.l;act(it=>{it.del=1},'Cümle silindi');if(l)reLes(l)}
function forget(){sheet('<b>Kart unutulsun mu?</b><small>Tekrar planı silinir, kart yeni kart olur.</small><button onclick="closeSheet();lxHata.forgetDo()">Evet, unut</button><button onclick="closeSheet()">Vazgeç</button>')}
const forgetDo=()=>act(it=>{delete it.sc},'Kart yeni kart yapıldı');
function due(){sheet('<b>Vadeyi ayarla</b><small>Kaç gün sonra tekrar edilsin? (0 = bugün)</small><input id="hxdue" type="number" min="0" value="1" inputmode="numeric"><button onclick="lxHata.dueDo()">Uygula</button><button onclick="closeSheet()">Vazgeç</button>')}
function dueDo(){const n=Math.max(0,parseInt(document.getElementById('hxdue').value,10)||0);closeSheet();act(it=>{const s={...SC(it)};if(s.t!==2){s.t=2;s.ivl=Math.max(1,n);s.fac=s.fac||2500;s.reps=Math.max(1,s.reps||0);delete s.step}s.due=ds0()+n*DAYMS;it.sc=s},'Vade: '+(n?n+' gün sonra':'bugün'))}
function info(){const it=curIt();if(!it)return;const s=SC(it),F=t=>t?new Date(t).toLocaleDateString('tr',{day:'2-digit',month:'short',year:'numeric'}):'—',A=it.hist||[],B=['','Tekrar','Zor','İyi','Kolay','Biliyorum'],kv=(a,b)=>`<tr><td>${a}</td><td><b>${b}</b></td></tr>`;
 sheet(`<b>Kart bilgisi</b><small>${esc2(it.r)}</small><table class="pxt">${kv('Eklenme',F(it.at))}${kv('Son çalışma',F(A.length&&A[A.length-1][0]))}${kv('Sıradaki tekrar',s.t?F(s.due):'Yeni')}${kv('Aralık',s.ivl?s.ivl+' gün':'—')}${kv('Bu hatayı yapma',(it.n||1)+' kez')}${kv('Unutma',s.lapses||0)}${kv('Seviye',lvFromSc(s))}${kv('Deste',esc2(NAME(it.l)))}</table>${A.length?`<b>Geçmiş</b><table class="pxt">${A.slice(-15).reverse().map(x=>kv(F(x[0]),B[x[1]]||x[1])).join('')}</table>`:''}<button onclick="closeSheet()">Kapat</button>`)}
function edit(){const it=curIt();if(!it)return;sheet(`<b>Kartı düzenle</b><small>Doğru cümle</small><textarea id="hxer" rows="3" lang="${it.l}" spellcheck="false">${esc2(it.r)}</textarea><small>Türkçesi</small><textarea id="hxet" rows="3" lang="tr" spellcheck="false">${esc2(it.tr)}</textarea><button onclick="lxHata.editDo()">Kaydet</button><button onclick="closeSheet()">Vazgeç</button>`,'px hx-ed')}
function editDo(){const r=T(document.getElementById('hxer').value),tr=T(document.getElementById('hxet').value),it=curIt();if(!it)return;if(!r||!tr){toast('Cümle ve Türkçesi boş olamaz');return}closeSheet();if(r===it.r&&tr===it.tr)return;const rr=r!==it.r,l=it.l;act(x=>{x.r=r;x.tr=tr;x.ed=Date.now()},'Kart düzeltildi',true);
 try{if(rr)for(const t of D.texts||[])if(t&&t.src==='hatalar'&&t.l===l)t.hxSig=''}catch(e){}reLes(l)}
function lvPick(el){const it=curIt();if(!it||typeof lxLvPop!=='function')return;const c=lvFromSc(SC(it));lxLvPop({over:1,t:NAME(it.l),cur:c,anchor:el,ign(){},dict(){},pick:n=>{if(n===c)return;const l=it.l;act(x=>{if(n===5){x.done=1;delete x.sc;return}const w={s:1,sc:{...SC(x)}};setLevel(w,n);x.sc=w.sc},n===5?'Biliyorum':'Seviye '+n);if(n===5)reLes(l)}});document.querySelector('#lvp3 .lvp-act')?.remove()}
// deste menüsü: ayarlar, özel çalışma, çalışma modları, askıdakiler
function set(l){const c=cfg(l);sheet(`<b>Deste ayarları · ${esc2(NAME(l))}</b><label>Günlük yeni kart<input type="number" min="0" inputmode="numeric" value="${c.nd}" onchange="lxHata.cfgSet('${l}','nd',Math.max(0,parseInt(this.value,10)||0))"></label><label>Günlük tekrar<input type="number" min="1" inputmode="numeric" value="${c.rd}" onchange="lxHata.cfgSet('${l}','rd',Math.max(1,parseInt(this.value,10)||200))"></label><label class="auto"><input type="checkbox" role="switch" ${c.snd?'checked':''} onchange="lxHata.cfgSet('${l}','snd',this.checked?1:0)"> <span>Sesi kendiliğinden oku<br><small>Cevap açılınca doğru cümle okunur</small></span></label><small>Öğrenme adımları ve algoritma bütün destelerde ortaktır.</small><button onclick="closeSheet();lxHata.leave();revSettings()">Ortak deste ayarları</button><button onclick="lxHata.setDone()">Tamam</button>`,'ad-set')}
function setDone(){closeSheet();if(S){S.mute=true;show()}else refresh()}
function leave(){stopSay();S=null;document.body.classList.remove('reviewing','adfull')}
function custom(l){const r=(t,id,v,k)=>`<label class="pxr">${t}<input id="${id}" type="number" min="1" value="${v}"><button onclick="lxHata.customDo('${l}','${k}','${id}')">Uygula</button></label>`;sheet(`<b>Özel çalışma · ${esc2(NAME(l))}</b>${r('Bugünkü yeni kart limitini artır','hx1',10,'xn')}${r('Bugünkü tekrar limitini artır','hx2',50,'xr')}${r('İleri tekrar: sonraki kaç günün kartları','hx3',3,'ah')}${r('Unutulan kartlar: son kaç gün','hx4',7,'fg')}<button onclick="closeSheet()">Kapat</button>`)}
function customDo(l,k,id){const n=Math.max(1,parseInt(document.getElementById(id).value,10)||1),y=dayO();let m='';if(k==='xn'){y.xn[l]=(y.xn[l]||0)+n;m='Bugün +'+n+' yeni kart'}else if(k==='xr'){y.xr[l]=(y.xr[l]||0)+n;m='Bugün +'+n+' tekrar kartı'}else if(k==='ah'){y.ah[l]=n;m='Sonraki '+n+' gün tekrara eklendi'}
 else{const t0=Date.now()-n*DAYMS;y.fg[l]=Object.entries(H().items).filter(([i,it])=>it&&it.l===l&&!it.done&&!it.del&&(it.hist||[]).some(x=>x[0]>=t0&&x[1]===1)).map(x=>x[0]);m=y.fg[l].length+' unutulan kart eklendi'}
 try{save()}catch(e){}closeSheet();toast(m);refresh()}
function unsusp(l){let n=0;for(const it of Object.values(H().items))if(it&&it.l===l&&it.susp){delete it.susp;it.mt=Date.now();n++}try{save()}catch(e){}toast(n+' kart yeniden çalışmada');refresh()}
function modes(l){const t=(D.texts||[]).find(x=>x&&x.src==='hatalar'&&x.l===l);if(!t){toast(NAME(l)+' dersi henüz yok');return}leave();if(D.lang!==l)D.lang=l;openL(D.texts.indexOf(t),true);lessonStudyMode('build',true)}

// ---------- ses: ElevenLabs (Lexora'nın ders okuma sesi, Cloudflare üzerinden; anahtar telefonda değil), yoksa telefonun sesi
const canEL=l=>EL.includes(l)&&typeof ttsFetchBlob==='function'&&typeof ttsConfigured==='function'&&ttsConfigured();
function stopSay(){try{if(cardA){cardA.pause();cardA=null}}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
async function say(){if(!S||!S.k)return;const it=H().items[S.k];if(!it)return;stopSay();const k=S.k;
 try{if(canEL(it.l)&&(typeof ttsEnabled!=='function'||ttsEnabled(it.l))){const b=await ttsFetchBlob(it.r,it.l);if(!S||S.k!==k||!S.ans)return;const a=cardA=new Audio(URL.createObjectURL(b));await a.play();return}}catch(e){}
 try{if(typeof speak==='function')speak(it.r,it.l)}catch(e){}}
addEventListener('keydown',e=>{if(!S||!document.querySelector('.hx-rev')||document.querySelector('.rmenu2,#lvp3'))return;if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test((e.target&&e.target.tagName)||''))return;e.stopImmediatePropagation();
 const m={ArrowUp:1,ArrowLeft:2,ArrowRight:3,ArrowDown:4,'1':1,'2':2,'3':3,'4':4,'5':5};if(!S.ans&&(e.key===' '||e.key==='Enter')){e.preventDefault();reveal()}else if(S.ans&&m[e.key]){e.preventDefault();answer(m[e.key])}else if(S.ans&&(e.key===' '||e.key==='Enter')){e.preventDefault();answer(3)}else if(e.key==='z'&&S.undo)undo();else if(e.key==='Escape')back()},true);

// ---------- Playlist: her gece dosyası bir DERS olur, "Hatalarım – <Dil>" kursunda (Pilot 24.12: "playlist bir doküman üzerinden, bir ses dosyası üzerinden ekleniyor").
// Ders metni yalnız doğru cümlelerdir. Türkçe metne GİRMEZ (Pilot: "İngilizce dersinin içine Türkçe bir şey koyarsan onu yok sayacak"): mavi kelime olmaz,
// sözlüğe önerilmez; her cümlenin altyazı çevirisi olarak görünür ve seste okunur. Ses telefonda üretilir (Lexora'nın ElevenLabs sesi):
// Türkçesi → senin söylemen için boşluk → doğru cümle → kısa ara → doğru cümle yeniden. Tek WAV, ders sesi olarak saklanır; ders "Hatalarım – <Dil>" playlist'ine girer.
const HXL='hx',fmtD=d=>d.toLocaleDateString('tr-TR',{day:'numeric',month:'long'});
function course(l){D.courses=D.courses||[];let c=D.courses.find(c=>c&&c.l===l&&c.hx);if(!c){c={id:uid('c'),l,n:NAME(l),at:Date.now(),hx:1};D.courses.push(c)}else if(c.n!==NAME(l))c.n=NAME(l);return c.id}
function dlab(f){const m=/-(\d{4})(\d{2})(\d{2})(?:-(\d+))?$/.exec(f);return m?fmtD(new Date(+m[1],+m[2]-1,+m[3]))+(m[4]?' ('+(+m[4])+')':''):fmtD(new Date())}
// v890: ders adı dersin kendi dilinde (Pilot: "ders adı da İngilizce olmalı"); bilinmeyen dilde İngilizce
// v895 (Pilot 24.12: "hataları kümülatif toplayacağız; çözdüklerimizi tekrar sormayacaksın; bu bana özel çalışma sayfası"):
// dil başına TEK ders ("My Mistakes"). İçinde yalnız AÇIK hatalar durur (çok tekrar eden üstte, sonra en yeni); çözülen (gece dosyasındaki done ya da Anki modunda "Biliyorum") dersten çıkar,
// yeniden yapılan hata geri gelir. Cümle listesi değişince metin ve ses yeniden kurulur. Eski gecelik dersler (hxf) bu derse çevrilir, fazlası kaldırılır.
// Ders kişiseldir: ortak depoya gönderilmez (gemdrive.js lxDepoPush c.hx kursunu atlar).
// v983 (Pilot 26.12: "aynı hata ikinci defa olursa çarpı iki, halen zayıf; orayı güncel tut"): tekrar eden hata yeni satır açmaz, maddenin sayacı artar (×2, ×3…),
// madde zayıf sayılır (Anki'de yeniden öğrenmeye girer) ve dersin EN ÜSTÜNE çıkar (en çok tekrar eden, eşitse en son tekrar edilen önce). Tek kez yapılan hatalar
// geliş sırasıyla altta durur; yeni günün hataları dersin SONUNA eklenir. Sayaç ders çevirisinin başında görünür ("×2 · Sesin kesildi."), seste okunmaz.
const rep=it=>(it.n||1)>1;
function openIds(l){return Object.entries(H().items).filter(([id,it])=>it&&it.l===l&&!it.done&&!it.del).sort((x,y)=>{const a=x[1],b=y[1];if(rep(a)!==rep(b))return rep(a)?-1:1;
 if(rep(a))return((b.n||1)-(a.n||1))||((b.lt||0)-(a.lt||0))||(x[0]<y[0]?-1:1);return((a.at||0)-(b.at||0))||(x[0]<y[0]?-1:1)}).map(x=>x[0])}
const disp=it=>({...it,tr:(rep(it)?'×'+(it.n|0)+' · ':'')+it.tr});
function reading(){try{return(tab==='read'||tab==='vid')&&!!D.texts[cur]&&D.texts[cur].src==='hatalar'}catch(e){return false}}
function drop(ts){if(!ts.length)return;let cid=null;try{cid=D.texts[cur]&&D.texts[cur].id}catch(e){}const ids=new Set(ts.map(t=>t.id));D.texts=D.texts.filter(t=>!t||!ids.has(t.id));
 try{if(cid!=null){const i=D.texts.findIndex(t=>t&&t.id===cid);if(i>=0)cur=i}}catch(e){}
 if(Array.isArray(D.recent))D.recent=D.recent.filter(id=>!ids.has(id));if(ids.has(D.last))delete D.last;
 for(const p of Object.values(D.playlists||{})){if(!p||typeof p!=='object')continue;if(Array.isArray(p.ids)){const k=p.ids.filter(id=>!ids.has(id));p.ids.length=0;p.ids.push(...k)}for(const z of p.lists||[])if(Array.isArray(z.ids)&&z.ids!==p.ids){const k=z.ids.filter(id=>!ids.has(id));z.ids.length=0;z.ids.push(...k)}}}
let rbLater=0;
// v907 (Pilot 24.12: "My Mistakes'in çevirileri hatalı"): ders cümlelerinin Türkçesi HER ZAMAN gece dosyasındaki elle yazılmış çeviridir (cues[].tr VE trs).
// Eskiden metin/cümle modunun trs'i boş kalıp çeviri servisinden doluyordu; liste sırası değişince de trs ve cümle sınırları eski sıraya göre kalıyordu (her cümlede başka cümlenin çevirisi).
function setTr(t,its){try{if(typeof lxClearTextCaches==='function')lxClearTextCaches(t)}catch(e){}let ch=false;(t.cues||[]).forEach((q,i)=>{if(q&&its[i]&&q.t===its[i].r&&q.tr!==its[i].tr){q.tr=its[i].tr;ch=true}});
 if(typeof sentsOf!=='function')return ch;const trs={};let e=0,k=0;const ends=its.map(it=>(e+=it.r.length+1));sentsOf(t).forEach(([a],i)=>{while(k<ends.length-1&&a>=ends[k])k++;if(its[k])trs[i]=its[k].tr});
 if(JSON.stringify(t.trs||null)!==JSON.stringify(trs)){t.trs=trs;ch=true}return ch}
function rebuild(l,force){if(typeof D==='undefined'||!Array.isArray(D.texts))return null;const all=D.texts.filter(x=>x&&x.src==='hatalar'&&x.l===l);if(!force&&reading()&&all.length){if(!rbLater)rbLater=setTimeout(()=>{rbLater=0;try{migrate()}catch(e){}},60000);return null}
 const h=H(),ids=openIds(l).slice(0,MAXL);let t=all.find(x=>x.hxAll)||all[0]||null;drop(all.filter(x=>x!==t));
 if(!ids.length){if(t)drop([t]);return null}
 let made=false;if(!t){t={id:uid('t'),l,c:course(l),n:NAME(l),t:'',src:'hatalar',hxAll:1,at:Date.now()};D.texts.push(t);made=true}
 const sig=ids.join('\n');let ch=made;if(!t.hxAll){t.hxAll=1;ch=true}if(t.hxf){delete t.hxf;ch=true}if(t.n!==NAME(l)){t.n=NAME(l);ch=true}const cid=course(l);if(t.c!==cid){t.c=cid;ch=true}
 if(t.hxSig!==sig){const its=ids.map(id=>disp(h.items[id]));t.t=its.map(it=>it.r).join('\n');try{if(typeof lxClearTextCaches==='function')lxClearTextCaches(t)}catch(e){}t.hxIds=ids;t.hxSig=sig;t.cues=its.map(it=>({a:0,b:0,t:it.r,tr:it.tr}));t.cueEst=1;
  delete t.au;delete t.auLocal;delete t.hxNoAu;delete t.hxErr;delete t.dur;delete t.done;delete t.si;delete t.vt;delete t.trs;delete t.translations;t.pg=0;t.hxTry=0;t.hxLast=0;t.mt=Date.now();ch=true}
 if(setTr(t,ids.map(id=>disp(h.items[id])))){t.mt=Date.now();ch=true}
 plAdd(t);return ch?t:null}
// açılışta: eski adlar (Hatalarım – İngilizce) ve gecelik dersler yeni düzene çevrilir
function migrate(){try{if(typeof D==='undefined'||!Array.isArray(D.texts)||!window.booted)return;let ch=0;const LL=new Set(langs());for(const t of D.texts)if(t&&t.src==='hatalar'&&t.l)LL.add(t.l);
  for(const l of LL)if(rebuild(l))ch++;
  for(const c of D.courses||[])if(c&&c.hx&&c.n!==NAME(c.l)){c.n=NAME(c.l);ch++}
  for(const[l,p]of Object.entries(D.playlists||{}))for(const z of(p&&p.lists)||[])if(z&&z.id===HXL&&z.n!==NAME(l)){z.n=NAME(l);ch++}
  if(ch){try{DV++}catch(e){}try{save()}catch(e){}setTimeout(auQueue,1500);refresh()}}catch(e){}}
(function wait(n){if(window.booted)setTimeout(migrate,2500);else if(n<120)setTimeout(()=>wait(n+1),500)})(0);
function plAdd(t){try{try{if(typeof window.plHas==='function')window.plHas({id:'-'})}catch(e){}const S=D.playlists=D.playlists||{},p=S[t.l]=S[t.l]||{ids:[],i:0,rep:'all',rate:1,eng:'yt'};if(!Array.isArray(p.ids))p.ids=[];
 if(!Array.isArray(p.lists)||!p.lists.length){p.lists=[{id:'a',n:'Playlistim',ids:p.ids,i:p.i||0}];p.on='a'}let z=p.lists.find(x=>x.id===HXL);if(!z){z={id:HXL,n:NAME(t.l),ids:[],i:0};p.lists.push(z)}
 if(!z.ids.includes(t.id))z.ids.unshift(t.id);if(p.on===HXL&&p.ids!==z.ids&&!p.ids.includes(t.id))p.ids.unshift(t.id)}catch(e){}}
async function pcm(blob,rate){const buf=await blob.arrayBuffer(),C=window.OfflineAudioContext||window.webkitOfflineAudioContext,ctx=new C(1,1,rate),ab=await new Promise((ok,no)=>{const p=ctx.decodeAudioData(buf,ok,no);if(p&&p.then)p.then(ok,no)});
 const ch=ab.numberOfChannels,n=ab.length,out=new Float32Array(n);for(let c=0;c<ch;c++){const d=ab.getChannelData(c);for(let i=0;i<n;i++)out[i]+=d[i]/ch}return out}
function wavOf(parts,rate){let n=0;for(const p of parts)n+=p.length;const pcm16=new Int16Array(n);let o=0;for(const p of parts){for(let i=0;i<p.length;i++){const v=Math.max(-1,Math.min(1,p[i]));pcm16[o++]=v<0?v*32768:v*32767}}
 const h=new DataView(new ArrayBuffer(44)),w=(x,s)=>{for(let i=0;i<s.length;i++)h.setUint8(x+i,s.charCodeAt(i))};w(0,'RIFF');h.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');h.setUint32(16,16,true);h.setUint16(20,1,true);h.setUint16(22,1,true);h.setUint32(24,rate,true);h.setUint32(28,rate*2,true);h.setUint16(32,2,true);h.setUint16(34,16,true);w(36,'data');h.setUint32(40,n*2,true);return new Blob([h,pcm16.buffer],{type:'audio/wav'})}
const gapFor=r=>Math.max(2.5,Math.min(8,1.2+0.5*String(r).split(/\s+/).length));
// v895 (Pilot: "shadowing tarzında hazırla"): tek ses dosyası, yalnız dersin dilinde: [cümle][senin tekrarın için boşluk][cümle yeniden][boşluk]…
// Türkçe seste YOK (altyazı çevirisi olarak durur). Altyazı zamanları parçaların gerçek sürelerinden. Ses Lexora'nın doğal (ElevenLabs) sesiyle üretilir; telefonun kendi sesi KULLANILMAZ.
async function ttsTry(text,l){let er;for(let i=0;i<4;i++){try{return await ttsFetchBlob(text,l)}catch(e){er=e;await new Promise(r=>setTimeout(r,i<1?3000:21000))}}throw er}
async function lessonAudio(t){const h=H(),its=(t.hxIds||[]).map(id=>h.items[id]).filter(Boolean),RATE=24000,parts=[],cues=[];let pos=0;const add=d=>{parts.push(d);pos+=d.length},sil=s=>new Float32Array(Math.round(s*RATE));
 add(sil(.6));for(const it of its){const B=await pcm(await ttsTry(it.r,t.l),RATE),s0=pos,g=gapFor(it.r);add(B);add(sil(g));add(B);cues.push({a:+(s0/RATE).toFixed(2),b:+(pos/RATE).toFixed(2),t:it.r,tr:it.tr});add(sil(g))}
 return{blob:wavOf(parts,RATE),cues,dur:pos/RATE}}
let auBusy=false;
async function auQueue(){if(auBusy||typeof D==='undefined'||!Array.isArray(D.texts)||!navigator.onLine)return;const wait=x=>Math.min(30*60000,90000*2**Math.min(5,x.hxTry||0)),t=D.texts.find(x=>x&&x.src==='hatalar'&&x.hxAll&&x.hxIds&&x.hxIds.length&&!x.au&&!x.hxNoAu&&(!x.hxTry||Date.now()-(x.hxLast||0)>wait(x)));if(!t)return;
 if(!canEL(t.l)||typeof window.lxAuStore!=='function'){/* ElevenLabs olmayan dil: ders yine çalar (Playlist'in kendi okuma motoru) */t.hxNoAu=1;try{save()}catch(e){}return}
 auBusy=true;t.hxTry=(t.hxTry||0)+1;t.hxLast=Date.now();const sig=t.hxSig;try{const r=await lessonAudio(t);if(t.hxSig!==sig||!D.texts.includes(t))return;/* üretilirken liste değişti: yenisi sıraya girer */const url=new URL('__audio/'+t.id+'-'+Date.now()+'.wav',location.href).href;await lxAuStore(url,r.blob);
  t.au=url;t.auLocal=1;t.cues=r.cues;delete t.cueEst;delete t.hxErr;t.hxTry=0;t.dur=Math.round(r.dur);t.mt=Date.now();try{save()}catch(e){}try{toast('🎧 '+t.n+' dinlemeye hazır',5000)}catch(e){}refresh();try{if(typeof tab!=='undefined'&&tab==='lib'&&typeof libView!=='undefined'&&libView==='home'&&!document.querySelector('dialog[open],#sh2'))draw()}catch(e){}}
 catch(e){t.hxErr=String(e&&e.message||e).slice(0,140);try{save()}catch(_){}}finally{auBusy=false;setTimeout(auQueue,4000)}}
setTimeout(auQueue,30000);setInterval(auQueue,5*60000);
function play(l){l=l||(typeof D!=='undefined'&&D.lang)||'en';const t=(D.texts||[]).filter(x=>x&&x.src==='hatalar'&&x.l===l).pop();if(!t){try{toast(NAME(l)+' dersi henüz yok. Düzeltmeler her gece konuşma pratiğinden gelir.',5000)}catch(e){}return}
 if(!t.au&&!t.hxNoAu){try{toast('Dersin sesi hazırlanıyor, birazdan çalar.',4000)}catch(e){}auQueue();return}
 try{if(D.lang!==l){D.lang=l;save()}}catch(e){}try{tab='lib';if(typeof libSet==='function')libSet('playlist');else{libView='playlist';draw()}}catch(e){}try{if(typeof window.plUse==='function')window.plUse(HXL)}catch(e){}
 try{const p=typeof window.plCfg==='function'?window.plCfg():null,i=p?p.ids.indexOf(t.id):-1;if(i>=0&&typeof window.plPlay==='function')window.plPlay(i)}catch(e){}}
function plList(l){return(D.texts||[]).filter(x=>x&&x.src==='hatalar'&&x.l===l).map(x=>x.id)}
// iki cihaz: öğeler kimliğe göre birleşir, daha yeni değişen kazanır; bakılan dosyalar birleşir
function merge(l,r){const L=l&&typeof l==='object'?l:{},R=r&&typeof r==='object'?r:{},it={...(R.items||{})};for(const[k,v]of Object.entries(L.items||{})){const o=it[k];it[k]=!o||(v&&(v.mt||0)>=(o.mt||0))?v:o}
 const day=L.day&&R.day&&L.day.d===R.day.d?{d:L.day.d,...Object.fromEntries(DK.map(f=>[f,Object.fromEntries([...new Set([...Object.keys(L.day[f]||{}),...Object.keys(R.day[f]||{})])].map(k=>[k,Math.max((L.day[f]||{})[k]||0,(R.day[f]||{})[k]||0)]))])),fg:{...(R.day.fg||{}),...(L.day.fg||{})}}:(L.day&&R.day?((L.day.d>R.day.d)?L.day:R.day):(L.day||R.day));
 const out={...R,...L,v:1,items:it,seen:{...(R.seen||{}),...(L.seen||{})},at:Math.max(L.at||0,R.at||0)};if(day)out.day=day;else delete out.day;
 if(L.cfg||R.cfg){out.cfg={...(R.cfg||{})};for(const[k,v]of Object.entries(L.cfg||{})){const o=out.cfg[k];if(!o||(v.mt||0)>=(o.mt||0))out.cfg[k]=v}}return out}
window.lxHataMerge=merge;
// stil: tema değişkenleriyle (açık/koyu bütün temalarda)
(function css(){if(document.getElementById('hxcss'))return;const st=document.createElement('style');st.id='hxcss';st.textContent=`
.hx-rev .hx-card{flex:1;min-height:0;overflow:auto;margin:6px 12px 0;padding:22px 18px;border-radius:16px;background:var(--card,#fff);color:var(--fg,#1f2a44);border:1px solid var(--line,#e3e6ee);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;box-sizing:border-box}
.hx-rev .hx-tag{font-size:13px;font-weight:700;letter-spacing:.02em;color:var(--ac,#0f8a6b);text-transform:none}
.hx-rev .hx-tag b{color:#e65100}
.hx-rev .hx-q{font-size:clamp(20px,5.6vw,28px);line-height:1.35;font-weight:600;overflow-wrap:anywhere;max-width:100%}
.hx-rev .hx-sep{width:60%;height:1px;background:var(--line,#e3e6ee)}
.hx-rev .hx-a{font-size:clamp(21px,6vw,30px);line-height:1.35;font-weight:700;overflow-wrap:anywhere;max-width:100%}
.hx-rev .hx-say{width:52px;height:52px;border-radius:50%;border:0;background:color-mix(in srgb,var(--ac,#0f8a6b) 14%,transparent);color:var(--ac,#0f8a6b);display:inline-flex;align-items:center;justify-content:center;padding:0}
.hx-rev .hx-w{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:16px;color:var(--muted,#667);overflow-wrap:anywhere;max-width:100%}
.hx-rev .hx-w s{text-decoration-color:#e53935}
.hx-rev .hx-w small{font-size:12px}
.hx-rev .hx-note{font-size:14.5px;line-height:1.45;color:var(--muted,#667);max-width:100%;overflow-wrap:anywhere}
.hx-ed textarea{width:100%;box-sizing:border-box;min-height:72px;font:inherit;font-size:17px;padding:10px 12px;border-radius:12px;border:1px solid var(--line,#0002);background:var(--card,#fff);color:var(--fg,#1f2a44)}
.hx-row .ad-name{color:var(--ad-name-c,inherit)}
`;document.head.appendChild(st)})();
window.lxHata={undo,redo,more,gear,mark,bury,susp,del,delDo,forget,forgetDo,due,dueDo,info,edit,editDo,lvPick,set,setDone,cfgSet,cfg,leave,custom,customDo,unsusp,modes,sync,ingest,rows,menu,start,back,reveal,answer,say,play,counts,list:plList,langs,name:NAME,merge,rebuild,migrate,openIds,auQueue,lessonAudio,_S:()=>S};
})();
