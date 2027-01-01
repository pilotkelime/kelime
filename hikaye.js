// v1186 (planın 5. adımı, Pilot 29.12 "Başla"): KELİMELERİNDEN SESLİ HİKÂYE. Her gece, o dilin zayıf kelimeleri ve açık My Mistakes cümleleriyle
// seviyene uygun 150–250 kelimelik kısa bir hikâye gelir; ders olur, telefonun kendi sesiyle okunur (v1187: ElevenLabs YOK, Pilot 29.12 12:51 "API kredim yok"),
// Kütüphane › Eklediklerim'de ve Playlist'te durur. İstersen NotebookLM sesli özeti (Pilot 12:52 "Telefon + NotebookLM Chrome'la") ayrı bir dinleme dersi olur.
// Akış (L47):
//  1) Telefon günde bir kez, dil başına, "Lexora Otomasyon" > "Metni Düzeltilecek" klasöründeki TEK dosyayı günceller: hikaye-is-<dil>.json
//     {format:'lexora-hikaye-is-v1', l, at, lv:'B2', words:[{w,tr}], mm:['doğru cümle', …]}  (zayıf kelime = unuttuğun ya da yanlış yaptığın; az ise son eklenenler)
//  2) Gece görevi ("My Mistakes gece dosyası Lexora") bu dosyayı okuyup "Hatalarım" klasörüne lexora-hikaye-<dil>-<YYYYAAGG>.json yazar:
//     {format:'lexora-hikaye-v1', l, at, title?, s:[{t:'cümle', tr:'Türkçesi', p?:1 (yeni paragraf)}], words?:['…']}
//  3) Telefon dosyayı okur (salt okuma), "My Words · 30 Dec" / "Meine Wörter · 30. Dez." adlı ders kurar (ders metni yalnız hedef dil; Türkçe cümle çevirisi olarak durur),
//     metin dersi olarak telefonun sesiyle cümle cümle okunur, dersi "My Words" kursuna (★ özel, depoya gitmez) ve Playlist'in "My Words" listesine koyar.
//  4) NotebookLM: Pilot istediğinde onun Chrome'unda hikâyeden İngilizce sesli özet yapılır; ses dosyası Drive'da "Metni Tamamlananlar" klasörüne
//     (ya da adı lexora-hikaye-<dil>-<tarih> ile başlayan her yere) konur. Telefon onu indirir, "My Words · 30 Dec · NotebookLM" adlı ayrı bir dinleme dersi yapar,
//     Playlist'in "My Words" listesine koyar. Ses cihazda saklanır; öbür cihaz kendi kopyasını Drive'dan indirir. Gece görevi NotebookLM'e dokunmaz (API'si yok).
// Aynı dosya iki kez ders olmaz (kimlik dosya adından; silinen ders geri gelmez). Ders yapay zekâ menüsünde düğme yoktur (M10): iş gece yapılır.
(function(){
const API='https://www.googleapis.com/drive/v3/',RX=/^lexora-hikaye-([a-z]{2})-(\d{8})(?:-\d+)?\.json$/,FMT='lexora-hikaye-v1',IFMT='lexora-hikaye-is-v1',q=encodeURIComponent,EVERY=2*3600e3,HKL='hk';
const TTL={en:'My Words',de:'Meine Wörter',ru:'Мои слова',fr:'Mes mots',es:'Mis palabras',it:'Le mie parole',el:'Οι λέξεις μου',pt:'Minhas palavras',nl:'Mijn woorden'};
const NAME=l=>TTL[l]||TTL.en,LOC={en:'en-GB'};
const T=(v,n)=>typeof v==='string'&&v.trim()?v.replace(/\s+/g,' ').trim().slice(0,n||600):'';
const S=()=>{if(typeof D==='undefined')return{seen:{},made:{},out:{}};let s=D.hikaye;if(!s||typeof s!=='object'||Array.isArray(s))s=D.hikaye={seen:{},made:{},out:{}};for(const k of['seen','made','out'])if(!s[k]||typeof s[k]!=='object')s[k]={};return s};
const sv=()=>{try{save()}catch(e){}};
const ymd=()=>{const d=new Date();return d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')};
const words=s=>(String(s).match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)||[]).length;
let busy=null,lastTry=0,outBusy=false;

// ---------- 1) zayıf kelimeler Drive'a (gece görevinin girdisi)
function sense(tr){const s=String(tr||'').replace(/<[^>]*>/g,'');let a=(typeof senseList==='function'?(senseList(s)[0]||''):s.split(/\s+\/\s+|\n/)[0]).split(/[;,]/)[0];if(typeof cleanM==='function')try{a=cleanM(a)}catch(e){}return T(a,40)}
function pack(l){const ws=Object.values(D.words||{}).filter(w=>w&&w.l===l&&w.s===1&&w.w&&!w.of&&!w.sn&&w.src!=='hatalar'&&String(w.w).length<=40),sc=w=>{const s=w.sc||{};return(s.lapses||0)*2+(s.t===3?3:0)};
 const weak=ws.filter(w=>sc(w)>0).sort((a,b)=>sc(b)-sc(a)||(b.addAt||0)-(a.addAt||0)),seen=new Set(weak.map(w=>w.w)),fresh=ws.filter(w=>!seen.has(w.w)).sort((a,b)=>(b.addAt||0)-(a.addAt||0));
 const pick=weak.slice(0,25);for(const w of fresh){if(pick.length>=12)break;pick.push(w)}
 let mm=[];try{const h=D.hatalar||{},ids=window.lxHata&&lxHata.openIds?lxHata.openIds(l):[];mm=ids.map(id=>h.items&&h.items[id]&&T(h.items[id].r,200)).filter(Boolean).slice(0,10)}catch(e){}
 let lv='';try{if(typeof grUL==='function'&&typeof GR_CEFR!=='undefined'&&GR&&GR[l])lv=GR_CEFR[grUL(l)]||''}catch(e){}
 return{format:IFMT,l,at:new Date().toISOString(),lv,words:pick.map(w=>({w:T(w.w,40),tr:sense(w.tr)})).filter(x=>x.w),mm}}
function outLangs(){const s=new Set();for(const w of Object.values(D.words||{}))if(w&&w.l&&w.s===1&&w.src!=='hatalar')s.add(w.l);try{for(const it of Object.values((D.hatalar||{}).items||{}))if(it&&it.l&&!it.del&&!it.done)s.add(it.l)}catch(e){}return[...s].filter(l=>/^[a-z]{2}$/.test(l)&&l!=='tr')}
async function out(inter){if(outBusy||typeof D==='undefined'||!window.booted||!navigator.onLine||!window.lxDrv||!window.lxDrvTx)return 0;if(typeof lxGuest==='function'&&lxGuest())return 0;
 const o=S().out,d=ymd(),L=outLangs().filter(l=>inter||o[l]!==d);if(!L.length)return 0;outBusy=true;let n=0;
 try{const t=await lxDrv.ftok(!!inter),dir=await lxDrvTx.dirs(t);if(dir&&dir.inn)S().inn=dir.inn;for(const l of L){const j=pack(l);if(j.words.length+j.mm.length<5){o[l]=d;continue}
   await lxDrvTx.outPut(t,dir.out,'hk'+l,'hikaye-is-'+l+'.json',new Blob([JSON.stringify(j)],{type:'application/json'}),'application/json');o[l]=d;n++}}
 catch(e){S().oerr=String(e&&e.message||e).slice(0,120)}finally{outBusy=false;sv()}return n}

// ---------- 2) gece görevinin hikâyesi ders olur
function course(l){D.courses=D.courses||[];let c=D.courses.find(c=>c&&c.l===l&&c.hk);if(!c){c={id:'c-hk-'+l,l,n:NAME(l),at:Date.now(),hk:1,priv:1};D.courses.push(c)}else{if(c.n!==NAME(l))c.n=NAME(l);c.priv=1}return c.id}
function dlab(l,base){const m=/-(\d{4})(\d{2})(\d{2})(?:-(\d+))?$/.exec(base),d=m?new Date(+m[1],+m[2]-1,+m[3]):new Date();let s;try{s=d.toLocaleDateString(LOC[l]||l,{day:'numeric',month:'short'})}catch(e){s=d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})}return s+(m&&m[4]?' ('+(+m[4])+')':'')}
function check(j,l){if(!j||j.format!==FMT||!Array.isArray(j.s))return null;if(j.l&&String(j.l).toLowerCase()!==l)return null;const s=j.s.map(x=>({t:T(x&&x.t,400),tr:T(x&&x.tr,500),p:x&&x.p?1:0})).filter(x=>x.t);
 if(s.length<3||s.length>60)return null;const n=s.reduce((a,x)=>a+words(x.t),0);if(n<60||n>450)return null;if(s.some(x=>/<|>|https?:\/\//i.test(x.t+x.tr)))return null;return s}
function trsOf(t,s){const o={};if(typeof sentsOf!=='function')return o;let e=0,k=0;const ends=[];let pos=0;for(let i=0;i<s.length;i++){pos+=(i?1:0)+s[i].t.length;ends.push(pos)}
 sentsOf(t).forEach(([a],i)=>{while(k<ends.length-1&&a>=ends[k])k++;if(s[k]&&s[k].tr)o[i]=s[k].tr});return o}
function plAdd(t){try{try{if(typeof window.plHas==='function')window.plHas({id:'-'})}catch(e){}const P=D.playlists=D.playlists||{},p=P[t.l]=P[t.l]||{ids:[],i:0,rep:'all',rate:1,eng:'yt'};if(!Array.isArray(p.ids))p.ids=[];
 if(!Array.isArray(p.lists)||!p.lists.length){p.lists=[{id:'a',n:'Playlistim',ids:p.ids,i:p.i||0}];p.on='a'}let z=p.lists.find(x=>x.id===HKL);if(!z){z={id:HKL,n:NAME(t.l),ids:[],i:0};p.lists.push(z)}else if(z.n!==NAME(t.l))z.n=NAME(t.l);
 if(!z.ids.includes(t.id))z.ids.unshift(t.id);if(p.on===HKL&&p.ids!==z.ids&&!p.ids.includes(t.id))p.ids.unshift(t.id)}catch(e){}}
function make(j,l,base){const st=S();if(st.made[base])return null;const id='hk-'+base.replace(/^lexora-hikaye-/,'');if((D.texts||[]).some(x=>x&&x.id===id)){st.made[base]=1;return null}
 const s=check(j,l);if(!s)return null;let txt='';s.forEach((x,i)=>{txt+=(i?(x.p?'\n\n':' '):'')+x.t});
 const t={id,l,c:course(l),n:NAME(l)+' · '+dlab(l,base),t:txt,src:'hikaye',hk:base,at:Date.now(),mt:Date.now(),cues:s.map(x=>({a:0,b:0,t:x.t,tr:x.tr})),cueEst:1,hkS:s,tags:'Hikâye'};
 const ti=T(j.title,80);if(ti)t.hkT=ti;D.texts=D.texts||[];D.texts.push(t);try{t.trs=trsOf(t,s)}catch(e){}st.made[base]=1;plAdd(t);return t}
async function call(url,tk){let r;for(let i=0;;i++){try{r=await fetch(url,{headers:{Authorization:'Bearer '+tk}});break}catch(e){if(i>=2)throw new Error('NET');await new Promise(z=>setTimeout(z,700*2**i))}}if(r.status===401||r.status===403)throw new Error('GIRIS');if(!r.ok)throw new Error('HTTP '+r.status);return r}
async function sync(inter){if(busy)return busy;if(typeof lxGuest==='function'&&lxGuest())return 0;if(typeof D==='undefined'||!navigator.onLine||typeof lxDriveRoTok!=='function')return 0;lastTry=Date.now();
 return busy=(async()=>{let n=0,err='';try{const st=S(),tk=await lxDriveRoTok(!!inter);let L=[],pt='';
   do{const j=await(await call(API+'files?q='+q("name contains 'lexora-hikaye-' and trashed=false")+'&fields=nextPageToken,files(id,name,modifiedTime)&pageSize=1000'+(pt?'&pageToken='+q(pt):''),tk)).json();L=L.concat(j.files||[]);pt=j.nextPageToken||''}while(pt);
   L=L.filter(f=>RX.test(f.name)).sort((a,b)=>a.name<b.name?-1:a.name>b.name?1:0);
   for(const f of L){const base=f.name.replace(/\.json$/,'');if(st.seen[f.id]||st.made[base]){st.seen[f.id]=1;continue}let j=null;try{j=await(await call(API+'files/'+f.id+'?alt=media',tk)).json()}catch(e){if(/GIRIS|NET/.test(e.message))throw e}
    if(make(j,RX.exec(f.name)[1],base))n++;st.seen[f.id]=1}
   try{n+=await pods(tk)}catch(e){if(/GIRIS|NET/.test(e.message))throw e}
   st.at=Date.now()}catch(e){err=e.message==='GIRIS'?'Google izni gerekli.':e.message==='NET'?'İnternet yok.':e.message}finally{busy=null}
  S().err=err;sv();if(n){try{toast('📖 '+(n>1?n+' yeni hikâye':'Yeni hikâye')+' geldi',5000)}catch(e){};try{if(typeof tab!=='undefined'&&tab==='lib'&&!document.querySelector('dialog[open],#sh2'))draw()}catch(e){}}
  else if(inter)try{toast(err?'Hikâye alınamadı: '+err:'Yeni hikâye yok.',4000)}catch(e){}return n})()}

// ---------- 3) NotebookLM sesli özeti (v1187): ElevenLabs yok; hikâye dersi telefonun sesiyle okunur
const AURX=/\.(m4a|mp3|wav|ogg|aac|webm|mp4)$/i,PRX=/lexora-hikaye-([a-z]{2})-(\d{8})/i;
function podTarget(f){const m=PRX.exec(f.name||''),hs=(D.texts||[]).filter(x=>x&&x.src==='hikaye'&&!x.hkPod&&x.hkS);if(m){const id='hk-'+m[1].toLowerCase()+'-'+m[2];return hs.find(x=>x.id===id)||null}
 const ct=Date.parse(f.createdTime||'')||Date.now(),has=new Set(hs.filter(x=>x.hkPodOf).map(x=>x.hkPodOf));for(const x of D.texts)if(x&&x.hkPod&&x.hkPodOf)has.add(x.hkPodOf);
 return hs.filter(x=>!has.has(x.id)&&(x.at||0)<=ct).sort((a,b)=>(b.at||0)-(a.at||0))[0]||null}
function durOf(blob){return new Promise(r=>{try{const a=new Audio(),u=URL.createObjectURL(blob);a.preload='metadata';a.onloadedmetadata=()=>{r(isFinite(a.duration)?a.duration:0);URL.revokeObjectURL(u)};a.onerror=()=>r(0);a.src=u;setTimeout(()=>r(0),8000)}catch(e){r(0)}})}
async function podGet(fid,tk,url){const b=await(await call(API+'files/'+fid+'?alt=media',tk)).blob();if(typeof window.lxAuStore!=='function')throw new Error('Ses deposu yok');await lxAuStore(url,b);return b}
async function pods(tk){const st=S();st.pod=st.pod||{};const inn=st.inn||(D.txtOut||{}).inn,qs=["name contains 'lexora-hikaye-' and mimeType contains 'audio/' and trashed=false"];if(inn&&/^[\w-]+$/.test(inn))qs.push("'"+inn+"' in parents and (mimeType contains 'audio/' or mimeType contains 'video/') and trashed=false");
 let L=[];for(const qq of qs){try{const j=await(await call(API+'files?q='+q(qq)+'&fields=files(id,name,mimeType,createdTime,size)&pageSize=200',tk)).json();L=L.concat(j.files||[])}catch(e){if(/GIRIS|NET/.test(e.message))throw e}}
 const seen=new Set(),F=L.filter(f=>f&&f.id&&!seen.has(f.id)&&seen.add(f.id)&&(AURX.test(f.name||'')||/^audio\//.test(f.mimeType||''))&&!(+f.size>60e6)).sort((a,b)=>(a.createdTime||'')<(b.createdTime||'')?-1:1);let n=0;
 for(const f of F){if(st.pod[f.id])continue;const h=podTarget(f);if(!h)continue;const id=h.id+'-nlm';if((D.texts||[]).some(x=>x&&x.id===id)){st.pod[f.id]=1;continue}
  const ext=((/\.([a-z0-9]{2,5})$/i.exec(f.name||'')||[])[1]||'m4a').toLowerCase(),url=new URL('__audio/'+id+'.'+ext,location.href).href,b=await podGet(f.id,tk,url),d=await durOf(b);
  const t={id,l:h.l,c:h.c,n:h.n+' · NotebookLM',t:h.hkT||NAME(h.l),src:'hikaye',hkPod:1,hkPodOf:h.id,hkPodF:f.id,au:url,auLocal:1,at:Date.now(),mt:Date.now(),tags:'Hikâye'};if(d>0)t.dur=Math.round(d);
  D.texts.push(t);plAdd(t);st.pod[f.id]=1;n++;try{toast('🎧 NotebookLM sesi geldi: '+t.n,5000)}catch(e){}}
 return n}
// öbür cihaz: ders eşitlenip geldi ama ses bu cihazda yoksa Drive'dan kendi kopyasını indirir
let auBusy=false;
async function auQueue(){if(auBusy||typeof D==='undefined'||!Array.isArray(D.texts)||!navigator.onLine||typeof lxAuHas!=='function'||typeof lxDriveRoTok!=='function')return;auBusy=true;
 try{for(const t of D.texts.filter(x=>x&&x.hkPod&&x.hkPodF&&x.au)){if(await lxAuHas(t.au))continue;if(Date.now()-(t.hkLast||0)<15*60000)continue;t.hkLast=Date.now();
   try{const tk=await lxDriveRoTok(false);await podGet(t.hkPodF,tk,t.au);delete t.hkErr}catch(e){t.hkErr=String(e&&e.message||e).slice(0,140)}sv();break}}
 finally{auBusy=false}}

function auto(){try{if(typeof D==='undefined'||!window.booted||document.visibilityState!=='visible')return;const st=S();if(Date.now()-(st.at||0)>EVERY&&Date.now()-lastTry>15*60000)sync(false);out(false)}catch(e){}}
setTimeout(auto,32000);setInterval(auto,10*60000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(auto,8000)});
setTimeout(auQueue,35000);setInterval(auQueue,10*60000);
// ---------- v1253 (L59, Pilot 01.01.2027: "5-6 derste bir pekiştirme dersini işleme koyabilirsin"; "çalıştıklarını pekiştirecek… sürekli hata yaptığı kelimeleri"): PEKİŞTİRME DERSİ.
// Her 5 biten dersten sonra telefon, o derslerin GERÇEK cümlelerinden (okuduğun, çevirisi hazır) zayıf kelimelerini taşıyanları seçip kısa bir ders kurar. Yapay zekâ ve Drive gerekmez: konukta da çalışır, ücret çıkmaz (O73).
// Ders "My Words" kursuna girer (★ özel, depoya gitmez). Gece gelen yapay zekâ hikâyesi (L47) ayrıdır ve aynen sürer.
const PKN=5,PKT={en:'Review',de:'Wiederholung',ru:'Повторение',fr:'Révision',es:'Repaso',it:'Ripasso',el:'Επανάληψη',pt:'Revisão',nl:'Herhaling'},PKSRC=new Set(['hikaye','pekis','hatalar']);
const PK=l=>{const o=D.pekis&&typeof D.pekis==='object'&&!Array.isArray(D.pekis)?D.pekis:(D.pekis={});return o[l]||(o[l]={at:Date.now(),n:0})};
function pkDone(l){const P=PK(l),now=Date.now();let ch=0;const a=[];for(const t of D.texts||[]){if(!t||t.l!==l||!t.done||PKSRC.has(t.src)||t.hkPod||!t.t)continue;if(!t.dAt){t.dAt=P.fresh?now:Math.min(now-1,P.at-1);ch=1}if(t.dAt>P.at)a.push(t)}if(!P.fresh){P.fresh=1;ch=1}if(ch)sv();return a.sort((x,y)=>x.dAt-y.dAt)}
function pkScore(l,tok){const k=l+':'+tok;let w=D.words[k];if(!w||w.s!==1){let lk=null;try{lk=typeof findLemma==='function'?findLemma(l,tok):null}catch(e){}w=lk&&D.words[lk]}if(!w||w.s!==1||w.susp)return null;const sc=w.sc||{};return{k:w.w||tok,v:Math.max(1,5-(w.lv||1))+(sc.lapses||0)*2+(sc.t===3?3:0)}}
function pkPick(l,L){const C=[];for(const t of L){let S=[];try{S=sentsOf(t)}catch(e){}S.forEach((e,i)=>{const tx=t.t.slice(e[0],e[1]).replace(/\s+/g,' ').trim(),n=words(tx);if(n<5||n>28||/<|>|https?:\/\//i.test(tx))return;const T0=new Map();for(const m of tx.toLowerCase().match(/[\p{L}]+(?:['’-][\p{L}]+)*/gu)||[]){const r=pkScore(l,m);if(r&&!T0.has(r.k))T0.set(r.k,r.v)}if(!T0.size)return;let tr='';try{tr=lessonTranslation(t,e[2]!=null?e[2]:i,'sentences','tr')||''}catch(_){}C.push({t:tx,tr:T(tr,500),w:T0,v:[...T0.values()].reduce((a,b)=>a+b,0)+(tr?1:0),les:t,i})})}
 C.sort((a,b)=>b.v-a.v);const used=new Map(),out=[];for(const c of C){if(out.length>=16)break;if(![...c.w.keys()].some(k=>(used.get(k)||0)<1))continue;out.push(c);for(const k of c.w.keys())used.set(k,(used.get(k)||0)+1)}
 out.sort((a,b)=>L.indexOf(a.les)-L.indexOf(b.les)||a.i-b.i);return{s:out,w:[...used.keys()]}}
function pkMake(l){if(typeof D==='undefined'||!window.booted)return null;const L=pkDone(l);if(L.length<PKN)return null;const P=PK(l),src=L.slice(-6),r=pkPick(l,src);
 if(r.s.length<6){/* zayıf kelime taşıyan cümle az: bu derslerle kurulmaz, bir sonraki biten derste yeniden bakılır */if(P.try===L.length)return null;P.try=L.length;sv();return null}
 const base=ymd()+(P.n?'-'+(P.n+1):''),id='pk-'+l+'-'+base;if((D.texts||[]).some(x=>x&&x.id===id))return null;let txt='',prev=null;const s=r.s.map(c=>{const p=prev&&prev!==c.les?1:0;prev=c.les;return{t:c.t,tr:c.tr,p}});s.forEach((x,i)=>{txt+=(i?(x.p?'\n\n':' '):'')+x.t});
 const t={id,l,c:course(l),n:(PKT[l]||PKT.en)+' · '+dlab(l,'x-'+ymd()),t:txt,src:'pekis',at:Date.now(),mt:Date.now(),cues:s.map(x=>({a:0,b:0,t:x.t,tr:x.tr})),cueEst:1,hkS:s,tags:'Pekiştirme',pkOf:src.map(x=>x.id),pkW:r.w.slice(0,60)};
 D.texts.push(t);try{t.trs=trsOf(t,s)}catch(e){}plAdd(t);P.at=Date.now();P.n=(P.n||0)+1;delete P.try;sv();try{toast('📚 Pekiştirme dersin hazır: son '+src.length+' dersinden '+s.length+' cümle')}catch(e){}return t}
window.lxPekis={every:PKN,make:pkMake,left:l=>{try{return Math.max(0,PKN-pkDone(l).length)}catch(e){return PKN}},count:l=>{try{return Math.min(PKN,pkDone(l).length)}catch(e){return 0}},_pick:pkPick};
window.lxHikaye={sync,out,pack,make,check,auQueue,pods,name:NAME,_S:S};
})();
