// v1216 (Pilot 30.12: "resimler onun tabletine gitmiyor", kılavuz R41): KONUĞUN KART RESİMLERİ sahibin sözlüğünden gelir.
// 1) Konuk, resmi olmayan kartlarını kendi Drive'ındaki "Lexora Ders İstekleri" klasörüne tek dosyada yazar (lexora-resim-istek.json); sahip onu yalnız okur (konukders.js ile aynı klasör).
// 2) Sahibin telefonu uygulama açıkken isteğe bakar: kelime VE cümle birebir aynıysa (parmak izi, R2/R36) resmi paylaşılan "Depo Ekleri" klasörüne koyar. Kırmızı bayraklı ya da cümlesi değişmiş (gizli) resim gitmez.
// 3) Konuk klasördeki resmi indirir, kendi kartına yerleştirir; resim artık onun hesabındadır ve eşitlemeyle öbür cihazına da gider. Sahip resmi yenilerse konuğunki de yenilenir.
// Kişisel veri gitmez: istekte yalnız kelime ve cümle izi, klasörde yalnız resim vardır. Bütün diller aynıdır.
(function(){
const IST='lexora-resim-istek.json',FMT='lexora-resim-istek-v1',SK='lexora-kresim',GK='lexora-kresim-al',RX=/^lexora-resim-([a-z]{2})-([0-9a-z]{6})\./,A='https://www.googleapis.com/drive/v3/files',BL='lxslot_bos.png',MAXK=3000,UPN=40,DOWN=60,q=encodeURIComponent;
const gst=()=>typeof lxGuest==='function'&&lxGuest(),rd=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch(e){return{}}},wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const ok=()=>typeof D!=='undefined'&&window.booted&&!noSave&&navigator.onLine&&document.visibilityState==='visible'&&window.lxDrv&&window.lxDrvTx&&typeof lxSlotInfo==='function';
const quiet=()=>!['study','rev'].includes(tab)&&!document.body.classList.contains('reviewing');
const root=(k,w)=>!!w&&!w.of&&!w.sn&&!k.includes('#')&&[1,2].includes(+w.s);
let busy=false,last=0,seenDV=-1,retryUntil=0,queued=false,timer=0;
// Kart metni hazır olunca istekleri birleştir. Devam eden aktarım bitmeden ikinci işlem başlatma.
function wake(){
 if(!gst()||timer)return;
 timer=setTimeout(()=>{timer=0;if(busy){queued=true;return}retryUntil=Date.now()+180000;run(true)},1800)
}
async function all(t,qs,fields){let L=[],pt='';do{const r=await lxDrv.getAgain(A+'?q='+q(qs)+'&fields='+q('nextPageToken,files('+fields+')')+'&pageSize=1000'+(pt?'&pageToken='+q(pt):''),{headers:{Authorization:'Bearer '+t}});if(!r.ok)throw new Error('Drive yanıtı '+r.status);const j=await r.json();L=L.concat(j.files||[]);pt=j.nextPageToken||''}while(pt);return L}
const media=async(t,id)=>{const r=await lxDrv.getAgain(A+'/'+id+'?alt=media',{headers:{Authorization:'Bearer '+t}});if(!r.ok)throw new Error('Drive yanıtı '+r.status);return r};
// ---------- konuk ----------
function want(){const o={};let n=0;for(const k in D.words){const w=D.words[k];if(!root(k,w)||!w.tr)continue;let I;try{I=lxSlotInfo(w)}catch(e){continue}const h=I.map(s=>s.ex&&!s.img?lxSlotHash(k,s.ex):'');if(h.some(Boolean)){o[k]=h;if(++n>=MAXK)break}}return o}
async function take(){const t=await lxDriveRoTok(false),L=await all(t,"'"+lxGuest.dir.ek+"' in parents and name contains 'lexora-resim-' and trashed=false",'id,name,modifiedTime,mimeType');if(!L.length)return 0;
 const by=new Map();for(const f of L){const m=RX.exec(f.name);if(m)by.set(m[1]+m[2],f)}const got=rd(GK),J=[];
 for(const k in D.words){const w=D.words[k];if(!root(k,w))continue;let I;try{I=lxSlotInfo(w)}catch(e){continue}I.forEach((s,j)=>{if(!s.ex)return;const id=k.slice(0,2)+lxSlotHash(k,s.ex),f=by.get(id);if(f&&(!s.img||got[id]&&got[id]!==f.modifiedTime))J.push({k,w:w.w,j,id,f})})}
 let n=0;for(let i=0;i<J.length&&i<DOWN*5;i+=20){if(!ok()||!quiet())break;const part=J.slice(i,i+20),B=new Map();
  await Promise.all(part.map(async x=>{try{const b=await(await media(t,x.f.id)).blob(),ty=/^image\//.test(x.f.mimeType||'')?x.f.mimeType:b.type;if(b.size>200)B.set(x.id,new Blob([b],{type:ty||'image/jpeg'}))}catch(e){if(/GIRIS/.test(e.message))throw e}}));
  const its=part.filter(x=>B.has(x.id)).map(x=>({k:x.k,w:x.w,j:x.j,id:x.id,img:x.id+'.'+((/image\/(\w+)/.exec(B.get(x.id).type)||[])[1]||'jpeg').replace('jpeg','jpg')}));if(!its.length)continue;
  const r=await window.lxRepairGuard(()=>lxSlotCommit(its,async nm=>B.get(nm.split('.')[0])));n+=r.imgs||0;for(const x of its)if(!(r.fail||[]).some(z=>z.startsWith(x.w+':')))got[x.id]=by.get(x.id).modifiedTime;wr(GK,got)}
 if(n&&['dict','home'].includes(tab)&&!document.getElementById('sh')?.innerHTML)try{draw()}catch(e){}return n}
async function ask(){const KD=window.lxKonukDers;if(!KD||!KD.on())return 0;const w=want(),s=JSON.stringify(w),h=s.length+'-'+lxSlotHash('x',s),S=rd(SK);if((S.h===h&&(!Object.keys(w).length||Date.now()-(S.at||0)<3600000))||!Object.keys(w).length&&!S.h)return 0;
 const t=await lxDrv.ftok(false),d=await KD.dirs(t);await lxDrvTx.outPut(t,d.out,'kresim',IST,new Blob([JSON.stringify({format:FMT,w})]),'application/json');S.h=h;S.at=Date.now();wr(SK,S);return Object.keys(w).length}
// ---------- sahip ----------
async function serve(){if(window.lxDrvOk&&!lxDrvOk())return 0;const ek=lxGuest.dir.ek,t=await lxDriveRoTok(false);
 // Arama sonucunda klasör görünmese bile paylaşılmış istek dosyasını bul.
 // Dosyayı okumadan önce sahibini Depo Ekleri erişim listesiyle doğrula.
 const files=await all(t,"name='"+IST+"' and trashed=false",'id,size,owners(emailAddress),modifiedTime');
 // Drive bazen yalnız paylaşılan klasörü listeler. Bu durumda eski yolu koru.
 if(!files.length){
  const dirs=await all(t,"mimeType='application/vnd.google-apps.folder' and name='Lexora Ders İstekleri' and sharedWithMe=true and trashed=false",'id,owners(emailAddress)');
  for(const dir of dirs)if(dir.owners?.[0]?.emailAddress)files.push(...await all(t,"'"+dir.id+"' in parents and name='"+IST+"' and trashed=false",'id,size,owners(emailAddress),modifiedTime'))
 }
 if(!files.length)return 0;
 const r=await lxDrv.getAgain(A+'/'+ek+'?fields=permissions(emailAddress)',{headers:{Authorization:'Bearer '+t}});if(!r.ok)throw Error('Drive '+r.status);
 const P=new Set(((await r.json()).permissions||[]).map(x=>String(x.emailAddress||'').toLowerCase()).filter(Boolean));
 const S=rd(SK),sent=S.s=S.s||{},Q=new Map();
 for(const x of files.sort((a,b)=>String(b.modifiedTime||'').localeCompare(String(a.modifiedTime||'')))){
   if(!P.has(String(x.owners?.[0]?.emailAddress||'').toLowerCase())||+x.size>2e6)continue;
   let j=null;try{j=await(await media(t,x.id)).json()}catch(e){continue}
   if(!j||j.format!==FMT||!j.w||typeof j.w!=='object')continue;for(const[k,H]of Object.entries(j.w).slice(0,MAXK))if(/^[a-z]{2}:/.test(k)&&Array.isArray(H))for(const h of H)if(/^[0-9a-z]{6}$/.test(h||''))Q.set(k.slice(0,2)+h,[k,h])}
 /* R45: konukların istediği kutular; resmi hiçbir yerde olmayanı Gemini listesi çizdirir (deporesim.js) */{const W={};let c=0;for(const[id,[k]]of Q){if(++c>MAXK)break;W[id]=k}const was=JSON.stringify(S.want||{});S.want=W;if(JSON.stringify(W)!==was){wr(SK,S);try{window.lxGemOut&&setTimeout(()=>lxGemOut.send(false,true),4000)}catch(e){}}}
 // Önce yeni istekler, sonra daha önce gönderilmiş resimlerin güncellemeleri.
 for(const id in sent)if(!Q.has(id))Q.set(id,[sent[id][0],id.slice(2)]);
 const J=[];for(const[id,[k,h]]of Q){const w=Object.prototype.hasOwnProperty.call(D.words,k)?D.words[k]:null;if(!root(k,w)||lxFl(w,1))continue;let I;try{I=lxSlotInfo(w)}catch(e){continue}const j=I.findIndex(s=>s.ex&&lxSlotHash(k,s.ex)===h),im=j<0?'':I[j].img;
  if(!im||im===BL||/^https?:/.test(im)||(w.rd||[]).includes(j)||lxSfl(w,1).includes(j)||sent[id]&&sent[id][1]===im)continue;J.push([id,k,h,im])}
 let n=0;S.left=Math.max(0,J.length-UPN);const todo=J.slice(0,UPN);if(!todo.length){wr(SK,S);return 0}const up=await lxDrv.ftok(false);
 await Promise.all([0,1,2].map(async()=>{while(todo.length&&ok()&&quiet()){const[id,k,h,im]=todo.shift();try{const b=await getImg(im);if(!b){S.left++;continue}if(!/^image\//.test(b.type||'image/jpeg'))continue;const ty=b.type||'image/jpeg';await lxDrvTx.outPut(up,ek,'kr_'+id,'lexora-resim-'+id.slice(0,2)+'-'+h+'.'+(ty.split('/')[1]||'jpg').replace('jpeg','jpg'),b,ty);sent[id]=[k,im];n++}catch(e){S.left++;if(/GIRIS/.test(e.message))return}}}));
 wr(SK,S);return n}
async function run(force){if(busy||!ok()||!quiet())return null;const g=gst(),now=Date.now();if(!g&&!localStorage.getItem('lexora-gclient'))return null;const S=rd(SK),gap=g?(now<retryUntil?30000:DV!==seenDV?60000:10*60000):(S.left?30000:60000);if(!force&&now-last<gap)return null;busy=true;last=now;seenDV=DV;
 try{if(!g)return await serve();if(!lxG.has(lxG.SCOPES[2]))return null;// Bir okuma hatası istek gönderimini engellemesin.
 let n=0;try{n=await take()}finally{if(await ask())retryUntil=Date.now()+180000}
 return n}catch(e){if(g)retryUntil=Date.now()+90000;return null}finally{busy=false;if(queued){queued=false;wake()}}}
setTimeout(()=>run(),8000);setInterval(()=>run(),30000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(()=>run(),6000)});
window.lxKonukResim={run:()=>run(true),wake,want,RX,wanted:()=>gst()?{}:rd(SK).want||{}};
})();
