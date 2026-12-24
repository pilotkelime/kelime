// v925: ESKİ CÜMLEDEN KALAN RESİMLER (Pilot 24.12: 'construction' cümlesi köprü, resim sahilde bina; 'effect' cümlesi ilaç, resim ofis).
// Neden: resim çizildikten sonra cümle değişmiş; w.gsh kaydı o sırada olmadığı için lxSlotWatch kartı BUGÜNKÜ cümleyle başlatmış ve uyuşmazlık hiç görünmemişti.
// Çözüm: Drive'daki bütün Gemini paketlerinin (Yüklenecek… ve Anki … klasörleri) yalnız not tablosu okunur (aralıklı okuma, paket başına ~40 KB; resimler indirilmez).
// Bir anlamın bugünkü cümlesi hiçbir pakette yoksa ama o kelimeye başka cümleyle resim çizilmişse kutu yeniden çizime (w.rd) girer.
// Paketi olmayan resme, Gemini dışı resme ve yalnız ufak kelime farkı olan cümleye dokunulmaz. Resim silinmez; yenisi gelene kadar eskisi durur. Her dilde aynı.
(function(){
const K='resimDenetim',ST='lexora-resim-denetim',BL='lxslot_bos.png';let busy=false;
const st=()=>{try{return JSON.parse(localStorage.getItem(ST)||'{}')}catch(e){return{}}},set=o=>localStorage.setItem(ST,JSON.stringify({...st(),...o}));
const kv=async(v)=>{const db=await dataDb();return new Promise((ok,no)=>{const t=db.transaction('kv',v?'readwrite':'readonly'),s=t.objectStore('kv'),r=v?s.put(v,K):s.get(K);t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})};
async function get(t,path,a,b){const r=await lxDrv.getAgain(lxDrv.DV3+path,{headers:{Authorization:'Bearer '+t,...(b===undefined?{}:{Range:'bytes='+a+'-'+b})}});if(r.status===401)throw new Error('GIRIS');if(!r.ok)throw new Error('Drive yanıtı '+r.status);if(b===undefined)return r.json();const u=new Uint8Array(await r.arrayBuffer());return r.status===200&&u.length>b-a+1?u.subarray(a,b+1):u}
async function packs(t){const j=await get(t,'?q='+lxDrv.q("mimeType='application/vnd.google-apps.folder' and name contains 'Anki' and trashed=false")+'&fields=files(id,name)&pageSize=100'),out=[];
 for(const f of j.files||[]){if(!/^(yüklenecek\s.*anki|anki\s)/i.test(String(f.name).trim()))continue;let p='';do{const x=await get(t,'?q='+lxDrv.q("'"+f.id+"' in parents and trashed=false")+'&fields=nextPageToken,files(id,name,size,md5Checksum)&pageSize=500'+(p?'&pageToken='+lxDrv.q(p):''));for(const y of x.files||[])if(/\.apkg$/i.test(y.name)&&+y.size>200)out.push({...y,hint:/almanca/i.test(f.name)?'de':/rus/i.test(f.name)?'ru':/yunan/i.test(f.name)?'el':'en'});p=x.nextPageToken||''}while(p)}
 return out}
const view=u=>new DataView(u.buffer,u.byteOffset,u.byteLength);
// Paketten yalnız not tablosunu alıp küçük bir .apkg kurar (okuyucu lxSlotRead ile ortak)
async function notes(t,f){const size=+f.size,n=Math.min(size,20480);let base=size-n,u=await get(t,'/'+f.id+'?alt=media',base,size-1),v=view(u),e=u.length-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw new Error('ZIP okunamadı');
 const cs=v.getUint32(e+12,true),co=v.getUint32(e+16,true);if(co<base){u=await get(t,'/'+f.id+'?alt=media',co,co+cs-1);base=co;v=view(u)}
 const C={};let p=co-base;const end=p+cs;while(p+46<=end&&v.getUint32(p,true)===0x02014b50){const nl=v.getUint16(p+28,true),nm=new TextDecoder().decode(u.subarray(p+46,p+46+nl));if(/^collection\.anki/.test(nm))C[nm]=[v.getUint32(p+42,true),v.getUint32(p+20,true),v.getUint16(p+10,true)];p+=46+nl+v.getUint16(p+30,true)+v.getUint16(p+32,true)}
 const nm=['collection.anki21b','collection.anki21','collection.anki2'].find(x=>C[x]);if(!nm)throw new Error('Not tablosu yok');const[o,len,m]=C[nm],h=await get(t,'/'+f.id+'?alt=media',o,Math.min(size-1,o+30+1024+len)),hv=view(h),s=30+hv.getUint16(26,true)+hv.getUint16(28,true);let d=h.subarray(s,s+len);if(d.length<len)throw new Error('Paket eksik okundu');
 if(m===8)d=new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
 const z=new JSZip();z.file(nm,d);const r=await lxSlotRead(new File([await z.generateAsync({type:'blob'})],f.name),f.hint);
 const out=[];for(const x of r.notes){let k=x.key;const w=D.words[k];if(!w||w.of||nk(w.w)!==nk(x.w)){const g=/lxslot_\d+_([0-9a-z]{6})/.exec(x.tags||''),k2=g&&lxSlotByHash(g[1],r.l);if(k2)k=k2}const E=(x.ex||[]).map(q=>lxPhotoNorm(q).toLowerCase()).filter(Boolean);if(k&&E.length)out.push([k,E])}
 return out}
const words=s=>new Set(s.split(' ').filter(Boolean));
// Aynı sahne sayılır: birebir aynı ya da kelimelerinin çoğu ortak (yazım düzeltmesi, tek kelime değişikliği)
const near=(a,b)=>{if(a===b)return true;const A=words(a),B=words(b);let n=0;A.forEach(x=>B.has(x)&&n++);return n/(A.size+B.size-n)>=.6};
function mark(ix){const M=new Map();for(const i in ix)for(const[k,E]of ix[i].r){let s=M.get(k);if(!s)M.set(k,s=new Set());E.forEach(x=>s.add(x))}
 let n=0,ok=0;for(const[k,S]of M){const w=D.words[k];if(!w||w.of||w.s==3)continue;const im=w.imgs&&w.imgs.length?w.imgs:w.img?[w.img]:[];if(!im.length)continue;const good=picGood(w),gs=new Set(w.gs||[]);let info;try{info=lxSlotInfo(w)}catch(e){continue}const rd=new Set(w.rd||[]),had=rd.size;
  im.forEach((x,j)=>{const s=info[j];if(!x||x===BL||!s||!s.ex||!(good||gs.has(j))||rd.has(j))return;const e=lxPhotoNorm(s.ex).toLowerCase();if([...S].some(y=>near(e,y))){ok++;return}rd.add(j);if(w.gsh)delete w.gsh[j];n++});
  if(rd.size!==had)w.rd=[...rd].sort((a,b)=>a-b)}
 return{n,ok}}
async function run(){if(busy)return null;busy=true;try{const t=await lxDriveRoTok(false),L=await packs(t),ix=(await kv().catch(()=>null))||{};let c=0,bad=0;
  for(const f of L){const g=f.md5Checksum||f.size;if(ix[f.id]&&ix[f.id].g===g)continue;if(!window.__lxRdTest&&(document.visibilityState!=='visible'||!lxDrv.calm()))return null;/* ders/çalışma açılınca durur, kaldığı yerden sürer */
   try{ix[f.id]={g,r:await notes(t,f)}}catch(e){if(/GIRIS|fetch|network|abort|50\d|429|403/i.test(e.message))throw e;bad++;ix[f.id]={g,r:[]}}
   if(++c%10===0)await kv(ix);await new Promise(r=>setTimeout(r,30))}
  if(c)await kv(ix);if(!L.length)return null;if(saving||noSave)return null;
  const r=mark(ix);if(r.n){DV++;save()}set({at:Date.now(),v:1,n:r.n,ok:r.ok,packs:L.length,bad});if(r.n&&window.lxGemOut)setTimeout(()=>lxGemOut.send(false,true),3000);return r}
 catch(e){set({err:String(e&&e.message||e).slice(0,120),tryAt:Date.now()});return null}finally{busy=false}}
function auto(){try{const s=st();if(s.v===1||busy||typeof D==='undefined'||!window.booted||!navigator.onLine||document.visibilityState!=='visible'||!lxDrv.calm()||localStorage.getItem('lexora-restore-paused')==='1')return;if(Date.now()-(s.tryAt||0)<10*60000)return;if((navigator.connection||{}).type==='cellular')return;if(!(typeof lxG!=='undefined'&&lxG.has('https://www.googleapis.com/auth/drive.readonly')))return;run()}catch(e){}}
window.lxResimDenetim={run,mark,near,info:()=>{const s=st();return s.at?(s.n?'Cümlesi sonradan değişmiş '+Number(s.n).toLocaleString('tr')+' resim bulundu, yeniden çizilecek.':''):''}};
setTimeout(auto,45000);setInterval(auto,60000);
})();
