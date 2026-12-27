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

// R30 (Pilot 27.12, overlook: 2. resim kare geldi, çerçevede küçük kaldı): BOYUTU HATALI RESİMLER. Kart resmi 3:4 dikeydir; bu orandan %15'ten çok sapan resim (çoğu kare) çerçeveyi doldurmaz.
// Cihazdaki resimlerin yalnız ilk baytlarından en ve boy okunur (resim açılmaz, internete çıkılmaz). Sonuç saklanır; yeni ya da değişen resim sonradan taranır. Sözlük süzgeci: Resim → "Boyutu hatalı".
// Kendiliğinden yeniden çizdirmez: kullanıcı süzgeçte tek düğmeyle hepsine resim hatası bayrağı koyar, geri alabilir.
(function(){
const K='resimBoyut',BL='lxslot_bos.png';let M=null,busy=null;
const kv=async v=>{const db=await dataDb();return new Promise((ok,no)=>{const t=db.transaction('kv',v?'readwrite':'readonly'),s=t.objectStore('kv'),r=v?s.put(v,K):s.get(K);t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})};
async function dim(b){const u=new Uint8Array(await b.slice(0,65536).arrayBuffer()),v=new DataView(u.buffer);
 if(u.length>24&&v.getUint32(0)===0x89504e47)return[v.getUint32(16),v.getUint32(20)];
 if(u.length>30&&v.getUint32(0)===0x52494646&&v.getUint32(8)===0x57454250){const f=v.getUint32(12);if(f===0x56503858)return[1+(u[24]|u[25]<<8|u[26]<<16),1+(u[27]|u[28]<<8|u[29]<<16)];if(f===0x5650384c){const n=v.getUint32(21,true);return[1+(n&0x3fff),1+(n>>>14&0x3fff)]}if(f===0x56503820)return[v.getUint16(26,true)&0x3fff,v.getUint16(28,true)&0x3fff]}
 if(u[0]===0xff&&u[1]===0xd8){let p=2;while(p+9<u.length){if(u[p]!==0xff){p++;continue}const m=u[p+1];if(m===0xff){p++;continue}if(m>=0xc0&&m<=0xcf&&m!==0xc4&&m!==0xc8&&m!==0xcc)return[v.getUint16(p+7),v.getUint16(p+5)];if(m===0xd8||m===0x01||m>=0xd0&&m<=0xd7){p+=2;continue}p+=2+v.getUint16(p+2)}}
 const bm=await createImageBitmap(b),r=[bm.width,bm.height];bm.close&&bm.close();return r}
const odd=(a,b)=>{const r=a/b/.75;return!(r>.85&&r<1.18)};
const slots=w=>{if(!w||w.of||w.sn||w.s==3)return[];const im=w.imgs&&w.imgs.length?w.imgs:w.img?[w.img]:[],g=picGood(w),gs=new Set(w.gs||[]);return im.map((x,j)=>x&&x!==BL&&!/^(https?|data|blob):/.test(x)&&(g||gs.has(j))?[j,x]:null).filter(Boolean)};
/* değer: [resmin tarihi, 1 = hatalı] */
function bad(w){if(!M||!w)return[];if(w.sn&&w.of)return bad(D.words[w.of]).filter(j=>j===w.sn-1);if(w.flag===1)return[];/* tek resimli kart da sayılır: kare resim kartı standarttan kısa gösterir (Pilot 27.12 22:03) */const S=slots(w);const q=new Set([...(w.rd||[]),...lxSfl(w,1)]);return S.filter(([j,x])=>!q.has(j)&&M[x]&&M[x][1]).map(x=>x[0])}
function scan(say){if(busy)return busy;return busy=(async()=>{if(!M)M=(await kv().catch(()=>null))||{};const L=[],seen=new Set();for(const k in D.words){const w=D.words[k];for(const[,x]of slots(w)){if(seen.has(x))continue;seen.add(x);const c=M[x],t=w.imgAt||0;if(!c||c[0]!==t||c[1])L.push([x,t])}}
 let n=0,ch=0;for(const[x,t]of L){if(!say&&!lxDrv.calm()&&!window.__lxRdTest)break;try{const b=await getImg(x);if(b&&b.size>100){const[a,h]=await dim(b),v=a&&h&&odd(a,h)?1:0;if(!M[x]||M[x][0]!==t||M[x][1]!==v){M[x]=[t,v];ch++}}}catch(e){}if(++n%200===0){if(say)say(n,L.length);await new Promise(r=>setTimeout(r,0))}}
 for(const x in M)if(!seen.has(x)){delete M[x];ch++}if(ch){await kv(M).catch(()=>{});try{DV++}catch(e){}}return ch})().finally(()=>{busy=null})}
const all=l=>Object.entries(D.words).filter(([k,w])=>(!l||k.startsWith(l+':'))&&!w.sn&&!w.of).map(([k,w])=>[k,bad(w)]).filter(x=>x[1].length);
/* süzgeçteki bütün hatalı resimlere resim hatası bayrağı */
function flag(keys){const snap={};let n=0;for(const k0 of keys){const x=D.words[k0],k=x&&x.sn&&x.of?x.of:k0,w=D.words[k];if(!w||snap[k])continue;const B=bad(w);if(!B.length)continue;snap[k]=JSON.parse(JSON.stringify(w));if(senseList(w.tr).length<2&&w.flag!==2)w.flag=1;else w.fr=[...new Set([...(w.fr||[]),...B])].sort((a,b)=>a-b);w.amod=Date.now();n+=B.length}
 if(n){try{DV++}catch(e){}save();draw();undoBar(n.toLocaleString('tr')+' resim yeniden çizilecek',snap);/* toplu işlem: geri al 12 sn durur, liste geri dolar */const u=document.getElementById('undob');if(u){clearTimeout(undoT);undoT=setTimeout(()=>u.remove(),12000);u.querySelector('button').addEventListener('click',()=>setTimeout(()=>{try{DV++}catch(e){}if(tab==='dict')draw()},0))}}return n}
/* v1090: yeni gelenler ayrı düğmede; tarih kartın son resminin telefona geldiği gündür */
const NEW=10*864e5,rootOf=k=>{const x=D.words[k];return x&&x.sn&&x.of?x.of:k},isNew=k=>{const w=D.words[k];return!!w&&Date.now()-(w.imgAt||0)<NEW};
const part=(res,nw)=>[...new Set((res||[]).map(x=>rootOf(x[0])))].filter(k=>!nw||isNew(k));
const bar=res=>{const A=part(res),N=part(res,1),f=n=>n.toLocaleString('tr'),b=(n,t,v)=>`<button class="dch on" style="flex:1 1 100%;justify-content:center" onclick="lxResimBoyut.run(${v})">${lxIcon('flagRed','lx-fl')} ${t} (${f(n)})</button>`;return(N.length&&N.length<A.length?b(N.length,'Son 10 günde gelenleri yeniden çizdir',1):'')+b(A.length,'Hepsini yeniden çizdir',0)};
window.lxResimBoyut={isOdd:(a,b)=>Math.min(a,b)>=200&&odd(a,b),scan,bad,all,flag,dim,bar,run:nw=>flag(part($('#dlist').parentNode._res,nw)),ready:()=>!!M};
/* R31 (Pilot 27.12 22:05: "uzatmak bozulur mu, kırpmadan kısaltsak mı"): 3:4 olmayan kart resmi ekranda standart 3:4 çerçeveye oturur. Resim çekiştirilmez, kırpılmaz; boş kalan yeri resmin kendi bulanık hâli doldurur.
   Yalnız GÖSTERİMDE yapılır (index.html fill, anki.js imgData): saklanan, eşitlenen ve dışa aktarılan resim aynı kalır. Kapaklar ve kart dışı resimler girmez. */
window.lxFrame34=async(k,b,card)=>{try{if(!M)M=(await kv().catch(()=>null))||{};if(!card&&!M[k]&&!/^lxpic_/.test(k))return b;const[a,h]=await dim(b);/* %3'ten az fark gözle görülmez */if(Math.min(a,h)<120||Math.abs(a/h/.75-1)<=.03)return b;
 const bm=await createImageBitmap(b),r=a/h,W0=r>.75?a:h*.75,q=Math.min(1,1000/W0),W=Math.round(W0*q),H=Math.round(W/.75),w=Math.round(a*q),hh=Math.round(h*q),mk=(x,y)=>{const c=document.createElement('canvas');c.width=x;c.height=y;const g=c.getContext('2d');g.imageSmoothingQuality='high';return[c,g]};
 const z=Math.max(12/a,16/h),[t,tg]=mk(12,16);tg.drawImage(bm,(12-a*z)/2,(16-h*z)/2,a*z,h*z);const[t2,g2]=mk(48,64);g2.drawImage(t,0,0,48,64);const[t3,g3]=mk(192,256);g3.drawImage(t2,0,0,192,256);
 const[o,g]=mk(W,H);g.drawImage(t3,-W*.04,-H*.04,W*1.08,H*1.08);
 /* resmin boşluğa bakan kenarı %2 yumuşar, dikiş görünmez */const[p,pg]=mk(w,hh);pg.drawImage(bm,0,0,w,hh);bm.close&&bm.close();pg.globalCompositeOperation='destination-in';const v=r>.75,gr=v?pg.createLinearGradient(0,0,0,hh):pg.createLinearGradient(0,0,w,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.02,'#000');gr.addColorStop(.98,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');pg.fillStyle=gr;pg.fillRect(0,0,w,hh);
 g.drawImage(p,Math.round((W-w)/2),Math.round((H-hh)/2));return await new Promise(ok=>o.toBlob(x=>ok(x||b),'image/jpeg',.88))}catch(e){return b}};
/* süzgeç seçilince: önce tara, bitince liste yenilenir */
window.lxOddOpen=async()=>{const first=!M;if(first)toast('Resimlerin boyutu okunuyor…',4000);const c=await scan(first?(a,b)=>toast('Resimlerin boyutu okunuyor: '+a.toLocaleString('tr')+' / '+b.toLocaleString('tr'),4000):null);if((first||c)&&tab==='dict'&&dfo().img==='odd')draw()};
setTimeout(()=>{try{if(window.booted&&lxDrv.calm())scan()}catch(e){}},90000);
})();
