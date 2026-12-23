// v785: Gemini resim paketleri Drive'dan kendiliğinden alınır (Pilot: "Drive asıl taraf; Yüklenecek klasörüne Gemini atıyor, Lexora oradan alsın").
// - Yalnız OKUMA izni (drive.readonly): uygulama Drive'da hiçbir dosyayı değiştiremez/taşıyamaz/silemez. Eşitleme (appdata) izninden ayrı bir anahtar.
// - Adı "Yüklenecek" ile başlayan klasörlerdeki .apkg dosyalarına bakar; işlenen dosya kimliği D.gemDrive.seen'de tutulur, aynı dosya bir daha işlenmez
//   (dosya Drive'da değişirse yeniden işlenir). Dosyaları taşımaya gerek yok.
// - Yerleştirme kuralı elle yüklemeyle aynı: lxSlotAuto (imgslots.js) — yalnız kendi cümlesiyle birebir eşleşen resim yerleşir.
// - Ne zaman: uygulama açılınca / öne gelince, son bakıştan 1 saat geçtiyse (v810) ve izin sessizce yenilenebiliyorsa. Kalıcı oturum varsa düğmeye hiç basılmamış olsa da çalışır. Elle: Gemini kartındaki düğme.
(function(){
const CID='lexora-gclient',TOK='lexora-gemtok',OK='lexora-gemdrive-on',SCOPE='https://www.googleapis.com/auth/drive.readonly',EVERY=3600e3,MAXMB=700;
let busy=false;
const st=()=>D.gemDrive||(D.gemDrive={seen:{},last:0,log:''});
const gsi=()=>window.google&&google.accounts&&google.accounts.oauth2?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=ok;s.onerror=()=>no(new Error('Google girişi yüklenemedi (internet?)'));document.head.append(s)});
const allowed=()=>!!localStorage.getItem(OK)||(typeof lxG!=='undefined'&&lxG.has(SCOPE));
const today=s=>{const d=new Date();d.setHours(0,0,0,0);let n=0,m=0;for(const x of Object.values(s.seen||{}))if(x&&x.at>=+d){n++;m+=x.imgs||0}return n?'Bugün '+n+' paket, '+m+' yeni resim alındı. ':''};
const cached=()=>{try{const t=JSON.parse(localStorage.getItem(TOK)||'null');if(t&&t.exp>Date.now()+90000)return t.tok}catch(e){}return null};
function grant(silent){return new Promise(async(ok,no)=>{try{const cid=localStorage.getItem(CID);if(!cid)return no(new Error('Önce Veri Merkezi’nde Google Drive bağlantısını kur.'));await gsi();let done=false;const fin=(f,v)=>{if(done)return;done=true;clearTimeout(to);f(v)},to=setTimeout(()=>fin(no,new Error(silent?'GIRIS':'Google girişi yanıt vermedi.')),silent?9000:180000);
 const cl=google.accounts.oauth2.initTokenClient({client_id:cid,scope:SCOPE,prompt:silent?'none':'',callback:r=>{if(r.error)return fin(no,new Error(silent?'GIRIS':(r.error_description||r.error)));localStorage.setItem(TOK,JSON.stringify({tok:r.access_token,exp:Date.now()+(r.expires_in||3600)*1000}));localStorage.setItem(OK,'1');fin(ok,r.access_token)},error_callback:e=>fin(no,new Error(silent?'GIRIS':'Giriş penceresi açılamadı veya iptal edildi.'))});cl.requestAccessToken({prompt:silent?'none':''})}catch(e){no(e)}})}
async function tok(inter){const c=cached();if(c)return c;
 // v791: kalıcı oturum varsa penceresiz yenile (gauth.js); yoksa eski yol.
 if(typeof lxG!=='undefined'&&lxG.has(SCOPE)){try{const t=await lxG.token(SCOPE,TOK);localStorage.setItem(OK,'1');return t}catch(e){}}
 try{return await grant(true)}catch(e){if(!inter)throw new Error('GIRIS');return grant(false)}}
async function api(path,t,blob){const r=await fetch('https://www.googleapis.com/drive/v3/'+path,{headers:{Authorization:'Bearer '+t}});if(r.status===401||r.status===403&&!blob){localStorage.removeItem(TOK);throw new Error(r.status===401?'GIRIS':'Drive bu isteğe izin vermedi (403).')}if(!r.ok)throw new Error('Drive yanıtı '+r.status);return blob?r.blob():r.json()}
const q=s=>encodeURIComponent(s);
async function listPacks(t){const fo=(await api('files?q='+q("mimeType='application/vnd.google-apps.folder' and name contains 'Yüklenecek' and trashed=false")+'&fields=files(id,name)&pageSize=50',t)).files||[],out=[];
 for(const f of fo){if(!/^yüklenecek/i.test(String(f.name).trim()))continue;let page='';do{const j=await api('files?q='+q("'"+f.id+"' in parents and trashed=false")+'&fields=nextPageToken,files(id,name,size,modifiedTime,md5Checksum)&pageSize=200&orderBy=modifiedTime'+(page?'&pageToken='+q(page):''),t);
  for(const x of j.files||[])if(/\.apkg$/i.test(x.name))out.push({...x,folder:f.name,hint:/almanca/i.test(f.name)?'de':/rus/i.test(f.name)?'ru':'en'});page=j.nextPageToken||''}while(page)}
 return{folders:fo.filter(f=>/^yüklenecek/i.test(String(f.name).trim())).length,packs:out}}
const sig=x=>x.md5Checksum||(x.modifiedTime+':'+x.size);
// v811: RESİM DRIVE'A İKİNCİ KEZ YÜKLENMEZ. Paketten gelen resim karta bayt bayt aynı yerleşir ve adı içeriğinin özetidir (lxpic_<sha256>).
// Eşitleme onu yeniden yüklemek yerine "bu resim şu paketin içinde" kaydını (Drive'da küçük 'gemref' dosyası, telefonda kv 'gemRef') tutar.
// - Yeni/başka cihaz: eksik resmi paketin kendisinden çıkarır, özetini doğrular.
// - Paket silinir, çöpe atılır ya da değişirse kaydı düşer (x); resim bir sonraki eşitlemede telefondan normal yoldan yüklenir. Yalnız klasörü değişen paket geçerli kalır.
const RKV='gemRef',CHK='lexora-gemchk',LXP=/^lxpic_([0-9a-f]{64})\./;
const kv=async(m,v)=>{const db=await dataDb();return new Promise((ok,no)=>{const t=db.transaction('kv',m),s=t.objectStore('kv'),r=m==='readonly'?s.get(RKV):s.put(v,RKV);t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})};
let chain=Promise.resolve();
const edit=fn=>{const p=chain.then(async()=>{const o=(await kv('readonly'))||{p:{},x:{}},was=JSON.stringify(o);fn(o);for(const i in o.p)if(o.x[i+'|'+o.p[i].g])delete o.p[i];
 const srt=a=>Object.fromEntries(Object.keys(a).sort().map(k=>[k,a[k]])),n={p:srt(o.p),x:srt(o.x)};for(const i in n.p)n.p[i]={g:n.p[i].g,k:[...n.p[i].k].sort()};if(JSON.stringify(n)!==was)await kv('readwrite',n);return n});chain=p.catch(()=>{});return p};
const badPack=new Set();
window.lxGemRef={
 merge:r=>edit(o=>{if(!r||!r.p)return;Object.assign(o.x,r.x||{});for(const i in r.p){const a=o.p[i],b=r.p[i];if(!a)o.p[i]=b;else if(a.g===b.g)a.k=[...new Set([...a.k,...b.k])]}}),
 add:(id,g,names)=>names&&names.length?edit(o=>{const a=o.p[id];o.p[id]={g,k:[...new Set([...(a&&a.g===g?a.k:[]),...names.filter(n=>LXP.test(n))])]};if(!o.p[id].k.length)delete o.p[id]}):null,
 drop:id=>edit(o=>{if(o.p[id]){o.x[id+'|'+o.p[id].g]=1;delete o.p[id]}}),
 names(o){const m=new Map();for(const i in o.p)for(const n of o.p[i].k)m.set(n,i);return m},
 // eksik resimleri paketlerden çıkar (yeni cihaz)
 async pull(miss,ref,say){const by=new Map();for(const n of miss){const i=ref.get(n);if(badPack.has(i))continue;if(!by.has(i))by.set(i,[]);by.get(i).push(n)}if(!by.size)return 0;const t=await tok(false);let got=0,c=0;
  for(const [id,ns] of by){say&&say('Resimler Gemini paketinden alınıyor… '+(++c)+'/'+by.size);let b;try{b=await api('files/'+id+'?alt=media',t,true)}catch(e){if(/GIRIS/.test(e.message))throw e;badPack.add(id);continue}
   const z=await JSZip.loadAsync(b),modern=!!z.file('collection.anki21b'),want=new Map(ns.map(n=>[LXP.exec(n)[1],n])),out=[];
   for(const [i,name] of Object.entries(await apkgMedia(z))){if(!want.size)break;if(!/^\d+$/.test(i)||!z.file(i)||!/\.(png|webp|gif|jpe?g)$/i.test(name))continue;const im=new Blob([await apkgFile(z,i,modern)],{type:MIME[name.split('.').pop().toLowerCase()]||'image/jpeg'}),n=want.get(await lxPhotoHash(im));if(n){out.push([n,im]);want.delete(LXP.exec(n)[1])}}
   if(out.length)await putImgs(out);got+=out.length;if(want.size)badPack.add(id)}
  return got}};
// Kayıtlı paketler hâlâ Drive'da mı? Listede olanlar bedava; klasörden çıkmış olanlar günde bir tek tek sorulur.
async function refCheck(t,packs){const o=await edit(()=>{}),L=new Map(packs.map(x=>[x.id,sig(x)]));let c={};try{c=JSON.parse(localStorage.getItem(CHK)||'{}')}catch(e){}
 for(const id in o.p){if(L.has(id)){delete c[id];if(L.get(id)!==o.p[id].g)await lxGemRef.drop(id);continue}if(Date.now()-(c[id]||0)<20*3600e3)continue;
  try{const f=await api('files/'+id+'?fields=id,trashed,size,modifiedTime,md5Checksum',t,false);if(f.trashed||sig(f)!==o.p[id].g){await lxGemRef.drop(id);delete c[id]}else c[id]=Date.now()}catch(e){if(/404/.test(e.message)){await lxGemRef.drop(id);delete c[id]}else break}}
 localStorage.setItem(CHK,JSON.stringify(c))}
function info(){const s=(typeof D!=='undefined'&&D.gemDrive)||{};if(!allowed())return 'Henüz bağlanmadı: düğmeye bir kez basıp Google ekranında izin ver; sonra kendiliğinden bakar.';return (s.last?'Son bakış: '+new Date(s.last).toLocaleString('tr',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})+'. ':'')+today(s)+(s.log||'')}
function detail(){return (typeof D!=='undefined'&&D.gemDrive&&D.gemDrive.detail)||''}
function paint(t){const e=document.getElementById('lxGemDriveInfo');if(e)e.textContent=t||info();const m=document.getElementById('lxGemDriveMore'),b=document.getElementById('lxGemDriveMoreBox');if(m&&b){const d=t?'':detail();m.textContent=d;b.hidden=!d}}
async function run(inter){if(busy)return null;if(typeof D==='undefined'||!window.booted||!window.lxSlotAuto)return null;busy=true;const S=st();let T={packs:0,imgs:0,cards:0,same:0,rv:0,outside:0,bad:[],why:[]};
 try{const t=await tok(inter);paint('Drive klasörlerine bakılıyor…');const L=await listPacks(t),todo=L.packs.filter(x=>!S.seen[x.id]||S.seen[x.id].g!==sig(x));
  try{await refCheck(t,L.packs)}catch(e){}
  if(!L.folders)throw new Error('Drive’da adı “Yüklenecek” ile başlayan klasör bulunamadı.');
  let i=0;for(const x of todo){i++;paint('Paket '+i+' / '+todo.length+': '+x.name+' indiriliyor…');
   if(+x.size>MAXMB*1048576){T.bad.push(x.name+' ('+Math.round(x.size/1048576)+' MB, çok büyük)');continue}
   try{const b=await api('files/'+x.id+'?alt=media',t,true),f=new File([b],x.name,{type:'application/octet-stream'});
    const r=await lxSlotAuto(f,x.hint,m=>paint('Paket '+i+' / '+todo.length+': '+m));
    await lxGemRef.add(x.id,sig(x),r.names);
    T.packs++;T.imgs+=r.imgs;T.cards+=r.cards;T.same+=r.same;T.rv+=r.rv;T.outside+=r.outside;if(r.why)T.why.push(r.why.replace(/\.?\s*Bu kutular bir sonraki Gemini paketine kendi cümlesiyle yeniden girer\.?/g,'').trim());if(r.fail&&r.fail.length)T.bad.push(x.name+': '+r.fail.slice(0,2).join('; '));
    S.seen[x.id]={g:sig(x),n:x.name,at:Date.now(),imgs:r.imgs,rv:r.rv};/* her paketten sonra kaydet: yarıda kapanırsa aynı paket baştan işlenmesin */try{save()}catch(e){}}
   catch(e){if(/GIRIS/.test(e.message))throw e;T.bad.push(x.name+': '+e.message)}}
  S.last=T.bad.length&&!inter?Date.now()-EVERY+30*60000:Date.now();
  // kısa özet (tek satır) + ayrıntı (açılır). "Yerleşmedi" = gelen resim o anlamın cümlesiyle eşleşmedi ya da kutu zaten başka resimle dolu; hata değil.
  S.log=todo.length?(T.packs+' paket alındı: '+T.imgs+' yeni resim yerleşti'+(T.same?', '+T.same+' zaten yerindeydi':'')+(T.rv?', '+T.rv+' yerleşmedi':'')+(T.bad.length?', '+T.bad.length+' paket okunamadı':'')+'.'):'Yeni paket yok ('+L.packs.length+' paket daha önce alınmış).';
  S.detail=[T.rv?'Yerleşmeyen resimler:\n'+T.why.join('\n').slice(0,1500):'',T.outside?'Sözlükte olmayan: '+T.outside:'',T.bad.length?'Okunamayan paketler (sonraki bakışta yeniden denenir):\n'+T.bad.join('\n').slice(0,800):''].filter(Boolean).join('\n\n');
  try{save()}catch(e){}if(T.imgs){try{DV++;if(inter||['lib','dict','bak','repair','settings','stats'].includes(tab)&&!document.querySelector('dialog[open],#sh2,#sh:not(:empty)')&&!/^(INPUT|TEXTAREA)$/.test(document.activeElement&&document.activeElement.tagName||''))draw()}catch(e){}}
  if(inter||T.imgs||T.rv||T.bad.length)try{toast('☁️ '+S.log,7000)}catch(e){}
  return T}
 catch(e){if(/GIRIS/.test(e.message)){if(inter)try{toast('Google izni alınamadı.')}catch(_){}S.log='Google izni yenilenemedi: düğmeye bir kez bas.'}else{S.log='Olmadı: '+e.message;if(inter)try{toast(S.log)}catch(_){}}return null}
 finally{busy=false;paint()}}
window.lxGemDriveNow=btn=>{if(btn)btn.disabled=true;return run(true).finally(()=>{if(btn)btn.disabled=false})};
window.lxGemDriveInfo=info;window.lxGemDriveAuto=()=>auto();
// v810: Veri Merkezi'nde durum: en son ne zaman bakıldı, bugün kaç paket ve resim alındı
window.lxGemDriveBox=()=>!localStorage.getItem(CID)?'':`<section class="box lx-bak-card lx-drive lx-data-drive lx-data-gem" aria-label="Gemini resimleri"><div class="lx-data-drive-title"><span class="lx-crow-ico">${lxIcon('image')}</span><div><b>Gemini resimleri</b><span class="lx-bak-sub" id="lxGemDriveInfo" role="status">${esc(info())}</span><span class="lx-bak-sub">Drive’daki “Yüklenecek” klasörlerine saatte bir kendiliğinden bakılır.</span></div></div><button type="button" class="lx-btn lx-btn-secondary" onclick="lxGemDriveNow(this)">${lxIcon('repeat')}<span>Şimdi bak</span></button></section>`;window.lxGemDriveDetail=detail;window.lxDriveRoTok=tok;window.lxGemDriveDebug={listPacks,sig,run,st};
function auto(){try{if(typeof D==='undefined'||!window.booted||document.visibilityState!=='visible'||!navigator.onLine)return;if(!allowed()||!localStorage.getItem(CID))return;if(Date.now()-(st().last||0)<EVERY)return;run(false)}catch(e){}}
document.addEventListener('visibilitychange',()=>setTimeout(auto,4000));setTimeout(auto,15000);setInterval(auto,30*60000);
})();
