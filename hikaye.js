// v1186 (planın 5. adımı, Pilot 29.12 "Başla"): KELİMELERİNDEN SESLİ HİKÂYE. Her gece, o dilin zayıf kelimeleri ve açık My Mistakes cümleleriyle
// seviyene uygun 150–250 kelimelik kısa bir hikâye gelir; ders olur, Lexora'nın ElevenLabs sesiyle telefonda seslendirilir, Kütüphane › Eklediklerim'de ve Playlist'te durur.
// Akış (L47):
//  1) Telefon günde bir kez, dil başına, "Lexora Otomasyon" > "Metni Düzeltilecek" klasöründeki TEK dosyayı günceller: hikaye-is-<dil>.json
//     {format:'lexora-hikaye-is-v1', l, at, lv:'B2', words:[{w,tr}], mm:['doğru cümle', …]}  (zayıf kelime = unuttuğun ya da yanlış yaptığın; az ise son eklenenler)
//  2) Gece görevi ("My Mistakes gece dosyası Lexora") bu dosyayı okuyup "Hatalarım" klasörüne lexora-hikaye-<dil>-<YYYYAAGG>.json yazar:
//     {format:'lexora-hikaye-v1', l, at, title?, s:[{t:'cümle', tr:'Türkçesi', p?:1 (yeni paragraf)}], words?:['…']}
//  3) Telefon dosyayı okur (salt okuma), "My Words · 30 Dec" / "Meine Wörter · 30. Dez." adlı ders kurar (ders metni yalnız hedef dil; Türkçe cümle çevirisi olarak durur),
//     sesi cümle cümle üretir (zamanlar gerçek sürelerden), dersi "My Words" kursuna (★ özel, depoya gitmez) ve Playlist'in "My Words" listesine koyar.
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
 try{const t=await lxDrv.ftok(!!inter),dir=await lxDrvTx.dirs(t);for(const l of L){const j=pack(l);if(j.words.length+j.mm.length<5){o[l]=d;continue}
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
   st.at=Date.now()}catch(e){err=e.message==='GIRIS'?'Google izni gerekli.':e.message==='NET'?'İnternet yok.':e.message}finally{busy=null}
  S().err=err;sv();if(n){try{toast('📖 '+(n>1?n+' yeni hikâye':'Yeni hikâye')+' geldi, sesi hazırlanıyor',5000)}catch(e){}setTimeout(auQueue,1500);try{if(typeof tab!=='undefined'&&tab==='lib'&&!document.querySelector('dialog[open],#sh2'))draw()}catch(e){}}
  else if(inter)try{toast(err?'Hikâye alınamadı: '+err:'Yeni hikâye yok.',4000)}catch(e){}return n})()}

// ---------- 3) ses: cümle cümle, Lexora'nın ElevenLabs sesi (My Mistakes ile aynı yol)
const EL=typeof LX_LANG_ALL!=='undefined'?LX_LANG_ALL:['en','de'];
const canEL=l=>EL.includes(l)&&typeof ttsFetchBlob==='function'&&typeof ttsConfigured==='function'&&ttsConfigured();
async function pcm(blob,rate){const buf=await blob.arrayBuffer(),C=window.OfflineAudioContext||window.webkitOfflineAudioContext,ctx=new C(1,1,rate),ab=await new Promise((ok,no)=>{const p=ctx.decodeAudioData(buf,ok,no);if(p&&p.then)p.then(ok,no)});
 const ch=ab.numberOfChannels,n=ab.length,o=new Float32Array(n);for(let c=0;c<ch;c++){const d=ab.getChannelData(c);for(let i=0;i<n;i++)o[i]+=d[i]/ch}return o}
function wavOf(parts,rate){let n=0;for(const p of parts)n+=p.length;const a=new Int16Array(n);let o=0;for(const p of parts)for(let i=0;i<p.length;i++){const v=Math.max(-1,Math.min(1,p[i]));a[o++]=v<0?v*32768:v*32767}
 const h=new DataView(new ArrayBuffer(44)),w=(x,s)=>{for(let i=0;i<s.length;i++)h.setUint8(x+i,s.charCodeAt(i))};w(0,'RIFF');h.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');h.setUint32(16,16,true);h.setUint16(20,1,true);h.setUint16(22,1,true);h.setUint32(24,rate,true);h.setUint32(28,rate*2,true);h.setUint16(32,2,true);h.setUint16(34,16,true);w(36,'data');h.setUint32(40,n*2,true);return new Blob([h,a.buffer],{type:'audio/wav'})}
async function ttsTry(text,l){let er;for(let i=0;i<4;i++){try{return await ttsFetchBlob(text,l)}catch(e){er=e;await new Promise(r=>setTimeout(r,i<1?3000:21000))}}throw er}
async function lessonAudio(t){const s=t.hkS||[],R=24000,parts=[],cues=[];let pos=0;const add=d=>{parts.push(d);pos+=d.length},sil=x=>new Float32Array(Math.round(x*R));
 add(sil(.5));for(let i=0;i<s.length;i++){if(i&&s[i].p)add(sil(.6));const B=await pcm(await ttsTry(s[i].t,t.l),R),a=pos;add(B);cues.push({a:+(a/R).toFixed(2),b:+(pos/R).toFixed(2),t:s[i].t,tr:s[i].tr});add(sil(.45))}
 return{blob:wavOf(parts,R),cues,dur:pos/R}}
let auBusy=false;
async function auQueue(){if(auBusy||typeof D==='undefined'||!Array.isArray(D.texts)||!navigator.onLine)return;const wait=x=>Math.min(30*60000,90000*2**Math.min(5,x.hkTry||0)),t=D.texts.find(x=>x&&x.src==='hikaye'&&x.hkS&&!x.au&&!x.hkNoAu&&(!x.hkTry||Date.now()-(x.hkLast||0)>wait(x)));if(!t)return;
 if(!canEL(t.l)||typeof window.lxAuStore!=='function'){t.hkNoAu=1;sv();return}
 auBusy=true;t.hkTry=(t.hkTry||0)+1;t.hkLast=Date.now();try{const r=await lessonAudio(t);if(!D.texts.includes(t))return;const url=new URL('__audio/'+t.id+'-'+Date.now()+'.wav',location.href).href;await lxAuStore(url,r.blob);
  t.au=url;t.auLocal=1;t.cues=r.cues;delete t.cueEst;delete t.hkErr;t.hkTry=0;t.dur=Math.round(r.dur);t.mt=Date.now();sv();try{toast('🎧 '+t.n+' dinlemeye hazır',5000)}catch(e){}}
 catch(e){t.hkErr=String(e&&e.message||e).slice(0,140);sv()}finally{auBusy=false;setTimeout(auQueue,4000)}}

function auto(){try{if(typeof D==='undefined'||!window.booted||document.visibilityState!=='visible')return;const st=S();if(Date.now()-(st.at||0)>EVERY&&Date.now()-lastTry>15*60000)sync(false);out(false)}catch(e){}}
setTimeout(auto,32000);setInterval(auto,10*60000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(auto,8000)});
setTimeout(auQueue,35000);setInterval(auQueue,5*60000);
window.lxHikaye={sync,out,pack,make,check,auQueue,lessonAudio,name:NAME,_S:S};
})();
