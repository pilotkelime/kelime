// Kelime deposu (sözlük gibi): çekimli biçimi depodaki köke bağlama, Sözlük ekranı.
let lemmaIdx=null;
const IRR_EN=(()=>{const m={},v='be was were been|have had|do did done|go went gone|get got gotten|make made|say said|see saw seen|come came|take took taken|know knew known|give gave given|find found|think thought|tell told|become became|leave left|feel felt|bring brought|begin began begun|keep kept|hold held|write wrote written|stand stood|hear heard|let|mean meant|set|meet met|run ran|pay paid|sit sat|speak spoke spoken|lie lay lain|lead led|read|grow grew grown|lose lost|fall fell fallen|send sent|build built|understand understood|draw drew drawn|break broke broken|spend spent|cut|rise rose risen|drive drove driven|buy bought|wear wore worn|choose chose chosen|seek sought|throw threw thrown|catch caught|deal dealt|win won|forget forgot forgotten|lend lent|sell sold|fight fought|eat ate eaten|teach taught|shake shook shaken|hide hid hidden|ride rode ridden|bite bit bitten|fly flew flown|drink drank drunk|swim swam swum|sing sang sung|ring rang rung|sink sank sunk|steal stole stolen|freeze froze frozen|wake woke woken|bear bore borne|tear tore torn|swear swore sworn|beat beaten|feed fed|flee fled|bend bent|bleed bled|blow blew blown|burn burnt|dig dug|dream dreamt|forgive forgave forgiven|hang hung|hit|hurt|kneel knelt|lay laid|light lit|prove proven|quit|shine shone|shoot shot|shut|slide slid|spin spun|split|spread|stick stuck|sting stung|strike struck|sweep swept|swing swung|weep wept|wind wound|withdraw withdrew withdrawn|show shown|sleep slept|stand stood|undertake undertook undertaken|overcome overcame|arise arose arisen',p='child children|man men|woman women|person people|mouse mice|foot feet|tooth teeth|goose geese|ox oxen|criterion criteria|phenomenon phenomena|analysis analyses|crisis crises|thesis theses|datum data|medium media|life lives|knife knives|wife wives|leaf leaves|half halves|wolf wolves|shelf shelves|thief thieves';
 for(const ln of (v+'|'+p).split('|')){const[b,...fs]=ln.split(' ');fs.forEach(f=>m[f]=b)}return m})();

const isCard=w=>w&&w.s==1&&!w.of;
function buildLemmaIdx(){lemmaIdx={};for(const k in D.words){const w=D.words[k];if(!w.ar||w.of||w.s==3)continue;const l=k.slice(0,2),add=f=>{f=f.toLowerCase().replace(/[^\p{L}'’-]/gu,'');if(f.length>1){const kk=l+':'+f;if(!D.words[kk]&&!lemmaIdx[kk])lemmaIdx[kk]=k}};
  const forms=String(w.ar||'');for(const p of forms.split(/[–—,/;()]|\s-\s/))p.trim().split(/\s+/).forEach(t=>{if(!/^(der|die|das|sich)$/i.test(t))add(t)});
  const pl=forms.match(/,\s*-(\p{L}+)/u);if(pl&&l==='de')add(w.w+pl[1])}}
function lemmaCands(t,l){if(l!=='en'&&l!=='de')return[];/* v915: kök kuralı yalnız İngilizce ve Almancada; öteki dillerde tahmin yok */const c=[];if(l==='en'){if(IRR_EN[t])c.push(IRR_EN[t]);const r=[[/ies$/,'y'],[/ied$/,'y'],[/ves$/,'f'],[/(s|x|z|ch|sh)es$/,'$1'],[/'s$/,''],[/’s$/,''],[/s$/,''],[/ed$/,''],[/ed$/,'e'],[/d$/,''],[/ing$/,''],[/ing$/,'e']];
  for(const[a,b]of r)if(a.test(t)){const x=t.replace(a,b);c.push(x);if(/(ed|ing)$/.test(t)&&/([bdgklmnprtz])\1$/.test(x))c.push(x.slice(0,-1))}} else{for(const s of['ern','en','er','es','em','e','n','s','t','st','et','te','ten','test'])if(t.endsWith(s)&&t.length-s.length>2)c.push(t.slice(0,-s.length));
  const g=t.match(/^ge(\p{L}+?)(t|en)$/u);if(g){c.push(g[1]+'en',g[1]+'n')}c.push(...c.map(x=>x+'en'),...c.map(x=>x+'n'))}
 return[...new Set(c)].filter(x=>x.length>1&&x!==t)}
const lxIndependentForms=new Set(['news','series','species','physics','mathematics','economics','politics','headquarters']);
function findLemma(l,word){const t=word.toLowerCase(),k=l+':'+t,w=D.words[k];if(w&&w.nolink||l==='en'&&lxIndependentForms.has(t)&&!w?.of&&!w?.lem)return null;if(w&&w.of&&D.words[w.of])return w.of;if(w&&w.lem&&D.words[w.lem])return w.lem;if(w&&(w.tr||w.note))return null;
 if(!lemmaIdx)buildLemmaIdx();if(lemmaIdx[k]&&D.words[lemmaIdx[k]])return lemmaIdx[k];
 for(const x of lemmaCands(t,l)){const kk=l+':'+x;if(D.words[kk]&&!D.words[kk].of&&(D.words[kk].tr||D.words[kk].note))return kk}return null}
// Resmi olmayan kök kelime, resmi olan çekimli biçiminin resmini ödünç alır (teddys→teddy). Eklemeli: var olan resme dokunmaz.
// v928: ödünç resim yalnız ilk (resmin duracağı) anlamlar örtüşüyorsa verilir. Eskiden kökün herhangi bir anlamı yetiyordu: coating (türbin kaplaması) → coat, 1. anlam 'palto'.
const lxPicFit=(w,r)=>{const f=x=>senseList(x)[0]||'';return !w.tr||!r.tr||mOverlap(f(w.tr),f(r.tr))};
// Daha önce yanlış anlama ödünç verilmiş resmi kaldırır (biçimin kendi resmi durur) ve kökü yeniden çizim sırasına alır. Anlamı tutan ama cümlesi başka olan ödünç resim, yenisi gelene kadar kalır.
// v1125 (R36): ödünç resim yalnız kökle biçimin İLK CÜMLESİ birebir aynıysa verilir. Anlam benzerliği yetmez: 'muscled' (uzun boylu, kaslı adam) resmi 'muscle' (kalp kası) kartına geçiyordu.
const lxPicSame=(w,r)=>{try{const f=x=>lxPhotoNorm((lxSlotInfo(x)[0]||{}).ex||'').toLowerCase(),a=f(w);return !!a&&a===f(r)}catch(e){return false}};
function lxPicUnshare(){let n=0;const W=D.words,A=w=>w.imgs&&w.imgs.length?w.imgs:w.img?[w.img]:[],one=(w,x)=>{const a=A(w);if(a.length>1){w.imgs=a.map(y=>y===x?'lxslot_bos.png':y);w.img=w.imgs[0]}else{delete w.img;delete w.imgs}};
 const sn={};for(const k in W){const w=W[k];if(w&&w.sn&&w.of)(sn[w.of]=sn[w.of]||[]).push(w)}
 const see=(f,rk,sh)=>{const w=W[f],r=W[rk];if(!w||!r||w===r||w.sn||r.of||!sh&&(r.s==3||picGood(r)||(r.gs||[]).includes(0)))return;const x=A(r)[0];if(!x||x==='lxslot_bos.png'||A(w)[0]!==x)return;if(lxPicSame(w,r))return;const fit=!sh&&lxPicFit(w,r);if(fit&&(r.rd||[]).includes(0))return;
  if(!fit){one(r,x);(sn[rk]||[]).forEach(c=>{if(A(c).includes(x))one(c,x)});if(r.gsh)delete r.gsh[0];if(r.gs)r.gs=r.gs.filter(i=>i!==0);delete r.picSh}r.amod=Date.now();r.rd=[...new Set([0,...(r.rd||[])])].sort((a,b)=>a-b);n++};
 for(const k in W){const w=W[k];if(!w||w.sn)continue;if(w.picSh)see(w.picSh,k,1);const rk=w.of||w.lem;if(rk)see(k,rk)}
 // v1125: bağı sonradan kesilmiş ödünçler (breeches ↛ breech). Aynı resim dosyası iki ayrı kartın 1. anlamındaysa sahibi, resmi Gemini'den gelen (gs) karttır; cümlesi farklı olan öteki kart bırakır.
 const own=new Map(),g0=w=>(w.gs||[]).includes(0);for(const k in W){const w=W[k];if(w&&!w.sn&&!w.of&&g0(w)&&!w.picSh){const x=A(w)[0];if(x&&x!=='lxslot_bos.png')own.set(k.slice(0,k.indexOf(':')+1)+x,k)}}
 for(const k in W){const w=W[k];if(!w||w.sn||w.of)continue;const x=A(w)[0];if(!x||x==='lxslot_bos.png')continue;const o=own.get(k.slice(0,k.indexOf(':')+1)+x);if(o&&o!==k&&(!g0(w)||w.picSh))see(o,k,1)}
 // Ödünç almış kartta (picSh) sahibi belli olmayan resim KALMAZ: kaynağın resmi sonradan değişmiş, silinmiş (shocks → shock, sorted → sort) ya da anlam sırası kaymış olabilir. Kendi cümlesine çizilen resim gs ile işaretlidir, ona dokunulmaz.
 for(const k in W){const w=W[k];if(!w||w.sn||!w.picSh)continue;const a=A(w),G=new Set(w.gs||[]),src=W[w.picSh],bad=a.map((x,j)=>x&&x!=='lxslot_bos.png'&&!G.has(j)&&(j===0||x.startsWith('lxpic_'))&&!(j===0&&src&&A(src)[0]===x&&lxPicSame(src,w))?j:-1).filter(j=>j>=0);if(!bad.length)continue;
  for(const j of bad){const x=a[j];(sn[k]||[]).forEach(c=>{if(A(c).includes(x))one(c,x)});if(w.gsh)delete w.gsh[j];a[j]='lxslot_bos.png'}
  if(a.every(x=>!x||x==='lxslot_bos.png')){delete w.img;delete w.imgs}else{w.imgs=a.slice();w.img=a[0]}delete w.picSh;w.rd=[...new Set([...bad,...(w.rd||[])])].sort((p,q)=>p-q);w.amod=Date.now();n+=bad.length}
 return n}
function lxPicShare(force){try{if(!force&&D.picFx===1134&&D.picSh&&Date.now()-D.picSh<6*36e5)return 0;D.picSh=Date.now();D.picFx=1134;if(!lemmaIdx)buildLemmaIdx();let n=lxPicUnshare()+(typeof lxPicHide==='function'?lxPicHide():0);
 for(const[k,w]of Object.entries(D.words)){if(!w||w.of||w.s===3||!(w.img||(w.imgs&&w.imgs.length)))continue;const l=k.slice(0,k.indexOf(':')),t=k.slice(k.indexOf(':')+1);let rk=lemmaIdx[k];
  if(!rk||rk===k||!D.words[rk]){rk=null;for(const x of lemmaCands(t,l)){const kk=l+':'+x;if(kk!==k&&D.words[kk]&&!D.words[kk].of&&(D.words[kk].tr||D.words[kk].note)){rk=kk;break}}}
  const r=rk&&D.words[rk];if(!r||w.nolink||l==='en'&&lxIndependentForms.has(t)||!(w.lem===rk||w.tr&&r.tr)||!lxPicSame(w,r)||r.of||r.s===3||r.img||(r.imgs&&r.imgs.length))continue;r.img=w.img||w.imgs[0];r.imgAt=r.imgAt||Date.now();r.picSh=k;n++}
 if(n){DV++;save()}return n}catch(e){return 0}}
setInterval(()=>{try{if(window.booted&&typeof D!=='undefined'&&D.picFx!==1134&&!saving&&!noSave&&document.visibilityState==='visible')lxPicShare()}catch(e){}},15000);// v928: sözlük açılmadan da bir kez çalışır
// Sözlük ekranı
let dq='';
const dfLvSet=f=>f.lv&&f.lv!=='all'?new Set(String(f.lv).split(',').filter(Boolean)):null;// v600: seviye çoklu seçim ('1,2,k')
// v687: KONU süzgeci — kartın category alanı ("Havacılık", "Hukuki / Tıbbi" → iki konu); çoklu seçim, f.cat='havacılık|hukuki'
const lxCatKeys=w=>String((w&&w.category)||'').split(/[\/,;|·]+/).map(x=>x.trim().toLocaleLowerCase('tr')).filter(Boolean);
const lxCatOf=w=>lxCatKeys(w&&!w.category&&(w.of||w.lem)&&D.words[w.of||w.lem]?D.words[w.of||w.lem]:w);
const dfCatSet=f=>f.cat&&f.cat!=='all'?new Set(String(f.cat).split('|').filter(Boolean)):null;
let _dcat=null;
function dictCats(l){if(_dcat&&_dcat.l===l&&_dcat.v===DV)return _dcat.r;const m=new Map();for(const k in D.words){const w=D.words[k];if(!w||!w.category||w.s==3||w.sn||!k.startsWith(l+':'))continue;String(w.category).split(/[\/,;|·]+/).forEach(x=>{x=x.trim();if(!x)return;const key=x.toLocaleLowerCase('tr'),e=m.get(key)||{n:0,name:x};e.n++;m.set(key,e)})}const r=[...m].map(([key,e])=>({key,name:e.name.charAt(0).toLocaleUpperCase('tr')+e.name.slice(1),n:e.n})).sort((a,b)=>b.n-a.n||a.name.localeCompare(b.name,'tr'));_dcat={l,v:DV,r};return r}
function dfClearCat(v){const f=dfo(),S=dfCatSet(f)||new Set();S.delete(v);f.cat=S.size?[...S].join('|'):'all';save();draw()}
/* v1216 (K36): ana sayfadan açılan süzgeç (Bilinen, Yeni) geçicidir: window._dfT; sözlükten çıkınca kalkar, kullanıcının kendi süzgeci D.df'te durur */
function dfo(){return window._dfT||D.df||(D.df={lv:'all',img:'all',src:'all',sort:'pos'})}
function dictAll(l){return Object.entries(D.words).filter(([k,w])=>k.startsWith(l+':')&&w.s!=3&&(w.of?!!w.tr:(w.tr||w.note||w.s==1&&!w.sn&&w.w)))/* v1065: anlamı henüz gelmemiş kelime de listede görünür */}
const DSORT={pos:'Lexi sırası',az:'A–Z',lv:'Seviye',new:'🕒 En yeni',freq:'📊 Önem derecesi'};
// Yedek ölçüt (veri dosyasında olmayan kelimeler için): Siklik::3 > 2 > 1 etiketi; çekimli biçim kökün etiketini alır.
const fqOf=w=>{const g=x=>{const t=String(x&&x.tags||'');return/Siklik::3/.test(t)?3:/Siklik::2/.test(t)?2:/Siklik::1/.test(t)?1:0};return g(w)||(w&&w.of&&D.words[w.of]?g(D.words[w.of]):0)};
// Bilimsel sıklık verisi: wordfreq (derlem tabanlı) en sık 100.000 kelime, sıra numarasıyla (freq-en/de/ru.txt). Sıklık sırası = 1 en sık kelime.
const FQ={};
const fqReady=l=>!!(FQ[l]&&FQ[l].m&&(!FQ[l].failed||Date.now()<FQ[l].retryAt));
function fqLoad(l){
 if(FQ[l]&&(!FQ[l].failed||Date.now()<FQ[l].retryAt))return FQ[l].p||Promise.resolve();
 const e=FQ[l]={m:null,p:null,failed:false};
 e.p=fetch('freq-'+l+'.txt').then(r=>{if(!r.ok||/\b(?:text\/html|application\/xhtml\+xml)\b/i.test(r.headers?.get('content-type')||''))throw new Error('Sıklık dosyası yok');return r.text()}).then(t=>{
  if(/^\s*</.test(t)||!t.trim())throw new Error('Geçersiz sıklık dosyası');
  const m=new Map();let n=0;for(const x of t.split(/\r?\n/)){if(x){m.set(x,++n)}}e.m=m;
 }).catch(()=>{e.failed=true;e.retryAt=Date.now()+30000;e.m=new Map()});return e.p;
}
// Keep the tag-based fallback while offline, but retry when the connection returns.
// Never redraw an active review screen because a background file loaded.
if(typeof window!=='undefined')window.addEventListener?.('online',()=>{
 const failed=Object.keys(FQ).filter(l=>FQ[l].failed);
 if(!failed.length)return;
 Promise.all(failed.map(l=>{delete FQ[l];return fqLoad(l)})).then(()=>{if(failed.some(l=>!FQ[l].failed)&&typeof tab!=='undefined'&&tab==='dict'&&typeof draw==='function')draw()});
});
// Kelimenin sıklık sırası (küçük sayı = sık). Öbeklerde en nadir parça esas alınır; bilinmeyen/yüklenmemiş = 0
function fqRank(l,w){const m=FQ[l]&&FQ[l].m;if(!m||!w||!w.w)return 0;let t=norm(String(w.w).normalize('NFC')).replace(/\([^)]*\)/g,' ').replace(/[.,;:!?"«»„“]+/g,' ').trim().split(/\s+/).filter(Boolean);
 if(t.length>1&&((l==='en'&&t[0]==='to')||(l==='de'&&/^(der|die|das|ein|eine|sich)$/.test(t[0]))))t=t.slice(1);
 let r=0;for(const x of t){const v=m.get(x);if(!v)return 0;if(v>r)r=v}return r}
// Satır küçük resmi: çok anlamlı kelimede, en düşük seviyeli (en az bilinen) anlamın resmi
// Gerçek (Gemini) resim: etiketi "…Guncel" ile biten/içeren ya da uygulamada Gemini ile üretilmiş. Emoji resimler bu sayılmaz.
const picGood=w=>!!(w&&(w.img||(w.imgs&&w.imgs.length))&&(w.ruPilot||/(^|\s)\S*(g[uü]ncel|kaynak::gemini)\S*(\s|$)/i.test(w.tags||'')));
// Resmi çizilmesi gereken anlam indeksleri: resmi hiç olmayanlar, anlam sayısı resim sayısından fazlaysa sondakiler, 🎨 ile işaretlenenler
const imgCount=w=>(w.imgs&&w.imgs.length)||(w.img?1:0);
const imgGaps=w=>{if(!w||w.s==3||w.of||!(w.tr||w.en||w.note))return[];const n=Math.max(1,String(w.tr||w.en||'').split(/\s+\/\s+|\n/).filter(x=>x.trim()).length),c=picGood(w)?imgCount(w):0,out=new Set();const gs=new Set(w.gs||[]);for(let i=c;i<n;i++)if(c||!gs.has(i))out.add(i);(w.rd||[]).forEach(i=>{if(i<n)out.add(i)});lxSfl(w,1).forEach(i=>{if(i<n)out.add(i)});if(lxFl(w,1))for(let i=0;i<n;i++)out.add(i);return[...out].sort((a,b)=>a-b)};
const needsPic=w=>imgGaps(w).length>0;
/* v1265 (S14, Pilot 02.01.2027: "Resimsiz sayısı ile çıkan sonuç tutarsız"): eksik resim kutularının TEK kaynağı. Kart onarımındaki sayı, Gemini paketi ve Sözlükteki Resimsiz / Resimli süzgeci buradan okur.
   Kök kelime → eksik anlam numaraları (0'dan). Anlam kartındaki ya da çekimli biçimdeki kırmızı bayrak kökün kutusuna yazılır. */
function lxGapMap(l){return memo('gapmap'+l,()=>{const W=D.words,p=l+':',RF=new Map(),M=new Map();
 for(const k in W){const w=W[k];if(!w||!k.startsWith(p))continue;if(w.fr&&lxSfl(w,1).length)RF.set(k,new Set([...(RF.get(k)||[]),...w.fr]));if(lxFl(w,1)&&w.of){const q=k.includes('#')?k.split('#')[0]:w.of,s=RF.get(q)||new Set();if(w.sn)s.add(w.sn-1);else s.add(-1);RF.set(q,s)}}
 for(const k in W){const w=W[k];if(!w||!k.startsWith(p)||w.of||typeof lxAutoKnown==='function'&&lxAutoKnown(w))continue;let g=[];try{g=imgGaps(w)}catch(e){}
  if(RF.has(k)){const n=Math.max(1,String(w.tr||w.en||'').split(/\s+\/\s+|\n/).filter(x=>x.trim()).length),s=new Set(g);RF.get(k).forEach(i=>{if(i<0)for(let j=0;j<n;j++)s.add(j);else if(i<n)s.add(i)});g=[...s].sort((a,b)=>a-b)}
  if(g.length)M.set(k,g)}
 return M})}
/* Sözlük satırı resimsiz mi: kök satırda herhangi bir kutusu eksikse; anlam satırında kendi kutusu eksikse; çekimli biçim satırı hiçbir zaman (resmi kökündedir) */
function lxRowGap(w,k){if(!w)return false;const l=w.l||String(k||'').split(':')[0]||lang(),G=lxGapMap(l);if(w.sn&&w.of)return(G.get(w.of)||[]).includes(w.sn-1);if(w.of)return false;return G.has(k||l+':'+String(w.w||'').toLowerCase())}
const wWeakI=w=>{const im=w.imgs&&w.imgs.length>1?w.imgs:null,sl=w.sl;if(!im||!sl)return-1;let bi=-1,bv=99;Object.keys(sl).map(Number).sort((a,b)=>a-b).forEach(i=>{if(i<im.length&&sl[i]<bv){bv=sl[i];bi=i}});return bi},wThumb=w=>{const i=wWeakI(w);return i>=0?w.imgs[i]:w.img};
const wMean=w=>{const i=wWeakI(w),t=String(w.tr||'').split(/\s+\/\s+|\n/).map(x=>x.trim()).filter(Boolean);return i>0&&t[i]?t[i]:''};
const weakSense=w=>{const v=w&&w.sl&&Object.values(w.sl);return!!(v&&v.length>1&&Math.min(...v)<Math.max(...v))};
// v815 öncesi balondan/listeden eklenen kelimede addAt yok: ilk zaman (due) ile sıra (sc.pos) aynı ansa eklenme anıdır
const addT=w=>w.addAt||(w.s==1&&!w.note&&!w.of&&w.sc&&w.sc.pos>17e11&&Math.abs(w.sc.pos-(w.due||0))<1500?w.due:0);
function wAt(w){return Math.max(w.imgAt||0,addT(w),w.amod||0,(w.note&&+w.note.nid)||0,w.at||0)}
const updAt=w=>Math.max(w.imgAt||0,w.amod||0,addT(w));
// v822: son 7 günde resmi gelen (Gemini paketi, resim değişimi) kelimeler; en yenisi üstte
const picNew=w=>(w.imgAt||0)>Date.now()-7*864e5&&(w.imgs&&w.imgs.length?w.imgs:[w.img]).some(x=>x&&(typeof LX_BLANK==='undefined'||x!==LX_BLANK));
function showNewPics(){const f=dfo();DFK.forEach(k=>{if(k!=='sv')f[k]='all'});Object.assign(f,{src:'all',cat:'all',img:'new'});dq='';save();go('dict')}
function showUpd(){const f=dfo();Object.assign(f,{lv:'all',img:'all',src:'all',chk:'upd'});dq='';save();const b=document.getElementById('busy');if(b)b.remove();tab='dict';draw();setTimeout(()=>{const c=[...document.querySelectorAll('.dchips .dch.on')].pop();if(c)c.scrollIntoView({inline:'center',block:'nearest'})},50)}
function whenTxt(t){if(!t)return'';const d=new Date(t),n=new Date(),hm=d.toLocaleTimeString('tr',{hour:'2-digit',minute:'2-digit'});return d.toDateString()===n.toDateString()?'bugün '+hm:d.toLocaleDateString('tr',d.getFullYear()===n.getFullYear()?{day:'2-digit',month:'2-digit'}:{day:'2-digit',month:'2-digit',year:'2-digit'})+' '+hm}
// v921: sözlüğün üstündeki özet satırı (Kart onarımı; v1243'den önce yinelenen ve boş kayıt da) birkaç ayrı tam sözlük taraması ister. Eskiden sözlük her açılışta, liste çizildikten
// 40 ms sonra hepsi birden yapılıyor, tam kaydırmaya başlarken ekran yarım saniyeye yakın donuyordu. Şimdi son bilinen hâl hemen gösterilir; kelimeler değiştiyse
// taramalar kullanıcı ekrana dokunmuyorken, birer birer yapılır ve satır yerinde yenilenir. İlk açılışta (gösterecek eski hâl yokken) eskisi gibi hemen hesaplanır.
const _dxH={};function dxtraHtml(l){return (typeof lxRepairHub==='function'?lxRepairHub(l):lxReplyPanel()+lxAuditPanel()+(bridgePanel()))}
let _dxJob=0;function dxtraSoon(l){const my=++_dxJob,c=_dxH[l],put=()=>{const h=document.getElementById('dxtra');if(!h||tab!=='dict'||lang()!==l)return;const html=dxtraHtml(l);_dxH[l]={v:DV,h:html};if(h.innerHTML!==html)h.innerHTML=html};
 if(c){const h=document.getElementById('dxtra');if(h)h.innerHTML=c.h;if(c.v===DV&&memoC['gapmap'+l]&&memoC['gapmap'+l].v===DV)return}
 /* v923: ilk açılışta da (gösterecek eski hâl yokken) dört tarama tek blok değil, aralıklı; yalnız dokunuş beklemesi yok */
 const steps=[()=>typeof lxFlagCount==='function'&&lxFlagCount(2,l),()=>typeof lxRedSet==='function'&&lxRedSet(l),/* v1265: eksik kutu taraması da boş anda; bitince üst sayaç kesinleşir */()=>{lxGapMap(l);const hs=dhost();if(hs&&hs._all){hs._withImg=dictPicN(l,hs._all);dictCount()}}];
 const run=()=>{if(my!==_dxJob||tab!=='dict'||lang()!==l)return;if(c&&Date.now()-(window.__lt||0)<1200){setTimeout(run,400);return}const s=steps.shift();if(s){try{s()}catch(e){}setTimeout(run,c?60:25);return}put()};setTimeout(run,c?300:40)}
function dictScreen(v){const l=lang(),all=memo('dall'+l,()=>dictAll(l)),roots=memo('droot'+l,()=>all.filter(([k,w])=>!w.of).length),withImg=dictPicN(l,all),f=dfo(),ch=(key,val,lab)=>`<button class="dch ${f[key]==val?'on':''}" onclick="dfSet('${key}','${val}')">${lab}</button>`;
 v.innerHTML=`<div class="phead dhead"><div class="dsearch"><input id="dq" type="search" placeholder="${dqHintText(l)}" value="${esc(dq)}" autocapitalize="off" autocomplete="off" spellcheck="false"><span class="dqlens" aria-hidden="true">${lxIcon('search','solo')}</span><span class="dqhint" aria-hidden="true"><span class="dqrun"><i>${dqHintText(l)}</i></span></span>${lxVoiceOk()?`<button type="button" id="dmic" class="dmic" onclick="lxVoice()" title="Sesli ara" aria-label="Sesli ara">${lxIcon('mic','solo')}</button>`:''}<button type="button" id="dclr" class="dclr" onmousedown="event.preventDefault()" onclick="dqClear()" title="Temizle" aria-label="Aramayı temizle">✕</button></div><div class="dvoice" id="dvoice" hidden></div>
 ${dfBar(f,l)}
 <div class="ddline"><small class="sub dcount" id="dcount"></small><button type="button" class="dtadd" onclick="lxWA.open(dq)">${lxIcon('plus','solo')}<span>Kelime ekle</span></button></div></div>
 <div id="dnet"></div><div id="dxtra"></div>
 <div id="dtop"></div><div class="dlist" id="dlist"></div><div id="dmore"></div><button type="button" id="dstudy" class="dstudy" hidden onclick="dictStudyGo()"><span class="dstudy-ic" aria-hidden="true">${lxIcon('cards','solo')}</span><b>Çalış</b><small id="dstudyn" role="button" tabindex="0" aria-label="Kaç kelimeyle çalışılacağını seç" onclick="event.stopPropagation();dictStudyCount(this)"></small></button><div class="azbar" id="azbar">${lxLang(l).az.split('').map(c=>`<span data-c="${c}">${c}</span>`).join('')}</div><div class="azbub" id="azbub" hidden></div>`;azBind();dqHintFit();
 v._all=all;v._withImg=withImg;v._roots=roots;dictList();if((dq||'').trim().length>=2)setTimeout(dictNet,50);
 dxtraSoon(l);
 const inp=$('#dq');let t;inp.oninput=()=>{if(lxVR)lxVoiceStop();clearTimeout(t);t=setTimeout(()=>{dq=inp.value;window._dnDir=null;dictList();clearTimeout(window._dnT);window._dnT=setTimeout(dictNet,500)},200)}}
// v880: mikrofon arama kutusunun içinde; kutuda yazı varken yerini ✕ alır (görünürlük CSS'te :placeholder-shown ile)
// v882 (Pilot): solda büyüteç; ipucu yazısı kutuya sığmıyorsa sola doğru kesintisiz akar, sığıyorsa durur. Yeni dil: LNAME'e eklenen ad yeter.
function dqHintText(l){const n=typeof LNAME!=='undefined'&&LNAME[l];return`Aradığınız ${n?n+' ':''}kelimeyi veya Türkçe anlamını yazın`}
let dqRO=null;
function dqHintFit(){const h=$('.dsearch .dqhint');if(dqRO){dqRO.disconnect();dqRO=null}if(!h)return;const run=h.firstElementChild,one=run.firstElementChild,fit=()=>{const w=one.offsetWidth,go=w>h.clientWidth+1;h.classList.toggle('go',go);
  if(go&&run.children.length<2)run.append(one.cloneNode(true));else if(!go&&run.children.length>1)run.lastElementChild.remove();if(go){run.style.setProperty('--dqw',w+48+'px');run.style.setProperty('--dqt',Math.round((w+48)/32)+2+'s')}};
 fit();if(window.ResizeObserver){dqRO=new ResizeObserver(fit);dqRO.observe(h);dqRO.observe(one)}}
function dqClear(){const i=$('#dq');if(!i)return;i.value='';i.dispatchEvent(new Event('input'));i.focus()}
function dfSet(k,val){const f=dfo();f[k]=f[k]===val&&k!=='lv'?'all':val;save();draw()}
function dfSort(){const f=dfo(),ks=Object.keys(DSORT);f.sort=ks[(ks.indexOf(f.sort)+1)%ks.length];save();draw()}
// v406: Sözlük araç çubuğu — filtreler alttan açılan sayfada (Uygula/İptal), sıralama açılır menüde. Filtre ölçütleri (D.df: lv, img, src, chk, sort) aynen korunur.
const DFK=['lv','img','kind','flag','chk','sv'];
// v676: sade filtre sayfası — eşit genişlikte ızgara, emoji yok; Kaynak, "zayıf anlam", "gizli karşılık" kaldırıldı (dictMatch'te duruyor, kayıtlı değer açılışta sıfırlanır).
const DFL={lv:{1:'1',2:'2',3:'3',4:'4',k:'Bilinen',ign:'Yok sayılan'},img:{img:'Resimli',no:'Resimsiz',new:'🖼 Son gelen resimler',odd:'Boyutu hatalı'},kind:{word:'Kelime',phrase:'Öbek'},flag:{unchk:'⬜ Kontrol edilmedi',red:'🟥 Resim hatası',yel:'🟨 Metin hatası',star:'⭐ Yıldızlı'},chk:{mis:'Cümlesi eksik',notr:'Anlamı eksik',upd:'Son eklenen / güncellenen',sus:'Askıdaki'},sv:{one:'Anlamlar tek satırda',each:'Her anlam ayrı satır'}};
const DFT={lv:'SEVİYE',img:'RESİM · TÜR',flag:'BAYRAK · YILDIZ',chk:'KONTROL',sv:'GÖRÜNÜM'};
const DFG=[['lv'],['img','kind'],['flag'],['chk'],['sv']];
function dfNorm(f){if(f.src&&f.src!=='all')f.src='all';DFK.forEach(k=>{if(k!=='lv'&&f[k]&&f[k]!=='all'&&!DFL[k][f[k]])f[k]='all'});return f}
const DF_ICO={f:lxIcon('filter','solo'),s:lxIcon('sort','solo'),c:lxIcon('check','solo')};
const dfAct=f=>DFK.filter(k=>k==='lv'?[...(dfLvSet(f)||[])].some(v=>DFL.lv[v]):f[k]&&f[k]!=='all'&&DFL[k][f[k]]);
const dsortName=k=>String(DSORT[k]||DSORT.pos).replace(/^[^\p{L}\p{N}]+/u,'');
function dfBar(f,l){dfNorm(f);const act=dfAct(f),cs=[...(dfCatSet(f)||[])],cn=k=>{const c=dictCats(l).find(x=>x.key===k);return c?c.name:k};
 return`<div class="dtool"><button type="button" class="dtb dtf" onclick="dfSheet()" aria-label="Filtreler">${DF_ICO.f}${act.length+cs.length?`<i class="dtn">${act.length+cs.length}</i>`:''}</button><button type="button" class="dtb dts" onclick="dfMenu(this)" aria-haspopup="menu">${DF_ICO.s}<span>${esc(dsortName(f.sort))}</span></button><button type="button" class="dtb lxdg-open" onclick="lxDepoGor()" aria-label="Sözlük deposunu aç"><span>Depo</span></button><button type="button" class="dselbtn dtb" onclick="dSelStart()" aria-label="Birden fazla kelime seç">${lxIcon('check','solo')}<span>Seç</span></button><button type="button" class="dtb lt-dict" aria-label="Liste görünümü" title="Liste görünümü" onclick="lxTypeOpen('dict')">Aa</button></div>${act.length||cs.length?`<div class="dchips dact">${act.map(k=>k==='lv'?[...dfLvSet(f)].filter(v=>DFL.lv[v]).map(v=>`<button type="button" class="dch on" onclick="dfClearLv('${v}')">${DFL.lv[v]} ✕</button>`).join(''):`<button type="button" class="dch on" onclick="dfClear('${k}')">${DFL[k][f[k]]} ✕</button>`).join('')}${cs.map(k=>`<button type="button" class="dch on" data-v="${esc(k)}" onclick="dfClearCat(this.dataset.v)">${esc(cn(k))} ✕</button>`).join('')}</div>`:''}${(dfLvSet(f)||new Set()).has('ign')?`<div class="dchips">${igChips(l)}</div>`:''}`}
function dfClose(){const d=document.getElementById('dfLayer');if(d)d.remove()}
function dfMenu(btn){dfClose();const r=btn.getBoundingClientRect(),f=dfo(),d=document.createElement('div');d.id='dfLayer';
 d.innerHTML=`<div class="dfx-bg dfx-clear"></div><div class="dfx-menu" role="menu" style="top:${Math.round(r.bottom+6)}px;left:${Math.max(8,Math.round(r.left))}px">${Object.keys(DSORT).map(k=>`<button type="button" role="menuitem" data-k="${k}" class="${f.sort===k?'on':''}"><span>${esc(dsortName(k))}</span>${f.sort===k?DF_ICO.c:''}</button>`).join('')}</div>`;
 document.body.appendChild(d);d.querySelector('.dfx-bg').onclick=dfClose;d.querySelectorAll('.dfx-menu button').forEach(b=>b.onclick=()=>{f.sort=b.dataset.k;save();dfClose();draw()})}
let dfDr=null;
function dfSheet(){dfClose();const f=dfNorm(dfo());dfDr={};DFK.forEach(k=>dfDr[k]=f[k]||'all');dfDr.cat=f.cat||'all';const cats=dictCats(lang()).slice(0,40);const d=document.createElement('div');d.id='dfLayer';
 const chip=(k,v,lab)=>`<button type="button" class="dch" data-k="${k}" data-v="${v}" onclick="dfdSet('${k}','${v}')">${lab}</button>`;
 d.innerHTML=`<div class="dfx-bg"></div><div class="dfx-sheet dfx2" role="dialog" aria-label="Filtreler"><div class="dfx-grip"></div><div class="dfx-hd"><b>${DF_ICO.f} Filtreler</b><button type="button" class="dfx-clr" onclick="dfdClear()">Temizle</button></div><div class="dfx-body">${DFG.map(g=>`<div class="dfx-sec">${DFT[g[0]]}</div><div class="dfx-chips dfx-g-${g[0]}">${(g[0]==='lv'?chip('lv','all','Tümü'):'')+g.map(k=>Object.entries(DFL[k]).map(([v,lab])=>chip(k,v,lab)).join('')).join('')}</div>`).join('')}${cats.length?`<div class="dfx-sec">KONU</div><div class="dfx-chips dfx-g-cat">${cats.map(c=>`<button type="button" class="dch" data-k="cat" data-v="${esc(c.key)}" onclick="dfdSet('cat',this.dataset.v)"><span>${esc(c.name)}</span><small>${c.n.toLocaleString('tr')}</small></button>`).join('')}</div>`:''}</div><div class="dfx-ft"><button type="button" class="dfx-b" onclick="dfClose()">İptal</button><button type="button" class="dfx-b pri" onclick="dfdApply()">Uygula</button></div></div>`;
 document.body.appendChild(d);d.querySelector('.dfx-bg').onclick=dfClose;dfdMark()}
function dfdMark(){document.querySelectorAll('#dfLayer .dfx-chips .dch').forEach(b=>{const k=b.dataset.k,v=b.dataset.v;b.classList.toggle('on',k==='cat'?new Set(String(dfDr.cat||'all').split('|')).has(v):k==='lv'&&v!=='all'?new Set(String(dfDr.lv||'all').split(',')).has(v):dfDr[k]===v)})}
function dfdSet(k,v){if(k==='cat'){const S=new Set(String(dfDr.cat||'all').split('|').filter(x=>x&&x!=='all'));S.has(v)?S.delete(v):S.add(v);dfDr.cat=S.size?[...S].join('|'):'all'}else if(k==='lv'){if(v==='all')dfDr.lv='all';else{const S=new Set(String(dfDr.lv||'all').split(',').filter(x=>x&&x!=='all'));S.has(v)?S.delete(v):S.add(v);dfDr.lv=S.size?[...S].join(','):'all'}}else dfDr[k]=dfDr[k]===v?'all':v;dfdMark()}
function dfdClear(){DFK.forEach(k=>dfDr[k]='all');dfDr.cat='all';dfdMark()}
function dfdApply(){const f=dfo();DFK.forEach(k=>f[k]=dfDr[k]);f.cat=dfDr.cat||'all';save();dfClose();draw()}
function dfClearLv(v){const f=dfo(),S=dfLvSet(f)||new Set();S.delete(v);f.lv=S.size?[...S].join(','):'all';save();draw()}
function dfClear(k){const f=dfo();f[k]='all';save();draw()}
/* v1265 (S14): üst sayaç. "kelime" ve "resimli" kök kelimeyi sayar (anlam kartı ve çekimli biçim ayrı kelime değildir); resimli = bütün resimleri hazır kelime. Resimsiz süzgecinde Kart onarımıyla aynı sayı yazar.
   Eksik kutu taraması (lxGapMap) sözlük açılışını bekletmez: hazır değilse önce resmi olan kelime sayılır, tarama boş anda yapılınca sayı yerinde düzelir (dxtraSoon) */
function dictPicN(l,all){const c=memoC['gapmap'+l];if(c&&c.v===DV)return memo('dimgx'+l,()=>all.filter(([k,w])=>!w.of&&picGood(w)&&!c.r.has(k)).length);return memo('dimg'+l,()=>all.filter(([k,w])=>!w.of&&picGood(w)).length)}
function dictCount(){const host=dhost(),e=document.getElementById('dcount');if(!host||!e||!host._res)return;const f=dfo(),l=lang(),N=n=>(n||0).toLocaleString('tr'),sp=host._sp!=null;let tail=`${N(sp?host._sp:host._roots)} kelime · ${N(host._withImg)} resimli`;
 if(f.img==='no'&&!sp&&typeof lxSlotList==='function')try{const S=lxSlotList(l),pend=S.noSent.length+S.noTr.length;tail=`${N(S.list.length)} resim eksik`+(pend?` · ${N(pend)} kutu metin bekliyor`:'')}catch(e){}
 e.textContent=`${N(host._res.length)} sonuç · ${tail}`}
function dictList(keep){try{senseSyncLazy();lxPicShare()}catch(e){}const l=lang(),f=dfo(),q=norm(dq.trim());const LS=dfLvSet(f),wi=!!(LS&&LS.has('ign')),oi=wi&&LS.size===1,igAll=()=>memo('dign'+l,()=>Object.entries(D.words).filter(([k,w])=>k.startsWith(l+':')&&w.s==3&&!w.of));let all=f.chk==='notr'&&!oi?memo('trg'+l,()=>trGaps(l)):oi?igAll():((document.querySelector('#dlist').parentNode._all)||dictAll(l));if(wi&&!oi)all=all.concat(igAll());
 const host=document.querySelector('#dlist').parentNode,lvOf=dLvOf;
 let res=all.filter(([k,w])=>dictMatch(w,f,k));
 if(!oi&&f.chk!=='notr'){const one=f.sv==='one',par=one?null:new Set(res.filter(([,w])=>w&&w.sn&&w.of).map(([,w])=>w.of));/* v746: "Her anlam ayrı satır": anlam satırları olan kelimenin ana satırı gösterilmez (aynı anlam iki kez çıkmasın) *//* v1265 (S14): ana satır yalnız kendi anlam satırlarından biri listedeyken gizlenir. Eskiden anlam kartı olan her kelimenin ana satırı koşulsuz gizleniyordu: süzgece anlam satırı uymayınca kelime listeden tamamen düşüyordu. Seviye süzgecinde seviye anlamındır (v874), ana satır yine gizli kalır */res=res.filter(([k,w])=>one?!w.sn:!(!w.sn&&!w.of&&(par.has(k)||(LS&&w.spl>1&&conf().senseCards))))}
 if(q){const pre=[],inW=[],inM=[];for(const e of res){const ww=norm(e[1].w);if(ww===q||ww.startsWith(q))pre.push(e);else if(ww.includes(q))inW.push(e);else if(norm((e[1].tr||'')+' '+(e[1].en||'')+(e[1].umean?' '+e[1].umean.filter(x=>!x.no).map(x=>x.t).join(' '):'')).includes(q))inM.push(e)}res=[...pre.sort((a,b)=>a[1].w.length-b[1].w.length||a[1].w.localeCompare(b[1].w)),...inW,...inM]}
 else if(f.img==='new'||f.img==='odd')res.sort((a,b)=>(b[1].imgAt||0)-(a[1].imgAt||0));
 else if(f.chk==='upd')res.sort((a,b)=>updAt(b[1])-updAt(a[1]));
 else if(f.sort==='new')res.sort((a,b)=>wAt(b[1])-wAt(a[1]));
 else if(f.sort==='freq'){if(!fqReady(l))fqLoad(l).then(()=>{if(dfo().sort==='freq')draw()});const rk=new Map(res.map(e=>[e[0],typeof lxImp==='function'?lxImp(e):(fqRank(l,e[1])||1e9)]));res.sort((a,b)=>rk.get(a[0])-rk.get(b[0])||fqOf(b[1])-fqOf(a[1])||a[1].w.localeCompare(b[1].w,l))}
 else if(f.sort==='az')res.sort((a,b)=>a[1].w.localeCompare(b[1].w,l));
 else if(f.sort==='lv'){const o={1:0,2:1,3:2,4:3,k:4};res.sort((a,b)=>o[lvOf(a[1])]-o[lvOf(b[1])]||a[1].w.localeCompare(b[1].w,l))}
 else res.sort((a,b)=>((a[1].note?0:1)-(b[1].note?0:1))||((sc(a[1]).pos||0)-(sc(b[1]).pos||0)));
 host._res=res;host._n=0;host._a=0;/* v1090: düğme liste arkada yenilenince de (keep) güncellenir, kaybolmaz */const dbtn=()=>{{let b=$('#dmisq');if(b)b.remove();const f0=dfo();if(f0.img==='odd'&&window.lxOddOpen&&window._oddDV!==DV){window._oddDV=DV;setTimeout(lxOddOpen,0)}if((f0.chk==='mis'||f0.chk==='notr')&&res.length||f0.img==='no'&&f0.lv!=='ign'&&res.length||f0.img==='odd'&&res.length){b=document.createElement('div');b.id='dmisq';b.style.cssText='display:flex;gap:6px;flex-wrap:wrap;margin:6px 0';b.innerHTML=(f0.chk==='notr'&&f0.lv!=='ign'?'<button class="dch on" onclick="lxTrGapsQueue(this)">✨ '+res.length+' kelimeyi tamamla</button>':f0.chk==='mis'?'<button class="dch on" onclick="misQueue()">✨ '+res.length+' kelimeyi Claude hazırlığına ekle</button>':'')+(f0.img==='no'?'<button class="dch on" onclick="typeof lxSlotExport===\'function\'?lxSlotExport():imgExport()">🖼 Boş resim kutularını Gemini için indir</button>':'')+(f0.img==='odd'&&window.lxResimBoyut?lxResimBoyut.bar(res):'');{const c=$('#dcount'),ln=c.closest('.ddline')||c;/* satırın altına: içine girince sonuç sayısını ve "Kelime ekle"yi sıkıştırıyordu */ln.after(b)}}}};
 dbtn();if(keep){azPos();return}$('#dlist').innerHTML='';window.scrollTo(0,0);azPos();
 host._sp=oi||f.chk==='notr'?all.length:null;dictCount();
 dictStudyBtn();dictRender(0);if(!res.length)$('#dlist').innerHTML=dictEmpty(l,all.length)}
// v1216 (K36): kelime varken boş liste "sözlük silindi" gibi görünmesin: neyin gizlediği ve tek dokunuşla çözümü yazar
function dictEmpty(l,n){const tot=dictAll(l).length,ot=(typeof lxLangs==='function'?lxLangs():[]).filter(x=>x!==l).map(x=>[x,dictAll(x).length]).filter(x=>x[1]);
 if(tot)return `<div class="box lx-dempty"><b>Kelimelerin duruyor: ${tot.toLocaleString('tr')}</b><p>Seçili filtre ya da arama onları gizliyor.</p><button type="button" class="lx-btn lx-btn-primary" onclick="dictShowAll()"><span>Hepsini göster</span></button></div>`;
 if(ot.length)return `<div class="box lx-dempty"><b>${lxLangTr(l)} sözlüğün henüz boş</b><p>Öteki dillerdeki kelimelerin duruyor.</p>${ot.map(([x,c])=>`<button type="button" class="lx-btn lx-btn-secondary" onclick="setAppLang('${x}')"><span>${lxLangTr(x)} · ${c.toLocaleString('tr')} kelime</span></button>`).join('')}</div>`;
 return '<div class="box">Sözlüğün henüz boş. Derste mavi kelimeye dokunup Ekle deyince burada görünür.</div>'}
function dictShowAll(){window._dfT=null;const f=dfo();DFK.forEach(k=>{if(k!=='sv')f[k]='all'});f.cat='all';f.src='all';dq='';save();draw()}
// Sanal liste: DOM'da en fazla ~300 satır tutulur, aşağı/yukarı kaydırdıkça eklenir/çıkarılır (33 bin kelimede akıcı)
function lxDefList(d){return senseList(d).map(x=>x.trim()).map(x=>x==='—'?'':x)}
// v1020 (Pilot 26.12, knock out: "iki anlama da sarı bayrak koydum, birinde gözüküyor"): satırın bayrağı TEK yerden hesaplanır. Anlam satırında (kök#n) bayrak üç yerde durabilir:
// anlam kartının kendisinde, kökün anlam bayrağı listesinde (fr / fy, kelime kartından konan) ya da kökün bütün-kart bayrağında. Eskiden yalnız ilki sayılıyordu.
function lxRowFlag(w){if(!w)return 0;const p=w.sn&&w.of?D.words[w.of]:null,i=w.sn-1,h=f=>lxFl(w,f)||(p?lxSfl(p,f).includes(i)||lxFl(p,f):lxSfl(w,f).length>0),r=h(1),y=h(2);return r&&y?12:r?1:y?2:0}
function rowHtml(k,w){const tr=cleanM(wMean(w))||(w.spl>1&&!w.sn?senseList(w.tr).map(x=>cleanM(x)).join(' / '):cleanM(w.tr))||(w.s==1&&!w.en&&!w.note?'anlamı bekleniyor':''),eng=cleanM(lxEnSplit(w.en,lang())[0]),ms=(()=>{const T=tr&&(lxDictShow('Tr')||!eng),E=eng&&(lxDictShow('En')||!T),a=[T&&['lx-tr',tr],E&&['lx-en',eng]].filter(Boolean);return a.length>1&&lxMeanOrder('dc').find(k=>k!=='syn')==='en'?a.reverse():a})().concat(w.def&&lxDictShow('Def')&&lxDefList(w.def).some(Boolean)?[['lx-def',lxDefList(w.def).filter(Boolean).join(' / ')]]:[]),im=wThumb(w)||w.img||(w.of&&!w.sn&&D.words[w.of]&&D.words[w.of].img),v=lxRowLv(w);return`<div class="drow${window.dSel&&dSel.has(k)?' dsel-on':''}" data-k="${esc(k)}">${im?`<img class="th" data-th="${esc(im)}" alt="">`:`<span class="dimg">${lxIcon('file','solo')}</span>`}<div class="di"><b>${esc(w.w)}</b>${isStar(w)?`<span class="dstar" title="Yıldızlı">${starSvg(true)}</span>`:''}${(fl=>fl===12?[1,2]:fl?[fl]:[])(lxRowFlag(w)).map(fl=>`<span class="dflag f${fl}" title="${fl===1?'Resim hatası':'Metin hatası'}">${lxIcon(fl===1?'flagRed':'flagYellow','lx-fl solo')}</span>`).join('')}${w.susp?' <small title="Lexi modunda askıda">⏸</small>':''}${w.ar?` <small>${esc(w.ar)}</small>`:''}${w.sn&&w.of&&D.words[w.of]?` <small class="dof">· ${w.sn}. anlam</small>`:(w.of||w.lem)&&D.words[w.of||w.lem]?` <small class="dof">→ ${esc(D.words[w.of||w.lem].w)}</small>`:''}${dfo().sort==='freq'?(()=>{const r=fqRank(lang(),w);return r?` <small class="dwhen">📊 #${r.toLocaleString('tr-TR')}</small>`:''})():''}${dfo().chk==='mis'?` <small class="dwhen">🖼 ${(w.imgs||(w.img?[w.img]:[])).length} · 💬 ${sentsOfW(w).length}</small>`:''}${(()=>{const f=dfo(),t=f.img==='new'?w.imgAt:f.chk==='upd'?updAt(w):f.sort==='new'?wAt(w):0;return t?` <small class="dwhen">${f.img==='new'?'🖼 ':f.chk==='upd'?(addT(w)>=t?'➕ ':(w.imgAt||0)>=(w.amod||0)?'🖼 ':'✏️ '):'🕒 '}${whenTxt(t)}</small>`:''})()}${ms.length?ms.map(([c,t])=>`<span class="${c}">${esc(t)}</span>`).join(''):`<span class="lx-en">${w.s==3?'<i>yok sayıldı · dokun, seviye vererek geri ekle</i>':''}</span>`}</div><div class="dact"><span class="lvc ${v.s==2||v.s==3?'':'l'+(v.lv||1)}">${v.s==2?lxIcon('check','solo'):v.s==3?lxIcon('ban','solo'):(v.lv||1)}</span><button class="dsay" aria-label="Seslendir">${lxIcon('speaker','solo')}</button></div></div>`}
const DWIN=300,DSTEP=80;
function dhost(){const l=document.querySelector('#dlist');return l&&l.parentNode}
function dictRender(start){const host=dhost();if(!host||!host._res)return;const res=host._res;start=Math.max(0,Math.min(start,Math.max(0,res.length-1)));host._a=host._n=start;$('#dlist').innerHTML='';dictMore(true);dictWatch()}
// v686: sözlükte süzülen / aranan kelimelerle çalış (LingQ'daki "Yeniden gözden geçirme"): sağ altta düğme; Ayarlar > Sözlük'ten kapatılır (D.dictStudyBtn, varsayılan açık)
const DSTUDY_MAX=500;
function dictStudyN(){const n=+D.dictStudyN;return n>0?n:DSTUDY_MAX}
function dictStudyKeys(){const h=dhost(),res=(h&&h._res)||[],out=[],mx=dictStudyN();for(const[k,w]of res){if(w&&w.s!==3&&mean(w))out.push(k);if(out.length>=mx)break}return out}
function dictStudyBtn(){const b=document.getElementById('dstudy');if(!b)return;const n=D.dictStudyBtn===false?0:dictStudyKeys().length;b.hidden=!n;const s=document.getElementById('dstudyn');if(s)s.textContent=n?n.toLocaleString('tr'):''}
function dSelStudy(){if(!window.dSel||!dSel.size)return;const all=[...dSel],keys=all.filter(k=>{const w=D.words[k];return w&&w.s!==3&&mean(w)});if(!keys.length){toast('Seçilen kelimelerin anlamı yok.');return}dSelEnd();dictStudyGo(keys)}
function dictStudyGo(sel){const keys=sel||dictStudyKeys();if(!keys.length){toast('Çalışılacak kelime yok.');return}const h=dhost(),total=sel?keys.length:((h&&h._res)||[]).length;lessonWordStudy={lesson:{dict:1,n:'Sözlük'},keys,dict:true,from:tab};try{onlyKeys=null}catch(_){}rv=null;document.body.classList.remove('reviewing');tab='study';mode='learn';q=null;draw();scrollTo(0,0);if(total>keys.length)toast('Listenin ilk '+keys.length+' kelimesiyle çalışıyorsun')}
// v651: sözlükte çoklu seçim (☑ Seç ya da kelimeye basılı tut) → seçilenlere kırmızı/sarı bayrak ya da bayrağı kaldır
window.dSel=null;
function dSelStart(k){window.dSel=window.dSel||new Set();if(k)dSel.add(k);dSelBar();document.querySelectorAll('#dlist .drow').forEach(r=>r.classList.toggle('dsel-on',dSel.has(r.dataset.k)))}
function dSelEnd(){window.dSel=null;document.getElementById('dselbar')?.remove();document.querySelectorAll('#dlist .drow.dsel-on').forEach(r=>r.classList.remove('dsel-on'));document.body.classList.remove('dsel-mode')}
function dSelBar(){if(!window.dSel)return;document.body.classList.add('dsel-mode');dSelMark(document.querySelectorAll('#dlist .drow'));let b=document.getElementById('dselbar');if(!b){b=document.createElement('div');b.id='dselbar';b.className='dselbar';document.body.append(b)}
 b.innerHTML=`<b>${dSel.size} kelime seçili</b><div class="dselacts"><button type="button" class="st" ${dSel.size?'':'disabled'} onclick="dSelStudy()">${lxIcon('cards','solo')}<span>Çalış</span></button><button type="button" class="r" ${dSel.size?'':'disabled'} onclick="dSelFlag(1)">${lxIcon('flagRed','lx-fl')}<span>Resim hatası</span></button><button type="button" class="y" ${dSel.size?'':'disabled'} onclick="dSelFlag(2)">${lxIcon('flagYellow','lx-fl')}<span>Metin hatası</span></button><button type="button" ${dSel.size?'':'disabled'} onclick="dSelFlag(0)">Bayrağı kaldır</button><button type="button" class="del" ${dSel.size?'':'disabled'} onclick="dSelDel()">${lxIcon('trash','solo')}<span>Sil</span></button><button type="button" onclick="dSelAll()">Görünenlerin hepsi</button><button type="button" onclick="dSelEnd()">Bitti</button></div>`}
// v672: seçili kelimeleri sözlükten sil (onaylı). Anlam kartları (#n) birlikte gider; bu köke bağlı çekimli biçimlerin bağı çözülür.
function dSelDel(){if(!dSel||!dSel.size)return;const ks=[...dSel].filter(k=>D.words[k]);if(!ks.length)return;
 const names=ks.slice(0,5).map(k=>D.words[k].w||k.slice(3)).join(', ')+(ks.length>5?'…':'');
 if(!confirm(ks.length+' kelime sözlükten silinsin mi?\n'+names+'\nKartıyla birlikte 7 gün çöp kutusunda durur.'))return;
 lxTrash.words(ks);const S=new Set(ks);for(const k of ks){delete D.words[k];for(let i=1;i<=8;i++)delete D.words[k+'#'+i]}
 for(const w of Object.values(D.words))if(w&&w.of&&S.has(w.of))delete w.of;
 try{DV++}catch(_){}save();dSelEnd();toast('🗑 '+ks.length+' kelime silindi');draw()}
// v673: içi tamamen boş kayıtlar (anlam, cümle, kart, resim, tekrar geçmişi yok; yok sayılan/bağlı biçim değil) listede görünmez → lxTidy kendiliğinden siler
function lxEmptyWords(l){const T=v=>String(v==null?'':v).replace(/<[^>]*>/g,'').trim();{const out=[],W=D.words,p=l+':';for(const k in W){const w=W[k];if(w&&w.s!=3&&w.s!=1&&w.s!=2&&!w.lv&&k.startsWith(p)&&!k.includes('#')&&!w.addAt&&!(w.seen&&w.seen.length)&&!w.at&&!w.amod&&!w.of&&!w.sn&&!T(w.tr)&&!T(w.en)&&!w.note&&!T(w.ex)&&!w.img&&!(w.imgs&&w.imgs.length)&&!(w.aiSenses&&w.aiSenses.length)&&!(w.sc&&(w.sc.reps>0||w.sc.t>0)))out.push(k)}return out}}
/* v1243: kendiliğinden çağrılır (lxTidy), soru sormaz; kopyası 7 gün Çöp kutusu'nda */function lxEmptyDrop(ks){if(!ks.length)return 0;
 lxTrash.words(ks);/* v1159 (E10): bilerek silindiği belli olsun, eşitleme geri getirmesin */const S=new Set(ks);for(const k of ks)delete D.words[k];for(const w of Object.values(D.words))if(w&&w.of&&S.has(w.of))delete w.of;return ks.length}
function dSelAll(){const h=dhost();(h&&h._res||[]).forEach(x=>dSel.add(Array.isArray(x)?x[0]:x));dSelStart()}
// v653: bayrak konunca sözlük satırı hemen yenilenir (renkli işaret anında görünür)
window.lxDictRowRefresh=function(keys){try{/* v1020: kök değişince anlam satırları (kök#1…) da yenilenir: yıldız ve anlam bayrağı kökte durur, liste anlam satırlarını gösterir */const all=new Set();(keys||[]).forEach(k=>{all.add(k);const r=String(k).replace(/#\d+$/,'');all.add(r);for(let j=1;j<=12;j++)if(D.words[r+'#'+j])all.add(r+'#'+j)});[...all].forEach(k=>{const r=document.querySelector('#dlist .drow[data-k="'+CSS.escape(k)+'"]'),w=D.words[k];if(!r||!w)return;const t=document.createElement('div');t.innerHTML=rowHtml(k,w);const n=t.firstElementChild;r.replaceWith(n);dictBind([n])})}catch(_){}};
function dSelFlag(f){if(!dSel||!dSel.size)return;let n=0;const ks=[...dSel];dSel.forEach(k=>{const w=D.words[k];if(w){if(f===1||f===2)lxFlPut(w,f,1);else{w.flag=f;if(!f){delete w.fr;delete w.fy}}w.amod=Date.now();n++}});save();setTimeout(()=>lxDictRowRefresh(ks),0);try{DV++}catch(_){}toast(f===1?n+' kelime resim hatası olarak işaretlendi':f===2?n+' kelime metin hatası olarak işaretlendi':f===3?n+' kelime kontrol edildi':n+' kelimenin bayrağı kaldırıldı');dSelEnd()}
function dictBind(rows){if(window.dSel)requestAnimationFrame(()=>dSelMark(rows));rows.forEach(r=>{if(r.dataset.b)return;r.dataset.b=1;let lp=0,lpDone=false;r.addEventListener('pointerdown',()=>{lpDone=false;clearTimeout(lp);lp=setTimeout(()=>{/* v960: basılı tutulan resimse büyüdü; seçme kipi açılmaz */if(document.getElementById('lxPicZoom'))return;lpDone=true;try{navigator.vibrate&&navigator.vibrate(20)}catch(_){}dSelStart(r.dataset.k)},550)});['pointerup','pointercancel','pointerleave'].forEach(ev=>r.addEventListener(ev,()=>clearTimeout(lp)));r.onclick=e=>{if(lpDone){lpDone=false;return}if(window.dSel){e.stopPropagation();const k=r.dataset.k;dSel.has(k)?dSel.delete(k):dSel.add(k);r.classList.toggle('dsel-on',dSel.has(k));dSelBar();return}const w=D.words[r.dataset.k];if(!w)return;if(e.target.closest('.dsay')){e.stopPropagation();speak(w.w,r.dataset.k.slice(0,2));const b=e.target.closest('.dsay');b.classList.add('on');setTimeout(()=>b.classList.remove('on'),600);return}if(e.target.closest('.lvc')){e.stopPropagation();lxLevelPick(r.dataset.k,r);return}const pic=e.target.closest('img.th');if(pic&&pic.naturalWidth){e.stopPropagation();lxListPic(pic);return}lxRowOpen(r.dataset.k)};thumbObs(r.querySelector('img.th'))})}
function dictMore(first){const host=dhost();if(!host||!host._res)return;const res=host._res,a=host._n,b=Math.min(res.length,a+(first?60:DSTEP));if(b<=a){dictFoot();return}
 /* v923: ÖNCE ÖLÇ, SONRA YAZ. Eskiden yeni satırlar eklendikten SONRA üstten atılacak satırların yüksekliği ölçülüyordu; her ölçüm bütün listeyi yeniden yerleştiriyor, bir parti üç kez yerleşim yaptırıyordu (kaydırırken 100–300 ms'lik takılmalar). Üstteki satırların yüksekliği ekleme öncesinde de aynıdır. */
 const list=$('#dlist'),cut=Math.max(0,(b-host._a)-DWIN),kids=cut?[...list.children].slice(0,cut):[],h=kids.reduce((s,e)=>s+e.offsetHeight,0);
 list.insertAdjacentHTML('beforeend',res.slice(a,b).map(([k,w])=>rowHtml(k,w)).join(''));host._n=b;dictBind([...list.children].slice(-(b-a)));
 if(kids.length){kids.forEach(e=>e.remove());host._a+=kids.length;window.scrollBy(0,-h)}dictFoot()}
function dictLess(){const host=dhost();if(!host||!host._res||host._a<=0)return;const res=host._res,b=host._a,a=Math.max(0,b-DSTEP),list=$('#dlist');
 const y0=list.getBoundingClientRect().top;list.insertAdjacentHTML('afterbegin',res.slice(a,b).map(([k,w])=>rowHtml(k,w)).join(''));const added=[...list.children].slice(0,b-a);dictBind(added);host._a=a;
 const h=added.reduce((s,e)=>s+e.offsetHeight,0);window.scrollBy(0,h);
 if(host._n-host._a>DWIN){const cut=host._n-host._a-DWIN;[...list.children].slice(-cut).forEach(e=>e.remove());host._n-=cut}dictFoot()}
function dictFoot(){const host=dhost();if(!host)return;const res=host._res||[],m=$('#dmore'),t=$('#dtop');if(m)m.innerHTML=host._n<res.length?`<div class="sub" style="text-align:center;padding:14px">… ${(res.length-host._n).toLocaleString('tr')} kelime daha</div>`:'';if(t)t.innerHTML=host._a>0?`<div class="sub" style="text-align:center;padding:10px">▲ ${host._a.toLocaleString('tr')} kelime yukarıda</div>`:''}
let dio=null;
function dictWatch(){if(!('IntersectionObserver'in window))return;if(dio)dio.disconnect();dio=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)(e.target.id==='dmore'?dictMore:dictLess)();requestAnimationFrame(dictCheck)},{rootMargin:'700px 0px'});['dmore','dtop'].forEach(id=>{const e=$('#'+id);if(e)dio.observe(e)})}
/* v923: kare başına EN ÇOK BİR parti; gerekirse sonraki karede sürer (eskiden tek karede 5 parti = çeyrek saniyelik donma) */
let _dcRaf=0;function dictCheck(){const host=dhost();if(!host)return;const m=$('#dmore'),t=$('#dtop'),H=innerHeight;let again=false;
 if(m&&host._n<host._res.length&&m.getBoundingClientRect().top<H+700){dictMore();again=true}
 else if(t&&host._a>0&&t.getBoundingClientRect().bottom>-700){dictLess();again=true}
 if(again){cancelAnimationFrame(_dcRaf);_dcRaf=requestAnimationFrame(dictCheck)}}
// Küçük resimler: görününce yüklenir, 120 px önizleme bir kez üretilip saklanır (tam boy resim belleği şişirmez)
const tURL={};let tq=[],tBusy=0,tio=null;
function thumbObs(img){if(!img)return;if(tURL[img.dataset.th]){img.src=tURL[img.dataset.th];return}if(!('IntersectionObserver'in window)){thumbLoad(img);return}
 if(!tio)tio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){tio.unobserve(e.target);thumbLoad(e.target)}}),{rootMargin:'300px 0px'});tio.observe(img)}
function thumbLoad(img){tq.push(img);thumbPump()}
async function thumbPump(){while(tBusy<4&&tq.length){const img=tq.shift();if(!img.isConnected)continue;tBusy++;thumbURL(img.dataset.th).then(u=>{if(u)img.src=u;else img.replaceWith(Object.assign(document.createElement('span'),{className:'dimg',textContent:'📝'}))}).finally(()=>{tBusy--;thumbPump()})}}
// v898 (Pilot): sözlük listesinde RESME dokununca resim orta boy pencerede büyür, yeniden dokununca kapanır (kapatma lingq.js'teki #lxPicZoom); kelimeye dokununca kart açılır
// v919 (Pilot: "açılıp eski haline dönerken takılıyor"): resim, dokunulan küçük resmin yerinden HEMEN büyür (ekrandaki küçük resimle), aslı arkada çözülünce yerine geçer; kapanınca aynı yere küçülür.
// Yalnız transform/opacity oynar. Kapanış başladığı an pencere sayılmaz (id kalkar, dokunma alta geçer), animasyon beklenmez.
window.lxPicFly=function(im,full,w,h,cls){if(document.getElementById('lxPicZoom')||!im||!im.isConnected)return null;w=Math.round(w);h=Math.round(h);const d=document.createElement('div'),still=!d.animate||matchMedia('(prefers-reduced-motion:reduce)').matches;d.id='lxPicZoom';d.className=cls||'';d.innerHTML=`<i class="pzb"></i><div class="pz" style="width:${w}px;height:${h}px"><img alt="" class="pzf"><img alt="" class="pzt"></div>`;
 const box=d.lastChild,bg=d.firstChild,f=box.firstChild,t=box.lastChild;t.src=im.currentSrc||im.src;document.body.append(d);let url='';
 const from=()=>{const a=im.isConnected&&im.getBoundingClientRect();if(!a||!a.width||a.bottom<0||a.top>innerHeight)return null;return`translate(${(a.left+a.width/2-innerWidth/2).toFixed(1)}px,${(a.top+a.height/2-innerHeight/2).toFixed(1)}px) scale(${Math.max(a.width/w,a.height/h).toFixed(3)})`},o=still?null:from();let fly=null;
 if(!still){fly=box.animate([o?{transform:o}:{transform:'scale(.85)',opacity:0},{transform:'none',opacity:1}],{duration:200,easing:'cubic-bezier(.2,.8,.25,1)'});bg.animate([{opacity:0},{opacity:1}],{duration:160})}
 const wait=fly?fly.finished.catch(()=>{}):Promise.resolve();
 (async()=>{try{const b=full?await full():null;if(b)url=URL.createObjectURL(b);f.src=url||t.src;await f.decode();await wait;f.classList.add('on')}catch(_){}})();
 d.remove=()=>{if(d._bye)return;d._bye=1;d.removeAttribute('id');d.classList.add('pz-bye');const end=()=>{Element.prototype.remove.call(d);if(url)URL.revokeObjectURL(url)};if(still)return end();const c=from();bg.animate([{opacity:1},{opacity:0}],{duration:150,fill:'forwards'});const a=box.animate([{transform:'none',opacity:1},c?{transform:c,opacity:1,offset:.85}:{transform:'scale(.9)',opacity:.4,offset:.85},c?{transform:c,opacity:0}:{transform:'scale(.88)',opacity:0}],{duration:170,easing:'cubic-bezier(.4,0,.6,1)',fill:'forwards'});a.onfinish=end;setTimeout(end,400)};
 return d};
function lxListPic(im){if(!im.naturalWidth)return;const r=im.naturalWidth/im.naturalHeight,w=Math.min(innerWidth*.74,340,innerHeight*.5*r),k=im.dataset.th;lxPicFly(im,()=>getImg(k),w,w/r,'pop')}
async function thumbURL(k){if(tURL[k])return tURL[k];try{const db=await idb();let t=await new Promise(ok=>{const r=db.transaction('i').objectStore('i').get('t:'+k);r.onsuccess=()=>ok(r.result);r.onerror=()=>ok()});
 if(!t){const b=await getImg(k);if(!b)return null;try{const bm=await createImageBitmap(b,{resizeWidth:120,resizeQuality:'medium'}),c=document.createElement('canvas');c.width=bm.width;c.height=bm.height;c.getContext('2d').drawImage(bm,0,0);bm.close&&bm.close();t=await new Promise(ok=>c.toBlob(ok,'image/jpeg',.8))}catch(e){t=b}
  if(t&&t!==b)db.transaction('i','readwrite').objectStore('i').put(t,'t:'+k)}
 return tURL[k]=URL.createObjectURL(t)}catch(e){return null}}
// Kelime anahtarı normalleştirme: görünmez karakter, nbsp, HTML, baş/son noktalama, NFC, küçük harf.
function nk(s){return String(s||'').normalize('NFC').replace(/<[^>]*>/g,'').replace(/&nbsp;/gi,' ').replace(/[­​-‏‪-‮⁠-⁤﻿]/g,'').replace(/[\s  - 　]+/g,' ').trim().replace(/^[.,;:!?"“”„«»()\[\]{}*_~\s]+|[.,;:!?"“”„«»()\[\]{}*_~\s]+$/g,'').toLowerCase()}
const wkey=(l,w)=>l+':'+nk(w);
const nkey=k=>k.slice(0,3)+nk(k.slice(3));
function wScore(w){const s=w.sc||{};return(w.note?1000:0)+(w.img?100:0)+(w.s==1?10:0)+(s.reps||0)}
function uniM(a,b){const o=[];for(const p of[a,b].filter(Boolean).join('\n').split(/\n| \/ /)){const t=p.trim();if(t&&!o.some(x=>x.toLowerCase()===t.toLowerCase()))o.push(t)}return o.join(' / ')}
// Legacy alt arrays contain archived notes, not hidden translations. Keep both.
function lxMergeHidden(a,b){
 const hints={},archive=[...(a.mergedNotes||[]),...(b.mergedNotes||[])];
 const split=t=>String(t||'').split(/\s+\/\s+|\n/).map(x=>x.trim()).filter(Boolean);
 const senses=split(uniM(a.tr,b.tr));
 for(const src of [a,b]){
  const tr=split(src.tr);
  for(const [i,v] of Object.entries(src.alt||{})){
   if(v&&typeof v==='object'){archive.push(v);continue}
   const j=senses.findIndex(s=>s.toLowerCase()===tr[i]?.toLowerCase());
   if(j<0||typeof v!=='string')continue;
   const terms=[...(hints[j]||'').split(','),...v.split(',')].map(x=>x.trim()).filter(Boolean);
   if(terms.length)hints[j]=[...new Set(terms)].join(', ')
  }
 }
 if(b.note){const bb={...b};delete bb.mergedNotes;archive.push(bb)}
 if(archive.length)a.mergedNotes=archive;
 if(Object.keys(hints).length)a.alt=hints;else delete a.alt
}
function mergeW(a,b){lxMergeHidden(a,b);const has=x=>x&&x!=='lxslot_bos.png',ai=a.imgs||(a.img?[a.img]:[]),bi=b.imgs||(b.img?[b.img]:[]);/* R36: birleşen kelimede öbür kaydın resmi yalnız cümlesi aynıysa (ya da bu kaydın cümlesi yoksa, cümlesiyle birlikte) alınır; yoksa resim başka cümlenin altına düşerdi */if(!ai.some(has)&&bi.some(has)&&(!a.ex||lxPicSame(a,b))){a.imgs=bi.slice();a.img=bi[0]||'';for(const f of['gs','gsh','rd','oi','imgAt'])if(b[f]!==undefined)a[f]=b[f];else delete a[f]}
 a.tr=uniM(a.tr,b.tr);a.en=uniM(a.en,b.en);for(const f of['ex','extr','ar','pos','hint','deck'])if(!a[f]&&b[f])a[f]=b[f];
 if(b.tags)a.tags=[...new Set(((a.tags||'')+' '+b.tags).split(/\s+/).filter(Boolean))].join(' ');
 const sa=a.sc||{},sb=b.sc||{};if(b.sc&&((sb.ivl||0)>(sa.ivl||0)||(sb.reps||0)>(sa.reps||0)&&!(sa.ivl>0))){a.sc=b.sc;a.due=b.due}
 a.lv=Math.max(a.lv||1,b.lv||1);if(b.s==1||a.s==1)a.s=1;else if(!a.s)a.s=b.s;
 if(b.flag&&!a.flag)a.flag=b.flag;return a}
// Aynı kelimenin farklı anahtarlarla tutulan kayıtlarını bul (anahtar ya da görünen yazım aynı)
// v821: yinelenen taraması ağır; kelime sayısı değişmedikçe sonuç 10 dakika geçerli
let _dupC=null;function lxDups(){const n=Object.keys(D.words).length;if(!_dupC||_dupC.d!==D.words||_dupC.n!==n||Date.now()-_dupC.at>6e5)_dupC={d:D.words,n,at:Date.now(),r:dupGroups()};return _dupC.r}
function dupGroups(){const g={};for(const k in D.words){const w=D.words[k],l=k.slice(0,2),gk=w.of?nkey(k):wkey(l,w.w||k.slice(3));(g[gk]=g[gk]||[]).push(k)}
 return Object.entries(g).filter(([gk,ks])=>ks.length>1||ks[0]!==gk)}
// v997: grubun türü. light = asıl kartın yanında boş kopya; auto = çakışma yok, kendiliğinden birleşir; pick = kayıtların anlamı/resmi/geçmişi farklı, asıl kartı kullanıcı seçer; keep = anlam kartı ya da kök bağı var, dokunulmaz.
function dupKind(gk,ks){const main=D.words[gk],light=k=>{const w=D.words[k];return k!==gk&&!w.note&&!w.img&&!(w.imgs&&w.imgs.length)&&!(w.sc&&(w.sc.reps>0||w.sc.t>0))&&!w.of&&!w.sn&&!w.lem&&!w.flag&&!D.words[k+'#1']&&w.s!=3};
 if(main&&!main.of&&(main.tr||main.note)&&ks.every(k=>k===gk||light(k))&&ks.some(k=>k!==gk))return'light';
 if((D.words[gk]&&!ks.includes(gk))||ks.some(k=>D.words[k].sn||D.words[k].of||D.words[k].lem||(D.words[k].cfx&&!(ks.length==1&&!D.words[gk]))||D.words[k+'#1']))return'keep';
 const group=ks.map(k=>D.words[k]);
 return['tr','en','flag','imgs','img','ex','sc','sl','aiSenses'].some(f=>new Set(group.filter(w=>w[f]).map(w=>JSON.stringify(w[f]))).size>1)?'pick':'auto'}
// pick: {grup anahtarı: asıl kalacak kaydın anahtarı}; only: yalnız bu gruplar (Set). İkisi de yoksa eski davranış: çakışan gruplar korunur.
function dedupWords(pick,only){let merged=0,rekeyed=0,skipped=0;const remap={};
 for(const[gk,ks]of dupGroups()){
  if(only&&!only.has(gk))continue;const kind=dupKind(gk,ks);
  // v674: asıl kart (gk) duruyorken yanında kalmış hafif kopya (notu, resmi, tekrar geçmişi, anlam kartı yok; ör. satır sonunda bölünmüş "hähn-chen") asıl karta katılır: kopya silinir, asıl karta dokunulmaz.
  if(kind==='light'){for(const k of ks)if(k!==gk){delete D.words[k];remap[k]=gk;merged++}continue}
  const chosen=kind==='pick'&&pick&&ks.includes(pick[gk])?pick[gk]:null;
  if(kind==='keep'||kind==='pick'&&!chosen){skipped++;continue}
  ks.sort((x,y)=>wScore(D.words[y])-wScore(D.words[x]));if(chosen){ks.splice(ks.indexOf(chosen),1);ks.unshift(chosen)}const win=D.words[ks[0]];if(win.w)win.w=String(win.w).normalize('NFC').replace(/[\u00AD\u200B-\u200F\u2060\uFEFF]/g,'').replace(/\u00A0/g,' ').trim().replace(/[.,;:!?]+$/,'');
  for(const k of ks.slice(1)){mergeW(win,D.words[k]);merged++}
  for(const k of ks){delete D.words[k];if(k!==gk)remap[k]=gk}
  const ex=D.words[gk];D.words[gk]=ex&&ex!==win?mergeW(win,ex):win;
  for(const k of ks)if(k!==gk&&nkey(k)===k)D.words[k]={w:k.slice(3),s:win.s==3?3:1,lv:1,of:gk};if(ks[0]!==gk)rekeyed++;if(win.s==1&&!win.of&&typeof syncLv=='function')syncLv(win)}
 if(Object.keys(remap).length){for(const w of Object.values(D.words))if(w.of&&remap[w.of])w.of=remap[w.of];
  for(const r of D.revlog||[])if(remap[r.k])r.k=remap[r.k]}
 for(const w of Object.values(D.words))if(w.of&&(!D.words[w.of]||D.words[w.of]===w))delete w.of;
 lemmaIdx=null;return{merged,rekeyed,skipped}}
// v1243 (Pilot 1.1: "birleşmesi gerekiyorsa niye birleştirmiyorsun, Lexora kendisi karar versin"): yinelenen kayıt ve boş kayıt düğmeleri kalktı; Lexora ikisini de boş zamanda kendisi yapar, hiçbir şey sormaz (kılavuz K18).
// Kayıtları farklı olan grupta asıl kart: Anki notu, resmi, tekrarı olan; eşitse anlamı daha dolu olan. Ötekinin anlamı ve geçmişi ona eklenir, kaldırılan kaydın kopyası 7 gün Çöp kutusu'nda durur. 'keep' grubuna (anlam kartı, kök bağı) dokunulmaz.
function dupPlan(l){return lxDups().filter(([g])=>!l||g.startsWith(l+':')).map(([gk,ks])=>({gk,ks,kind:dupKind(gk,ks)})).filter(g=>g.kind!=='keep')}
function lxDupAuto(){_dupC=null;const P=dupPlan();if(!P.length)return 0;const full=w=>String(w.tr||'').length+String(w.ex||'').length/1000,pick={},lose=[];
 for(const g of P){const o=g.ks.slice().sort((x,y)=>wScore(D.words[y])-wScore(D.words[x])||full(D.words[y])-full(D.words[x]));const best=g.kind==='light'?g.gk:o[0];if(g.kind==='pick')pick[g.gk]=best;for(const k of g.ks)if(k!==best)lose.push(k)}
 if(lose.length)lxTrash.words(lose);const r=dedupWords(pick,new Set(P.map(g=>g.gk)));_dupC=null;if(r.rekeyed)_tdFix=1;return r.merged}
// Boş kayıt iki bakışta da (en az 1 dk arayla) boşsa silinir: yeni dokunulmuş, anlamı hâlâ gelmekte olan kelimeye dokunulmaz.
const _tdE=new Map();let _tdAt=0,_tdDV=-1;
function lxTidyEmpty(now){const ls=new Set();for(const k in D.words)ls.add(k.slice(0,2));const cur=new Set(),go=[];for(const l of ls)for(const k of lxEmptyWords(l)){if(D.words[k].prep)continue;cur.add(k);if(!_tdE.has(k))_tdE.set(k,now);else if(now-_tdE.get(k)>=6e4)go.push(k)}
 for(const k of[..._tdE.keys()])if(!cur.has(k)||go.includes(k))_tdE.delete(k);return lxEmptyDrop(go)}
function lxTidyBusy(){return document.hidden||['lesson','vlesson','rev','study','dict','add'].includes(tab)||!!document.querySelector('.rmenu2,.msh,#sh2')||Date.now()-Math.max(window.__lt||0,_warmSc)<15000||!!(window.lxDrvOk&&!lxDrvOk())}
function lxTidy(now=Date.now()){let m=0,e=0;/* yinelenen taraması ağırdır: en çok 10 dakikada bir */if(now-_ddAt>=6e5){_ddAt=now;try{m=lxDupAuto()}catch(x){console.error(x)}}try{e=lxTidyEmpty(now)}catch(x){console.error(x)}if(m||e||_tdFix){_tdFix=0;for(const k in _dxH)delete _dxH[k];save()}return{merged:m,empty:e}}
let _tdFix=0,_ddAt=0;setInterval(()=>{if(!window.booted||typeof D==='undefined'||!D||!D.words||Date.now()-_tdAt<7e4||DV===_tdDV&&!_tdE.size||lxTidyBusy())return;_tdAt=Date.now();lxTidy();_tdDV=DV},5000);

// v997 (Pilot 26.12: "anlamı eksik diye sıraladıklarım tamamlanacaklar arasına girmiyor mu?"): süzgeçteki kelimeler tek tuşla hazırlama sırasına girer.
// Sayfa çevrilince topluca bilinen olanlar sıraya kendiliğinden girmez (kılavuz S8); bu düğme onlara "hazırla" işareti koyar (kartını açmakla aynı), seviyeleri değişmez. Sonra depoya bakılır, kalanı Drive'a gönderilir.
async function lxTrGapsQueue(b){const host=$('#dlist').parentNode,list=(host._res||[]).filter(([,w])=>missingTr(w));if(!list.length)return toast('Anlamı eksik kelime yok');if(b)b.disabled=true;
 try{let add=0;for(const[,w]of list)if(typeof lxAutoKnown==='function'&&lxAutoKnown(w)){w.prep=1;add++}if(add){try{DV++}catch(e){}save()}
  let depo=0;if(window.lxSozluk)for(const[k]of list){try{if(await lxSozluk.fill(k))depo++}catch(e){}}
  const left=list.length-depo;let sent=false,err='';if(left&&window.lxTxt&&lxTxt.send){try{await lxTxt.send(true,true);sent=true;err=(D.txtOut&&D.txtOut.err)||''}catch(e){err=e.message==='GIRIS'?'Google izni gerekli':String(e.message||e)}}
  toast((depo?depo+' kelimenin kartı depodan geldi. ':'')+(left?(err?left+' kelime sıraya alındı ama gönderilemedi: '+err+'.':sent?left+' kelime sıraya alındı; Claude sıradaki çalışmada tamamlayacak.':left+' kelime sıraya alındı. Göndermek için Kart onarımı’nda Drive bağlantısı gerekli.'):''),8000);draw()}
 finally{if(b)b.disabled=false}}

// v1008 (Pilot 26.12, streaming → stream): KENDİ KARTI OLAN BİÇİM = köke 'lem' ile bağlı, kendi anlamı ve kendi resmi / notu / ipucu olan kayıt. Böyle biçimin anlam listesi, resimleri, cümleleri ve 'bu cümlede' iğnesi KENDİSİNİNDİR (kart ve balon aynı listeyi gösterir); seviyesi kökle ortaktır ve tektir (anlam başına seviye yok). Yalnız çevirisi olan biçimde (alleged) liste köktendir.
const lxRich=w=>!!(w&&!w.of&&!w.sn&&w.lem&&w.tr&&(w.note||w.hint||(w.aiSenses&&w.aiSenses.length)||[w.img,...(w.imgs||[])].some(x=>x&&x!=='lxslot_bos.png')));
const lvW=w=>w&&w.of&&D.words[w.of]?D.words[w.of]:w&&w.lem&&D.words[w.lem]&&!D.words[w.lem].of&&D.words[w.lem].s!=3?D.words[w.lem]:w;
/* v1034 (O32): gösterimde geçerli durum; kayıt köke bağlıysa kökten (metin rengi wcls ile aynı kural) */const lxEffS=w=>!w?0:w.s==3?3:((lvW(w)||w).s||0);
// Türkçe fiil kökü: ödemek/ödüyorum → öd, saymak/sayıyor → say
function trVerb(t){let s=null;if(/(mek|mak)$/.test(t))s=t.slice(0,-3);else{const m=t.match(/^(\p{L}+?)[ıiuü]?yor(um|sun|uz|sunuz|lar|du|dum|muş)?$/u);if(m)s=m[1]}if(!s)return null;s=s.replace(/[aeıioöuü]$/,'');return s.length>=2?s:null}
// Bir kerelik: Anki'de ayrı kartı olan çekimli biçimleri (zahle, zahlt → zahlen) köke bağla; kartlar ve tekrarları olduğu gibi kalır, seviye kökten gelir
function linkForms(){let n=0;lemmaIdx=null;for(const[k,w]of Object.entries(D.words)){if(w.of||w.lem||w.nolink||k.startsWith('en:')&&lxIndependentForms.has(k.slice(3))||!(w.s==1||w.s==2)||!(w.tr||w.en))continue;const l=k.slice(0,2),t=k.slice(3);if(/\s/.test(t)||t.length<3)continue;
  for(const x of lemmaCands(t,l)){const bk=l+':'+x,b=D.words[bk];if(!b||bk===k||b.of||b.lem||b.s==3||!(b.tr||b.note))continue;if(l==='de'&&/(en|ern|eln)$/.test(t)&&!/n$/.test(x)&&!/^\p{Lu}/u.test(b.w||''))continue;if(goodLink(w,b)){w.lem=bk;n++;break}}}return n}

// Resim sayısı ile örnek cümle sayısı tutmayan kartlar (Anki'de de cümle resmin altına gelmez)
function sentMiss(w){const n=(w.imgs||(w.img?[w.img]:[])).length;if(n<2||w.of)return false;return sentsOfW(w).length<n}

// Anlam örtüşmesi: türev ile kökün Türkçe ya da İngilizce anlamlarında ortak kök var mı (yanlış bağlamayı önler: letter≠let, news≠new)
/* v1040 (O35): "olarak" Türkçe çeviride çok sık geçer; tek başına bir anlamı seçtirmez (in → "-e uygun olarak" değil). Anlamın tamamı "olarak" ise (as → olarak) aynen geçtiği için yine bulunur. */
const MSTOP=new Set('bir ve ile için olarak olan olmak etmek yapmak gibi çok daha kendi bu şu ya da veya ama değil var yok vermek almak kimse şey birini şeyi kişi the a an to of and or be is are something someone sb sth one'.split(' '));
/* v1088 (kılavuz O50, Pilot 27.12 on → "açık": çeviride "açıklamada" geçiyordu): karşılık çevirideki kelimeyle ancak ÇEKİM EKİ kadar fark ediyorsa eşleşir (hibe ~ hibeleriyle, yardım ~ yardımıyla, kitap ~ kitabı, keşif ~ keşfi).
   Yapım ekiyle türemiş başka kelime eşleşmez (açık ≠ açıklama, gerçek ≠ gerçekleşti, güç ≠ güçlü). Anlam seçen HER yer bunu kullanır: senseOfCtx, lxGlIn, pickPart. */
const LX_TRSFX=/^(?:l[ae]r)?(?:[ıiuü]?[mn](?:[ıiuü]z)?|s?[ıiuü]|l[ae]r[ıi])?(?:n?(?:y?[ıiuüae]|[dt][ae]n?|n?[ıiuü]n|y?l[ae]|[cç][ae]))?(?:ki|[dt][ıiuü]r|y?[dt][ıiuü]|y?m[ıiuü]ş|yken)?(?:l[ae]r)?$/u;
// Mastar karşılık (kolaylaştırmak) çevirideki çekimli fiille (kolaylaştırır, kolaylaştırılmış) fiil ekinden tanınır; kırmak ≠ kırmızı, bulmak ≠ bulgu
const LX_TRVB=/^(?:[dt][ıiuü]|m[ıiuü]ş|m[ae]|[ıiuüae]?r|[ıiuü]?yor|y?[ae]c[ae][kğ]|s[ae]|y?[ıiuü]nc[ae]|y?[ıiuü]p|y?[ae]n|y?[ae]r[ae]k|y?[ae]bil|y?[ae](?:y[ıi]m|l[ıi]m)?$|y?[ıiuü]n(?:[ıiuü]z)?$|$)/u;
// edilgen / ettirgen çatı (yazmak ~ yazıldı) da eşleşir ama ZAYIFTIR (0.5): görünüyorsun → görünmek, görmek değil
const LX_TRVX=/^(?:[ıiuü]?[nl]|[dt][ıiuü]r|t)?(?:[dt][ıiuü]|m[ıiuü]ş|m[ae]|[ıiuüae]?r|[ıiuü]?yor|y?[ae]c[ae][kğ]|s[ae]|y?[ıiuü]nc[ae]|y?[ıiuü]p|y?[ae]n|y?[ae]r[ae]k|y?[ae]bil|y?[ae](?:y[ıi]m|l[ıi]m)?$|y?[ıiuü]n(?:[ıiuü]z)?$|$)/u;
function lxTrFit(a,b){if(a===b)return true;if(b&&/m[ae]k$/.test(a)&&a.length>=6){const s=a.slice(0,-3),V=[s];if(/t$/.test(s))V.push(s.slice(0,-1)+'d');for(const v of V)if(b.startsWith(v)&&LX_TRVB.test(b.slice(v.length)))return true;for(const v of V)if(b.startsWith(v)&&LX_TRVX.test(b.slice(v.length)))return .5;if(/[ae]$/.test(s)&&b.startsWith(s.slice(0,-1))&&/^[ıiuü]yor/.test(b.slice(s.length-1)))return true}if(!a||!b||a.length<3||b.length<a.length-1)return false;const S=[a],sf={p:'b',ç:'c',t:'d',k:'ğ'},z=a[a.length-1];if(sf[z]){S.push(a.slice(0,-1)+sf[z]);if(z==='k'&&a[a.length-2]==='n')S.push(a.slice(0,-1)+'g')}
 if(a.length>=4){const m=/^(.*[^aeıioöuü])([ıiuü])([^aeıioöuü])$/u.exec(a);if(m)S.push(m[1]+m[3])}
 for(let i=0;i<S.length;i++){const s=S[i];if(!b.startsWith(s))continue;const r=b.slice(s.length);if(!r)return true;if(i&&!/^[aeıioöuü]/.test(r))continue;if(LX_TRSFX.test(r))return true}return false}
const _mtM=new Map();function mtoks(s){s=String(s||'');let r=_mtM.get(s);if(r)return r;r=mtoks0(s);if(s.length<400){if(_mtM.size>6000)_mtM.clear();_mtM.set(s,r)}return r}
function mtoks0(s){return new Set((String(s||'').toLocaleLowerCase('tr').replace(/â/g,'a').replace(/î/g,'i').replace(/û/g,'u').replace(/\([^)]*\)/g,' ').match(/[\p{L}]+/gu)||[]).filter(w=>w.length>=2&&!MSTOP.has(w)))}
function mOverlap(a,b){const A=mtoks(a),B=mtoks(b);for(const x of A)for(const y of B){let c=0;while(c<x.length&&c<y.length&&x[c]===y[c])c++;const m=Math.min(x.length,y.length);if(c>=3||(m<=2&&c===m))return true;const vx=trVerb(x);if(vx&&vx===trVerb(y))return true}return false}
function goodLink(form,base){return !!(form&&base)&&(!(form.tr||form.en)||mOverlap(form.tr,base.tr)||mOverlap(form.en,base.en))}
// Bir kerelik: LingQ'dan gelip yanlış köke bağlanmış türevleri çöz
function fixLinks(){let n=0;for(const[k,w]of Object.entries(D.words)){if(!w.of||w.src!=='lingq')continue;const b=D.words[w.of],l=k.slice(0,2),t=k.slice(3);
 const ok=b&&!/\s/.test(t)&&lemmaCands(t,l).map(x=>l+':'+x).includes(w.of)&&goodLink(w,b);if(!ok){delete w.of;n++}}lemmaIdx=null;return n}
// v838: SESLİ ARAMA (sözlük). Mikrofona dokun, kelimeyi söyle: ders dilinde dinler; "Türkçe söyle" ile Türkçe anlamdan arar. Her dil aynı.
const LX_VLANG=lxLangMap('v',{tr:'tr-TR'}),LX_VNAME=lxLangMap('n',{tr:'Türkçe'});
const lxVoiceOk=()=>!!(window.SpeechRecognition||window.webkitSpeechRecognition);let lxVR=null;
function lxVoiceStop(){try{lxVR&&lxVR.abort()}catch(e){}lxVR=null;const b=$('#dvoice'),m=$('#dmic');if(b){b.hidden=true;b.innerHTML=''}if(m)m.classList.remove('on')}
function lxVoice(vl){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return toast('Bu tarayıcı sesli aramayı desteklemiyor.');if(lxVR&&!vl)return lxVoiceStop();try{lxVR&&lxVR.abort()}catch(e){}
 const l=vl||lang(),r=lxVR=new SR(),box=$('#dvoice'),mic=$('#dmic');r.lang=LX_VLANG[l]||l;r.interimResults=true;r.maxAlternatives=1;
 if(mic)mic.classList.add('on');if(box){box.hidden=false;box.innerHTML=`<span class="dvt" id="dvt">Dinliyorum… (${LX_VNAME[l]||l})</span><button type="button" class="chip" onclick="lxVoice('${l==='tr'?lang():'tr'}')">${l==='tr'?(LX_VNAME[lang()]||'Ders dili'):'Türkçe'} söyle</button><button type="button" class="chip" onclick="lxVoiceStop()">Vazgeç</button>`}
 r.onresult=e=>{const x=e.results[e.results.length-1],t=String(x[0].transcript||'').trim().replace(/[.?!…]+$/,'');if($('#dvt'))$('#dvt').textContent=t||'…';if(x.isFinal&&t){const q=l==='de'?t:t.toLocaleLowerCase(l==='tr'?'tr':undefined);lxVR=null;lxVoiceStop();dq=q;window._dnDir=null;const i=$('#dq');if(i){i.value=q;dictList();clearTimeout(window._dnT);window._dnT=setTimeout(dictNet,300)}else draw()}};
 r.onerror=e=>{if(lxVR!==r)return;const c=e&&e.error;lxVoiceStop();if(c!=='aborted')toast(c==='not-allowed'||c==='service-not-allowed'?'Mikrofon izni gerekli: tarayıcı sorduğunda izin ver.':c==='no-speech'?'Ses duyulmadı. Yeniden dene.':c==='network'?'Sesli arama için internet gerekli.':'Sesli arama olmadı. Yeniden dene.')};
 r.onend=()=>{if(lxVR===r)lxVoiceStop()};try{r.start()}catch(e){lxVoiceStop();toast('Sesli arama başlatılamadı.')}}
function unlinkForm(k){const w=D.words[k];if(!w)return;delete w.of;delete w.lem;w.nolink=1;lemmaIdx=null;save();toast('Bağlantı kaldırıldı, ayrı kelime oldu');$('#sh').innerHTML='';draw()}

// ===== v834: KÖK BAĞI DÜZELTME (otomasyon) =====
// Dosya: {format:'lexora-root-fix-v1', ops:[{k:'en:noted', from:'en:not', to:'en:note'}]}  from = dosya hazırlanırkenki bağ ('' = bağsız), to = olması gereken ('' = ayrı kelime).
// Kurallar: bağ o günden beri değişmişse işlem atlanır; elle ayrılmış (nolink===1) kelimeye dokunulmaz; kök var, bağlı değil, yok sayılmamış ve aynı dilde olmalı.
// YALNIZ bağ alanları (of / lem / nolink) değişir: resim, cümle, anlam, not, tekrar geçmişi ve kartın kendisi olduğu gibi kalır.
// Bağsız kelimeye bağ 'lem' olarak kurulur (kelimenin kendi kartı kalır); bağlı kaydın türü (of / lem) korunur. Ayrılan 'of' kaydı seviyesini korur.
// v1232 (K37) TERS BAĞ: {k:'de:katzen', from:'', to:'de:katze', flip:1} = bugün Katze → Katzen bağlı, doğrusu Katzen → Katze. Tek işlemde çevrilir ve bugün GÖRÜNEN seviye (kökten okunur) yeni köke taşınır.
// Eski sürüm bu işlemi uygulamaz ('Kök uygun değil'), bekleyenlerde tutar; yeni sürüm gelince uygulanır (gemdrive.js rootWait).
const LX_ROOT_UNDO='rootFixUndo';
const lxLinkOf=w=>(w&&(w.of||w.lem))||'';
function lxRootCheck(op,kids){const k=op&&op.k,w=k&&Object.hasOwn(D.words,k)?D.words[k]:null;if(!w||typeof k!=='string')return'Kelime yok';if(k.includes('#')||w.sn)return'Anlam kartı';if(w.nolink===1)return'Elle ayrılmış';
 const from=op.from||'',to=op.to||'';if(typeof from!=='string'||typeof to!=='string')return'Biçim hatalı';if(lxLinkOf(w)!==from)return'Bağ değişmiş';if(op.gone&&Object.hasOwn(D.words,from))return'Kök duruyor';/* gone: yalnız bağlandığı kayıt gerçekten yoksa uygulanır */if(to===from)return'Değişiklik yok';
 if(op.flip){const r=to&&Object.hasOwn(D.words,to)?D.words[to]:null;if(!r||to===k)return'Kök yok';if(from||lxLinkOf(r)!==k)return'Bağ değişmiş';if(r.nolink===1)return'Elle ayrılmış';if(to.includes('#')||r.sn||r.s==3||w.s!=1&&w.s!=2)return'Çevrilemez';if(to.split(':')[0]!==k.split(':')[0])return'Dil farklı';if(kids&&kids.n(k)>1)return'Başka kelimelerin kökü';return''}
 if(to){const r=Object.hasOwn(D.words,to)?D.words[to]:null;if(!r||to===k)return'Kök yok';if(to.includes('#')||r.sn||r.of||r.lem||r.s==3)return'Kök uygun değil';if(to.split(':')[0]!==k.split(':')[0])return'Dil farklı';if(lxLinkOf(r)===k)return'Döngü';if(kids&&kids.has(k))return'Başka kelimelerin kökü'}
 return''}
function lxRootApplyOne(op){const w=D.words[op.k],to=op.to||'',was=w.of?'of':w.lem?'lem':'',snap={of:w.of,lem:w.lem,nolink:w.nolink,to};
 if(!to){delete w.of;delete w.lem;w.nolink=2;/* 2 = denetimle ayrıldı (1 = kullanıcı ayırdı) */if(was==='of'&&w.s==1&&(w.lv||1)>1){try{setLevel(w,w.lv)}catch(e){}}}
 else if(was==='of')w.of=to;else{w.lem=to;delete w.of;if(w.nolink===2)delete w.nolink}
 w.amod=Date.now();return snap}
// v1232: ters bağı çevirir. Yeni kökün çalışma alanları geri alma için saklanır; biçimin kendi kartı, seviyesi ve tekrarı olduğu gibi kalır.
const LX_FLIP_ST=['s','lv','sl','sc','stAt','addAt','susp','prep'],lxFlipSig=w=>[w.s,w.stAt||0,(w.sc&&w.sc.lr)||0,(w.sc&&w.sc.reps)||0].join('|');
function lxRootFlip(op){const w=D.words[op.k],r=D.words[op.to],was=!!r.of,st={};for(const f of LX_FLIP_ST)if(r[f]!==undefined)st[f]=JSON.parse(JSON.stringify(r[f]));
 const root={of:r.of,lem:r.lem,nolink:r.nolink,to:'',st},form={of:w.of,lem:w.lem,nolink:w.nolink,to:op.to},lv=w.s==2?5:(w.lv||1),own=r.s==2?5:(r.lv||1);
 delete r.of;delete r.lem;r.nolink=2;
 if(was||own!==lv){setLevel(r,lv);if(st.addAt!==undefined)r.addAt=st.addAt;else if(w.addAt!==undefined)r.addAt=w.addAt;else delete r.addAt}
 // anlam seviyeleri: bağlıyken yalnız kökünki görünüyordu; anlamlar birebir aynıysa kökünki geçer, değilse kelimenin seviyesi okunur
 if(w.sl&&w.tr===r.tr)r.sl=JSON.parse(JSON.stringify(w.sl));else delete r.sl;
 if(was&&!r.note&&!r.hint&&!r.img)r.prep=1;/* hazır kartı sözlük deposundan gelsin */
 w.lem=op.to;delete w.of;if(w.nolink===2)delete w.nolink;r.amod=w.amod=Date.now();root.sig=lxFlipSig(r);return{root,form}}
async function lxRootUndoGet(){const db=await dataDb();return new Promise((ok,no)=>{const t=db.transaction('kv','readonly'),r=t.objectStore('kv').get(LX_ROOT_UNDO);r.onsuccess=()=>ok(r.result||null);r.onerror=()=>no(r.error)})}
// Çağıran lxRepairGuard içinde olmalı. Döner: {done, skip:{neden:sayı}}
async function lxRootApply(ops){const sum={done:0,skip:{}},list=Array.isArray(ops)?ops:[];if(!list.length)return sum;
 if(saving&&typeof lxSaveWait==='function')await lxSaveWait();if(noSave||saving||window.lexoraRestoreStale?.())throw Error('Kayıt meşgul. Tekrar dene.');
 // v836: kelimenin kendi anlam kartları (geht#1, geht#2) onu "başka kelimelerin kökü" yapmaz; bağı değişince eski kök serbest kalır (sayım canlı)
 const cnt=new Map(),kids={has:k=>(cnt.get(k)||0)>0,n:k=>cnt.get(k)||0},put=(x,n)=>{if(x)cnt.set(x,(cnt.get(x)||0)+n)};for(const k in D.words){const w=D.words[k];if(k.includes('#')||w&&w.sn)continue;put(lxLinkOf(w),1)}
 const before={},seen=new Set();let wait=[];sum.wait=[];
 for(const op of list){const k=op&&op.k;if(seen.has(k)){sum.skip['Yinelenen']=(sum.skip['Yinelenen']||0)+1;continue}seen.add(k);wait.push(op)}
 // sıra önemsiz: önce ayrılması gereken kök ayrılınca bekleyenler yeniden denenir
 for(let go=true;go&&wait.length;){go=false;const rest=[];for(const op of wait){const w=D.words[op.k];if(w&&lxLinkOf(w)===(op.to||'')&&op.from!==(op.to||'')){sum.skip['Zaten doğru']=(sum.skip['Zaten doğru']||0)+1;continue}
   if(lxRootCheck(op,kids)){rest.push(op);continue}if(op.flip){const f=lxRootFlip(op);before[op.to]=f.root;before[op.k]=f.form;put(op.k,-1);put(op.to,1);sum.done++;go=true;continue}put(op.from,-1);before[op.k]=lxRootApplyOne(op);put(op.to,1);sum.done++;go=true}wait=rest}
 for(const op of wait){const why=lxRootCheck(op,kids);sum.skip[why]=(sum.skip[why]||0)+1;if(/^(Başka kelimelerin kökü|Kök uygun değil|Kök yok)$/.test(why))sum.wait.push(op)}
 if(!sum.done)return sum;
 const u=await lxRootUndoGet().catch(()=>null),all={...((u&&u.map)||{})};for(const k in before)if(!all[k])all[k]=before[k];else{all[k].to=before[k].to;if(before[k].st&&!all[k].st){all[k].st=before[k].st;all[k].sig=before[k].sig}}// ilk hâl korunur
 lemmaIdx=null;clearTimeout(saveT);saving=true;try{await restoreKv(s=>{s.put({...D},'D');s.put({at:Date.now(),map:all},LX_ROOT_UNDO)})}finally{saving=false}
 DV++;save();return sum}
// Geri alma: yalnız bağı hâlâ bizim kurduğumuz hâlde duran kelimeler eski bağına döner
async function lxRootUndo(){const u=await lxRootUndoGet().catch(()=>null);if(!u||!u.map)return 0;let n=0;
 for(const [k,b] of Object.entries(u.map)){const w=D.words[k];if(!w||lxLinkOf(w)!==(b.to||'')||w.nolink===1)continue;delete w.of;delete w.lem;delete w.nolink;if(b.of)w.of=b.of;if(b.lem)w.lem=b.lem;if(b.nolink)w.nolink=b.nolink;if(b.st&&lxFlipSig(w)===b.sig){/* çevirmeden sonra çalışılmadıysa seviye de eski hâline döner */for(const f of LX_FLIP_ST)if(b.st[f]!==undefined)w[f]=b.st[f];else delete w[f];w.stAt=Date.now()}w.amod=Date.now();n++}
 lemmaIdx=null;clearTimeout(saveT);saving=true;try{await restoreKv(s=>{s.put({...D},'D');s.delete(LX_ROOT_UNDO)})}finally{saving=false}DV++;save();return n}
// Denetime giden güncel bağ listesi: tek kelimelik, anlam kartı olmayan kayıtlar. [anahtar, bağ, tür(0 yok,1 of,2 lem), nolink, s, kendi içeriği var mı, kök biçim, tür]
function lxRootList(){const rows=[];for(const [k,w] of Object.entries(D.words)){if(!w||k.includes('#')||w.sn)continue;const i=k.indexOf(':');if(i<0||/\s/.test(k.slice(i+1)))continue;
  rows.push([k,lxLinkOf(w),w.of?1:w.lem?2:0,w.nolink||0,w.s||0,(w.note||w.img||(w.imgs&&w.imgs.length)||w.cfx)?1:0,w.w||'',String(w.pos||'').slice(0,24),String(w.tr||'').slice(0,60)])}
 return{format:'lexora-roots-v1',appv:typeof APPV!=='undefined'?APPV:0,at:Date.now(),rows}}

// Sağdaki A–Z hızlı kaydırma: harfe dokun ya da parmağını sürükle
const fold=x=>String(x||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
let azPend=null;
function azJump(c){azPend=c;requestAnimationFrame(()=>{if(!azPend)return;const c2=azPend;azPend=null;azDo(c2)})}
function azDo(c){const f=dfo();if(f.sort!=='az'&&!dq.trim()){f.sort='az';save();draw()}const host=dhost();if(!host||!host._res||!host._res.length)return;const res=host._res,lc=c.toLowerCase();
 let i=res.findIndex(([k,w])=>fold(w.w)[0]>=lc);if(i<0)i=res.length-1;dictRender(i);const list=$('#dlist'),hh=(document.querySelector('.dhead')||{}).offsetHeight||0;window.scrollTo(0,list.getBoundingClientRect().top+window.scrollY-hh-4);requestAnimationFrame(dictCheck)}
/* v969: açılışta $ henüz tanımlı olmadan çağrılabilir (ekran döndürme) */function azPos(){const q=s=>document.querySelector(s),bar=q('#azbar'),h=q('.dhead');if(!bar||!h)return;const hb=h.getBoundingClientRect().bottom,dl=q('#dlist'),lt=dl?dl.getBoundingClientRect().top:0;bar.style.top=Math.max(120,Math.round(Math.max(hb,lt))+6)+'px'}
// v735: liste yukarı kayınca harf şeridi de onunla yukarı çıkar (üstteki düğmelerin üstüne binmez)
addEventListener('scroll',()=>{if(typeof tab!=='undefined'&&tab==='dict'){cancelAnimationFrame(azPos._f);azPos._f=requestAnimationFrame(azPos)}},{passive:true});
addEventListener('resize',azPos);
function azBind(){const bar=$('#azbar'),bub=$('#azbub');if(!bar)return;azPos();try{['.dhead','#dnet','#dxtra','#dtop'].forEach(q=>{const h=document.querySelector(q);if(h&&!h._ro){h._ro=new ResizeObserver(azPos);h._ro.observe(h)}})}catch(e){}let last='';
 const at=(x,y)=>{const e=document.elementFromPoint(x,y);return e&&e.dataset&&e.dataset.c};
 let tm=null;const go=(c,now)=>{if(!c)return;if(c!==last){last=c;bub.textContent=c;bub.hidden=false;clearTimeout(tm);tm=setTimeout(()=>azJump(c),110)}if(now){clearTimeout(tm);azJump(c)}};
 bar.addEventListener('touchstart',e=>{e.preventDefault();last='';const t=e.touches[0];go(at(t.clientX,t.clientY))},{passive:false});
 bar.addEventListener('touchmove',e=>{e.preventDefault();const t=e.touches[0];go(at(t.clientX,t.clientY))},{passive:false});
 bar.addEventListener('touchend',()=>{if(last)go(last,true);setTimeout(()=>{bub.hidden=true},350);last=''});
 bar.addEventListener('mousedown',e=>{last='';go(e.target.dataset.c,true);setTimeout(()=>{bub.hidden=true},600)})}

// Pencere kapanınca listeyi baştan kurmadan yalnız görünen satırları güncelle (kaydırma yeri korunur)
function rowHtmlParts(w){const v=lxRowLv(w);return{lv:`<span class="lvc ${v.s==2||v.s==3?'':'l'+(v.lv||1)}">${v.s==2?lxIcon('check','solo'):v.s==3?lxIcon('ban','solo'):(v.lv||1)}</span>`,m:esc(cleanM(w.tr)||cleanM(w.en)||(w.s==1?'anlamı bekleniyor':''))}}
function dictRefreshRows(only){const host=dhost();let gone=0;document.querySelectorAll('#dlist .drow').forEach(r=>{const k=r.dataset.k,w=D.words[k];if(only&&!only(k))return;
 if(!w||!dictMatch(w)){r.style.transition='opacity .25s,max-height .3s';r.style.opacity='0';r.style.maxHeight=r.offsetHeight+'px';requestAnimationFrame(()=>{r.style.maxHeight='0px'});setTimeout(()=>r.remove(),300);
  if(host&&host._res){const i=host._res.findIndex(e=>e[0]===k);if(i>=0){(window.dGone=window.dGone||{})[k]=[i,host._res[i]];host._res.splice(i,1);if(i<host._n)host._n--;if(i<host._a)host._a--}}gone++;return}
 const p=rowHtmlParts(w),lc=r.querySelector('.lvc'),sp=r.querySelector('.di span');if(lc)lc.outerHTML=p.lv;if(sp&&sp.innerHTML!==p.m)sp.innerHTML=p.m});
 /* v1064: aramada üstteki "Kartın" satırı da aynı seviyeyi gösterir */document.querySelectorAll('#dnet .dnown .drow').forEach(r=>{const w=D.words[r.dataset.k];if(!w||only&&!only(r.dataset.k))return;const p=rowHtmlParts(w),lc=r.querySelector('.lvc'),sp=r.querySelector('.di span');if(lc)lc.outerHTML=p.lv;if(sp&&sp.innerHTML!==p.m)sp.innerHTML=p.m});
 if(gone&&host){const c=$('#dcount');if(c)c.textContent=c.textContent.replace(/^[\d.]+ sonuç/,host._res.length.toLocaleString('tr')+' sonuç');dictFoot()}}

/* v874 (Pilot): süzgeç, satırda görünen seviyeyle aynı kaynağı kullanır (lxRowLv). Eskiden anlam kartı (kelime#n) ANA kelimenin seviyesiyle süzülüyordu → bilinen bir anlam 1–4 süzgecinde çıkıyordu */function dLvOf(w0){const w=typeof lxRowLv==='function'?lxRowLv(w0):lvW(w0);return w.s==2?'k':String(Math.min(4,w.lv||1))}
const altMiss=w=>!!w&&w.s==1&&!w.of&&!w.sn&&!w.altk&&senseList(w.tr).length>=2;
function dictMatch(w,f,k){f=f||dfo();/* v1265 (S14): anlam satırı, kökte tutulan bilgiyi (resim tarihi, cümle eksiği) kökünden okur */const P=w&&w.sn&&w.of?D.words[w.of]:null;if(f.kind==='word'||f.kind==='phrase'){if((f.kind==='phrase')!==/\s/.test(String(w.w||'').trim()))return false}const LS=dfLvSet(f),wi=!!(LS&&LS.has('ign'));if(w.s==3)return wi&&(!f.ig||f.ig==='all'||igKind(w)===f.ig)&&(f.src==='all'||(f.src==='anki'?!!w.note:/lingq/.test(w.src||'')||w.deck==='LingQ'));if(wi&&LS.size===1)return false;return (!LS||LS.has(dLvOf(w)))&&(f.img==='all'||(f.img==='img'?picGood(w)&&!lxRowGap(w,k):f.img==='new'?picNew(w)||!!(P&&picNew(P)&&(w.img||w.imgs&&w.imgs.some(Boolean))):f.img==='odd'?!!(window.lxResimBoyut&&lxResimBoyut.bad(w).length):lxRowGap(w,k)))&&(f.src==='all'||(f.src==='anki'?!!w.note:(w.src==='lingq'||w.deck==='LingQ')))&&(f.chk!=='mis'||sentMiss(w)||!!(P&&sentMiss(P)))&&(f.chk!=='upd'||updAt(w)>0)&&(f.chk!=='weak'||weakSense(w))&&(f.chk!=='sus'||!!w.susp||!w.of&&(rk=>[1,2,3,4,5,6].some(i=>{const c=D.words[rk+'#'+i];return!!(c&&c.of===rk&&c.susp)}))(k||(w.l||lang())+':'+String(w.w||'').toLowerCase()))&&(f.chk!=='notr'||missingTr(w))&&(f.chk!=='noalt'||altMiss(w))&&lxFlagMatch(w,f.flag)&&(!f.cat||f.cat==='all'||(CS=>lxCatOf(w).some(k=>CS.has(k)))(dfCatSet(f)))}
// v652: bayrak süzgeci (🟩 kontrol edildi / ⬜ edilmedi / 🟥 / 🟨); kelimenin kendisinde ya da anlam kartında
function lxFlagMatch(w,fl){if(fl==='star')return isStar(w);
 if(!fl||fl==='all')return true;
 const v={red:1,yel:2,grn:3}[fl];
 if(w.sn)return fl==='unchk'?w.flag!==3:v<3?(z=>z===v||z===12)(lxRowFlag(w)):w.flag===v;
 const k=(w.l||lang())+':'+String(w.w||'').toLowerCase();
 let count=0,all=true,hit=lxFl(w,v)||v<3&&lxSfl(w,v).length>0,issue=lxFl(w,1)||lxFl(w,2);
 for(let j=1;j<=12;j++){const c=D.words[k+'#'+j];if(c&&c.of===k){count++;if(c.flag!==3)all=false;if(lxFl(c,v))hit=true;if(lxFl(c,1)||lxFl(c,2))issue=true}}
 const checked=!issue&&(w.flag===3||count>0&&all&&count>=senseList(w.tr).length);
 return fl==='unchk'?!checked:fl==='grn'?checked:hit
}

// Yok sayılanları türüne göre ayıkla
const IG_REAL=new Set("alderman badger bale bloodshed bowler cant catheterization chary citations colt crowning defectors dolly elan err felling glazier grove hammy hurly lancet lancing laugher nonfictional parsec planer plait pong possum privet proctor puss regent relitigating reprints rial rover shoo spinel timewise toed tory tuff yuck yum nighter dotterel kea daemon finders insta mod prof ping slowmo writership superthin semiserious unboil undersleep nilly hench bossa doobly gooning".split(' '));
const IG_INT=/^(a+|aa+h+|ah+|o+h+|u+h+|h+m+|m+|e+r+m*|ha(ha)+|w+o+a*h*|y+a+y*|g+r+|s+h+|p+s+t+|b+z+|o+k+a+y+|oo+.*|wh+o+.*|ug+h+|ur+g+h+)$/;
function igKind(w){const t=(w.w||'').toLowerCase();if(IG_REAL.has(t))return'real';const m=t.match(/^(.+?)['’]s$/);if(m)return'poss';
 if(!/\p{L}/u.test(t)||t.length<=1)return'junk';if(IG_INT.test(t)||/(.)\1\1/.test(t))return'int';if(/[^a-z'’\- ]/.test(t))return'for';if(/^[^aeiouy]{2,5}$/.test(t))return'abbr';return'name'}
const IG_LAB={all:'Tümü',real:'📖 Gerçek kelime',poss:"’s iyelik",name:'👤 Ad/yer/marka',abbr:'🔤 Kısaltma',int:'💬 Ünlem',for:'🌐 Yabancı',junk:'✳️ Diğer'};
function igChips(l){const f=dfo(),c={all:0};for(const[kk,w]of Object.entries(D.words))if(kk.startsWith(l+':')&&w.s==3&&!w.of){c.all++;const k=igKind(w);c[k]=(c[k]||0)+1}
 return Object.keys(IG_LAB).filter(k=>c[k]).map(k=>`<button class="dch ${(f.ig||'all')===k?'on':''}" onclick="dfo().ig='${k}';save();draw()">${IG_LAB[k]} ${c[k]}</button>`).join('')+((f.ig==='real'&&c.real)?`<button class="dch" onclick="igRestore('real')">↩ Hepsini geri ekle</button>`:'')}
// Gerçek kelimeleri yok sayılandan çıkar (mavi/yeni olur); iyelik hâlindekileri kökün durumuna bağla
function igRestore(kind){let n=0;for(const[k,w]of Object.entries(D.words)){if(w.s!=3||igKind(w)!==kind)continue;if(w.tr||w.note){w.s=1;w.lv=1}else delete D.words[k];n++}save();toast(`↩ ${n} kelime geri eklendi (mavi/yeni)`);draw()}
function fixPossIgnored(){let n=0;for(const[k,w]of Object.entries(D.words)){if(w.s!=3)continue;const m=k.match(/^(..:)(.+?)['’]s$/);if(!m)continue;const b=D.words[m[1]+m[2]];if(!b||b.s==3||b.s==0)continue;
 if(b.s==2){w.s=2}else{w.s=1;w.of=m[1]+m[2]}n++}return n}

function misQueue(){const f=dfo(),l=lang();let n=0;Object.entries(D.words).forEach(([k,w])=>{if(k.startsWith(l+":")&&w.s==1&&dictMatch(w,f)){w.prep=1;w.misq=1;delete w.noprep;n++}});save();toast&&toast(n+' kelime hazırlığa eklendi');draw()}

// Resimsiz kelimeleri Gemini için dışa aktar: anlam başına 1 satır, 4'lü ızgara partileri
function imgItems(){const f=dfo(),l=lang(),out=[];Object.entries(D.words).forEach(([k,w])=>{if(!k.startsWith(l+':')||!dictMatch(w,f))return;const gaps=imgGaps(w);if(!gaps.length)return;const ms=String(w.tr||w.en||'').split(/\s+\/\s+|\n/).map(x=>cleanM(x)).filter(Boolean),ss=(typeof sentsOfW==='function'?sentsOfW(w):[]).map(x=>String(x.s||'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim()),part=ms.length>1;gaps.forEach(i=>out.push({w:w.w,m:ms[i]||ms[0]||'',s:ss[i]||ss[0]||'',n:part?`${i+1}/${ms.length}. anlam`:'',redo:(w.rd||[]).includes(i)&&imgCount(w)>i,others:part?ms.filter((_,j)=>!gaps.includes(j)).join(' / '):''}))});return out}
function imgExport(custom){const it=custom||imgItems(),n=it.length,sz=+(D.igSz||20),parts=Math.max(1,Math.ceil(n/sz)),cur=Math.min(+(D.igPart||0),parts-1);
 const sl=it.slice(cur*sz,cur*sz+sz),hdr='Aşağıdaki her satır için ayrı bir resim üret (satırda anlam numarası varsa yalnızca o anlamı çiz, kelimenin başka anlamlarını karıştırma). 4 resim = 1 adet 2x2 ızgara (her ızgara tek görsel), düz beyaz zemin, yazı/etiket YOK, tutarlı çizgi film stili, her anlam için tek bir net sahne. Her ızgaranın hangi numaralara ait olduğunu belirt.\n\n',txt=hdr+sl.map((x,i)=>`${i+1}. ${x.w}${x.n?' ['+x.n+(x.redo?', YENİDEN ÇİZ':'')+']':x.redo?' [YENİDEN ÇİZ]':''} — ${x.m}${x.s?' — Cümle: '+x.s:''}${x.others?' (diğer anlamların resmi hazır: '+x.others+'; yalnızca bu anlamı çiz)':''}`).join('\n');
 const m=document.createElement('div');m.id='igx';m.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.45);display:flex;align-items:flex-end';m.innerHTML=`<div class="box" style="width:100%;max-height:86vh;overflow:auto;border-radius:22px 22px 0 0;margin:0"><b>🖼 Gemini için resimsiz kelimeler</b><small class="sub" style="display:block;margin:4px 0 8px">${n} anlam · ${parts} parti · bu partide ${sl.length}</small><div class="row"><select id="igs">${[10,20,40].map(x=>`<option value="${x}" ${x==sz?'selected':''}>${x}'lik parti</option>`).join('')}</select><select id="igp">${Array.from({length:parts},(_,i)=>`<option value="${i}" ${i==cur?'selected':''}>Parti ${i+1}</option>`).join('')}</select></div><textarea id="igt" rows="9" style="width:100%;margin:8px 0" readonly>${esc(txt)}</textarea><div class="row"><button class="bpgo" id="igc">📋 Kopyala</button><button id="igd">⬇️ .txt</button><button id="iga">📦 .apkg</button><button id="igx2">Kapat</button></div></div>`;document.body.append(m);
 if(custom)$('#iga').hidden=true;
 $('#igs').onchange=e=>{D.igSz=+e.target.value;D.igPart=0;save();m.remove();imgExport(custom)};$('#igp').onchange=e=>{D.igPart=+e.target.value;save();m.remove();imgExport(custom)};
 $('#igc').onclick=async()=>{try{await navigator.clipboard.writeText(txt);toast('Kopyalandı. Gemini\'ye yapıştır.')}catch(e){$('#igt').select();toast('Metni elle kopyala')}};
 $('#igd').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain'}));a.download=`resimsiz-${lang()}-parti${cur+1}.txt`;a.click()};$('#iga').onclick=()=>{toast('.apkg hazırlanıyor…');doExport(false,'@noimg:'+lang())};$('#igx2').onclick=()=>m.remove()}

/* v231: sözlükte seviye rozetine dokununca hızlı seviye seçici */
function lxLevelHtml(w){const cur=w.s==3?0:w.s==2?5:(w.lv||1);return[[1,'1'],[2,'2'],[3,'3'],[4,'4'],[5,lxIcon('check','solo')],[0,lxIcon('ban','solo')]].map(([n,t])=>`<button type="button" class="lxl l${n}${cur===n?' on':''}" data-l="${n}" aria-label="${n===5?'Bilinen':n===0?'Yok say':'Seviye '+n}">${t}</button>`).join('')}
// v746: TEK KURAL — anlam satırı (w.sn + w.of) kendi anlamının seviyesini gösterir ve değiştirir (karttaki anlam seviyesiyle aynı kayıt: ana kelimenin sl'i + anlam kartı);
// ana satır kelimenin seviyesini gösterir, değiştirilince bütün anlamlar o seviyeye alınır.
function lxRowLv(w){if(!w)return{s:1,lv:1};if(w.s==3)return{s:3};if(w.sn&&w.of&&D.words[w.of]&&typeof lxSenseLvOf==='function'){const n=lxSenseLvOf(w.of,w.sn-1);return n>=5?{s:2}:{s:1,lv:n}}return lvW(w)}
function lxRowLvSet(k,n){const w=D.words[k];if(!w)return;if(n===0){w.s=3;return}
 if(w.sn&&w.of&&D.words[w.of]&&typeof lxSenseLevelSet==='function'&&lxSenseLevelSet(w.of,w.sn-1,n)!==false)return;
 const t=lvW(w);if(t&&t.sl){Object.keys(t.sl).forEach(j=>{t.sl[j]=n;const c=D.words[(t.l+':'+String(t.w).toLowerCase())+'#'+(+j+1)];if(c&&c.of){const of=c.of;delete c.of;try{setLevel(c,n)}finally{c.of=of}c.susp=n>=5}})}
 setLevel(w,n);if(w.of&&D.words[w.of])setLevel(D.words[w.of],n);if(t&&t!==w)setLevel(t,n)}
// v764: Sözlükte kelimeyi tamamen sil (kelime kartının altındaki "Kelimeyi sil"). Ana kayıt + anlam kartları (kelime#n) birlikte gider; resim dosyaları ve D.revlog'a dokunulmaz.
// Onay sorar; 'Geri al' çubuğu aynı kayıtları geri koyar. Metinde geçiyorsa kelime yeniden mavi (yeni) görünür.
function lxWordDelete(k){const w0=D.words[k];if(!w0)return;const base=(w0.of&&w0.sn&&D.words[w0.of])?w0.of:k.split('#')[0],w=D.words[base]||w0,keys=[base];
 for(let i=1;i<=8;i++)if(D.words[base+'#'+i])keys.push(base+'#'+i);if(!keys.includes(k))keys.push(k);
 const has=[w.note?'Anki kartı':'',(w.img||(w.imgs&&w.imgs.length))?'resmi':'',(w.sc&&(w.sc.reps>0))?'tekrar ilerlemesi':''].filter(Boolean);
 if(!confirm('“'+(w.w||base)+'” sözlükten silinsin mi?'+(has.length?'\n\nBu kelimenin '+has.join(', ')+' da birlikte gider; 7 gün çöp kutusunda durur.':'')+'\n\nMetinde geçiyorsa yeniden mavi (yeni kelime) görünür.'))return;
 lxTrash.words(keys);const snap={};for(const x of keys){if(D.words[x])snap[x]=JSON.parse(JSON.stringify(D.words[x]));delete D.words[x]}
 try{DV++}catch(_){}save();const re=()=>{try{if(typeof dictList==='function'&&document.getElementById('dlist'))dictList(true);if(typeof dictNet==='function')dictNet()}catch(_){}};re();
 try{undoBar('🗑 '+(w.w||base)+' silindi',snap);const b=document.getElementById('undob');if(b)b.querySelector('button').addEventListener('click',()=>setTimeout(()=>{try{DV++}catch(_){}re()},60))}catch(_){toast('Silindi')}}
// v798: kelime kartından (ders, Kart onarımı, sözlük) silme: onaylanınca kart kapanır, açık ekran yenilenir
function lxCardDelete(k){const n=Object.keys(D.words).length;lxWordDelete(k);if(Object.keys(D.words).length===n)return;try{window._cardClose?window._cardClose():($('#sh').innerHTML='')}catch(_){}try{const s=$('#sh');if(s&&s.firstChild)s.innerHTML=''}catch(_){}try{if(document.getElementById('lxGapInfo'))lxGapRefresh(true);else if(/lesson/.test(tab))bgRefresh()}catch(_){}}
// seviyeyi yazar ve ekrandaki bütün ilgili satırların rozetini yeniler (seviye kutusu + kaydırma)
function lxRowLvApply(k,n){const w=D.words[k];if(!w)return;lxRowLvSet(k,n);try{DV++}catch(_){}save();/* aynı kelimenin bütün satırları (ana + anlamlar) birlikte güncellenir */const base=(w.of||k).split('#')[0];document.querySelectorAll('#dlist .drow').forEach(rw=>{const rk=rw.dataset.k;if(rk!==k&&rk!==base&&!rk.startsWith(base+'#')&&(D.words[rk]||{}).of!==base)return;const v=lxRowLv(D.words[rk]),c=rw.querySelector('.lvc');if(c){c.className='lvc '+(v.s==2||v.s==3?'':'l'+(v.lv||1));c.innerHTML=v.s==2?lxIcon('check','solo'):v.s==3?lxIcon('ban','solo'):(v.lv||1)}});
 /* v896 (Pilot): seviye değişince satır açık süzgece artık uymuyorsa (ör. süzgeç 1, kelime 3 ya da bilinen oldu) listeden HEMEN çıkar; sayı da güncellenir. Geri al satırı yerine koyar. */
 try{if(tab==='dict'&&$('#dlist'))dictRefreshRows(rk=>rk===k||rk===base||rk.startsWith(base+'#')||(D.words[rk]||{}).of===base)}catch(_){}}
// sözlük satırını açan tek yer (satıra dokunma + seviye kutusundaki 'Kelimeyi aç')
function lxRowOpen(k){const w=D.words[k];if(w)card(w.w,w.ex||w.w,k.slice(0,2),w.sn&&w.of&&dfo().sv!=='one'?{dictSenseKey:k}:undefined)}
// v891 (Pilot): seviye kutusu — küçük resim + kelime + anlam, sağ üstte 'Kelimeyi aç'; silme buradan kalktı (kelime kartının altında duruyor)
function lxLevelPick(k,row){const w=D.words[k];if(!w)return;const old=document.getElementById('lxLvPick');if(old)old.remove();const d=document.createElement('div');d.id='lxLvPick';d.className='lx-lvpick';
 const im=row&&row.querySelector&&row.querySelector('img.th'),src=im&&im.naturalWidth?im.src:'',mean=String(w.tr||w.en||'').replace(/<[^>]*>/g,'').split(/\s+\/\s+|\n/)[0].trim(),LB={1:'Yeni',5:'Biliyorum',0:'Yok say'};
 d.innerHTML=`<div class="lx-cbg"></div><div class="lx-lvbox" role="dialog" aria-label="Bilme düzeyi"><div class="lx-lvtop">${src?`<img src="${esc(src)}" alt="">`:''}<div class="lx-lvw"><b>${esc(w.w)}</b>${mean?`<small>${esc(mean)}</small>`:''}</div><button type="button" class="lx-lvopen" id="lxLvOpen">${lxIcon('bookopen','solo')}<span>Kelimeyi aç</span></button></div><div class="lx-lvbtns">${lxLevelHtml(Object.assign({},w,lxRowLv(w)))}</div><div class="lx-lvlab" aria-hidden="true">${[1,2,3,4,5,0].map(n=>`<span>${LB[n]||''}</span>`).join('')}</div></div>`;
 document.body.appendChild(d);const close=()=>d.remove();d.querySelector('.lx-cbg').onclick=close;
 d.querySelector('#lxLvOpen').onclick=()=>{close();lxRowOpen(k)};
 d.querySelectorAll('.lxl').forEach(b=>b.onclick=()=>{const n=+b.dataset.l;lxRowLvApply(k,n);toast(n===0?'Yok sayıldı':n===5?'Bilinen olarak işaretlendi':'Seviye '+n);close()})}

// v378: Sözlük ekranında çevrimiçi arama paneli — Google Çeviri (türe göre alternatifler), ters arama (TR→EN/DE), Wiktionary, kendi kartın; sonuçlar önbelleklenir
const DPOS={noun:'İsim',verb:'Fiil',adjective:'Sıfat',adverb:'Zarf',preposition:'Edat',pronoun:'Zamir',conjunction:'Bağlaç',interjection:'Ünlem',abbreviation:'Kısaltma',article:'Tanımlık',particle:'Parçacık',numeral:'Sayı',phrase:'Öbek',determiner:'Belirleyici'};
const DLN=(()=>{const o={tr:'🇹🇷 Türkçe'};for(const k of LX_LANG_ALL)o[k]=lxLangFlag(k)+' '+lxLangTr(k);return o})();
function dnCache(k,v){try{const m=JSON.parse(localStorage.getItem('lx-dnet')||'{}');if(v===undefined){const e=m[k];return e&&e.v}m[k]={t:Date.now(),v};const ks=Object.keys(m);if(ks.length>400){ks.sort((a,b)=>m[a].t-m[b].t).slice(0,100).forEach(x=>delete m[x])}localStorage.setItem('lx-dnet',JSON.stringify(m))}catch(_){}}
async function gtxFull(q,sl,tl){const key=sl+'|'+tl+'|'+q.toLowerCase(),c=dnCache(key);if(c)return c;
 const ac=new AbortController(),t=setTimeout(()=>ac.abort(),8000);try{const r=await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&dt=bd&sl='+sl+'&tl='+tl+'&q='+encodeURIComponent(q),{signal:ac.signal});if(!r.ok)return null;const j=await r.json(),main=clean((j[0]||[]).map(x=>x&&x[0]).filter(Boolean).join(''));
  const pos=(Array.isArray(j[1])?j[1]:[]).map(p=>({p:DPOS[String(p[0]).toLowerCase()]||p[0],t:(Array.isArray(p[2])?p[2]:[]).map(e=>({t:clean(e[0]),b:(Array.isArray(e[1])?e[1]:[]).map(clean).slice(0,3)})).filter(e=>e.t).slice(0,8)})).filter(p=>p.t.length).slice(0,5);
  const v={main,pos};dnCache(key,v);return v}catch(e){return null}finally{clearTimeout(t)}}
let _dnTok=0;
function dnetDir(q,l){return window._dnDir||(/[çğıöşİÇĞÖŞÜ]/.test(q)?'rev':'fwd')}
async function dictNet(){const host=document.getElementById('dnet');if(!host)return;const q=(dq||'').trim(),l=lang();if(q.length<2||q.length>60){host.innerHTML='';return}
 const tok=++_dnTok;let dir=dnetDir(q,l);host.innerHTML=`<div class="dnet"><div class="dnh"><b>🌐 Çevrimiçi sözlük</b><span class="dnd"><button data-d="fwd" class="${dir=='fwd'?'on':''}">${DLN[l].replace(/^\S+\s/,'')} → Türkçe</button><button data-d="rev" class="${dir=='rev'?'on':''}">Türkçe → ${DLN[l].replace(/^\S+\s/,'')}</button></span></div><small class="sub">Aranıyor…</small></div>`;
 const bind=()=>host.querySelectorAll('.dnd button').forEach(b=>b.onclick=()=>{window._dnDir=b.dataset.d;dictNet()});bind();
 const ig=k=>!!(D.words[k]&&D.words[k].s==3&&!D.words[k].of)/* v1064: yok sayılan */,fo=dir==='fwd'&&window.lxWA?lxWA.find(l,q):null,key=fo?fo.k:wkey(l,q),own=D.words[key];let h='';/* v943: blow it up → blow up kartı da bulunur */
 if(own&&own.w){h+=`<div class="dnown"><small class="sub">${nk(own.w)===nk(q)?'Kartın':'Sözlüğünde “'+esc(own.w)+'” olarak kayıtlı'}</small>${rowHtml(key,own)}</div>`}
 let body='',dp=null;
 if(dir==='fwd'){const[g,wk,d0]=await Promise.all([gtxFull(q,l,'tr'),wikt(q,l).catch(()=>null),fo?null:lxWA.depot(l,q)]);if(tok!==_dnTok)return;dp=d0;
  if(!window._dnDir&&g&&!g.pos.length&&g.main.toLowerCase()===q.toLowerCase()&&!wk&&!own){window._dnDir='rev';window._dnAuto=1;return dictNet()}
  if(!g&&!wk)body='<small class="sub">Sonuç alınamadı (internet yok olabilir). Aşağıdaki sözlüklere bakabilirsin.</small>';
  else{if(g&&g.main&&g.main.toLowerCase()!==q.toLowerCase())body+=`<div class="dnmain"><span>${esc(g.main)}</span><button class="dnsay" title="Dinle">🔊</button></div>`;
   if(g)body+=g.pos.map(p=>`<div class="dnpos"><small>${esc(p.p)}</small><div class="chips">${p.t.map(e=>`<button class="chip" data-w="${esc(e.b[0]||'')}" title="${esc(e.b.join(', '))}">${esc(e.t)}${e.b.length?`<i>${esc(e.b.slice(0,2).join(', '))}</i>`:''}</button>`).join('')}</div></div>`).join('');
   if(wk)body+=`<details class="dnwk"><summary>📖 Wiktionary tanımları</summary>${wk.e.map(x=>`<div class="defs"><small>${esc(POS[x.pos]||x.pos)}</small>${x.defs.map(d=>`<div class="dnd1">${esc(d)}</div>`).join('')}</div>`).join('')}</details>`}}
 else{const tg=l=='en'?['en','de']:[l,'en'];const rs=await Promise.all(tg.map(t=>gtxFull(q,'tr',t)));if(tok!==_dnTok)return;
  body=tg.map((t,i)=>{const g=rs[i];if(!g)return'';const w=[g.main,...g.pos.flatMap(p=>p.t.map(e=>e.t))].filter(Boolean),u=[...new Set(w.map(x=>x.trim()))].slice(0,10);return u.length?`<div class="dnpos"><small>${DLN[t]}</small><div class="chips">${u.map(x=>`<button class="chip" data-w="${esc(x)}" data-l="${t}">${esc(x)}</button>`).join('')}</div></div>`:''}).join('')||'<small class="sub">Karşılık bulunamadı.</small>'}
 const ask=dir==='fwd'||!fo&&!/data-w=/.test(body.replace(new RegExp('data-w="'+esc(q).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'"','gi'),''));/* karşılığı hiç bulunmayan yazı da eklenebilir */
 host.innerHTML=`<div class="dnet"><div class="dnh"><b>🌐 Çevrimiçi sözlük</b><span class="dnd"><button data-d="fwd" class="${dir=='fwd'?'on':''}">${DLN[l].replace(/^\S+\s/,'')} → Türkçe</button><button data-d="rev" class="${dir=='rev'?'on':''}">Türkçe → ${DLN[l].replace(/^\S+\s/,'')}</button></span></div>${h}${ask?`<div class="dnact">${!fo&&ig(key)?`<p>“${esc(q)}” ${own.fw?'yabancı kelime olarak işaretli':'yok saydıkların arasında'}.</p>${own.fw?'':'<button type="button" class="dnadd main" id="dnunig">Yok saymayı kaldır</button>'}<button type="button" class="dnadd" id="dnopen">Kartı aç</button>`:fo?`<button type="button" class="dnadd" id="dnmean">${lxIcon('plus','solo')}Eksik anlam ekle</button><button type="button" class="dnadd" id="dnopen">Kartı aç</button>`:`<p>“${esc(q)}” sözlüğünde yok${dp?', depoda hazır kartı var':''}. Ekleyeyim mi?</p><button type="button" class="dnadd main" id="dnopen">${lxIcon('plus','solo')}Sözlüğüme ekle</button>`}</div>`:''}${body}<details class="dnwk dnext"><summary>Dış sözlükler</summary><div class="dict dnlinks">${dictLinks(q,q,l)}</div></details></div>`;bind();
 const rw=host.querySelector('.dnown .drow');if(rw)dictBind([rw]);
 const sy=host.querySelector('.dnsay');if(sy)sy.onclick=()=>speak(q,l);
 const op=host.querySelector('#dnopen');if(op)op.onclick=()=>fo||ig(key)?lxRowOpen(key):lxWA.open(q);const un=host.querySelector('#dnunig');if(un)un.onclick=()=>{const w=D.words[key],snap={[key]:JSON.parse(JSON.stringify(w))};if(w.tr){w.s=1;w.lv=Math.min(4,Math.max(1,+w.lv||1));w.due=w.due||Date.now();w.stAt=Date.now()}else{delete w.s;w.unign=true}save();const d=document.getElementById('dlist');if(d)d.parentNode._all=memo('dall'+l,()=>dictAll(l));dictList();dictNet();undoBar(`“${q}” artık yok sayılmıyor`,snap)};const om=host.querySelector('#dnmean');if(om)om.onclick=()=>lxWA.sense(key);
 host.querySelectorAll('.dnpos .chip').forEach(c=>c.onclick=()=>{if(dir==='rev'){const w=c.dataset.w;dq=w;window._dnDir='fwd';const i=$('#dq');if(i)i.value=w;dictList();dictNet()}else{try{navigator.clipboard.writeText(c.firstChild.textContent)}catch(_){}toast('Kopyalandı: '+c.firstChild.textContent)}})}

// Read-only checks against Lexora's card template. Do not use preparation flags.
// v754: tek tür listesi (bütün diller); türün yanında parantezli not olabilir: Verb (+Akk), Noun (pl.)
const LX_POS_T='(?:noun|verb|adjective|adverb|phrase|phrasal verb|idiom|pronoun|preposition|conjunction|interjection|determiner|article|numeral|auxiliary|modal verb|abbreviation|proper noun|participle|particle|prefix|suffix|contraction|combining form)(?:\\s*\\([^)]*\\))?';
const LX_POS_RX=new RegExp('^'+LX_POS_T+'(?:\\s*\\/\\s*'+LX_POS_T+')*$','i');
function lxCardIssues(key,w,files){
 const out=[],add=(group,label,i)=>out.push([group,label,i==null?0:i+1]);
 const plain=x=>String(x??'').replace(/<[^>]*>/g,'').replace(/&nbsp;|&#160;/gi,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
 const usable=x=>hasMeaningText(x)&&!/^\s*(?:x|❌|✗|anlam yok)\s*$/i.test(plain(x));
 const parts=x=>String(x||'').split(/\s+\/\s+|\n/).map(t=>plain(t).replace(/^\d+[.)]\s*/,''));
 const n=w.note,fields=D.models?.[n?.mid]?.flds||(n&&n.mid==='builtin'&&typeof BUILTIN!=='undefined'?BUILTIN.flds:undefined),field=name=>String(n?.f?.[fields?.indexOf(name)]||'');
 const langCode=key.split(':')[0],parent=D.words[w.of];
 if(!plain(w.w))add('Kelime','Kelime boş');
 if(w.of&&!parent)add('Bağlantı','Ana kelime bulunamadı');
 if(w.of&&!w.sn)return out;// v754: bağlı biçim kök kelimeden beslenir, kart olarak denetlenmez
 if(n){
  if(!Array.isArray(fields)||!Array.isArray(n.f))add('Şablon','Kart modeli veya alanları okunamadı');
  else{
   if(fields.length!==n.f.length)add('Şablon','Alan sayısı şablonla farklı');
   for(const name of ['Kelime','Resim','Cümle','Türkçe','İngilizce','Etiketler']){
    if(!fields.includes(name))add('Şablon',name+' alanı tanımlı değil');
    else if(name==='Resim'?!/<img\b/i.test(field(name)):!plain(field(name)))add('Şablon',name+' alanı boş');
   }
  }
 }
 const tr=parts(w.tr),en=parts(w.en),ai=Array.isArray(w.aiSenses)?w.aiSenses:[];
 const imgs=w.imgs?.length&&Array.isArray(w.imgs)?w.imgs:[w.img||''];
 const refs=Array.from(field('Resim').matchAll(/<img\b[^>]*?\bsrc\s*=\s*["']([^"']+)["']/gi),m=>m[1]);
 if(refs.length&&refs.join('|')!==imgs.join('|'))add('Tutarsızlık','Kart ve sözlük görselleri farklı');
 const raw=field('Cümle'),sent=sentsOfW(w);
 const count=Math.max(1,tr.length,en.length,sent.length,ai.length);
 if(imgs.length>count)add('Görsel','Anlamdan fazla görsel');
 if(w.sn&&parent&&parts(parent.tr)[w.sn-1]!==tr[0])add('Tutarsızlık','Ana karttaki anlam farklı');
 const normText=x=>plain(String(x??'').replace(/<\/div>|<br\s*\/?>/gi,' ')).replace(/(^|\s)\d+[.)]\s*/g,'').replace(/[^\p{L}\p{N}]/gu,'').toLowerCase();
 for(const [name,values] of [['Türkçe',tr],['İngilizce',en]]){
  const h=field(name);
  if(h&&normText(h)!==normText(values.join(' ')))add('Tutarsızlık',name+' kartta ve sözlükte farklı');
 }
 if(n&&plain(field('Kelime'))&&w.w&&!normText(field('Kelime')).includes(normText(w.w)))add('Tutarsızlık','Kart başlığı ve kelime farklı');
 if(ai.length&&ai.length!==count)add('Tutarsızlık','Anlam ve örnek kayıt sayıları farklı');
 if(new Set(imgs.filter(Boolean)).size<imgs.filter(Boolean).length)add('Görsel','Aynı görsel birden çok anlamda kullanılmış');
 const numbered=h=>Array.from(h.matchAll(/<b[^>]*>\s*(\d+)[.)]\s*<\/b>/gi),m=>Number(m[1]));
 if(count>1&&n)for(const name of ['Türkçe','İngilizce','Cümle']){
  const nums=numbered(field(name));
  if(nums.length!==count||nums.some((v,i)=>v!==i+1))add('Biçim',name+' numaralandırması');
 }
 const blocks=raw.split(/<b[^>]*>\s*\d+[.)]\s*<\/b>/gi);
 if(blocks.length>1)blocks.shift();
 for(let i=0;i<count;i++){
  if(!usable(tr[i]))add('Türkçe','Türkçe anlam',i);
  if(!usable(en[i]))add('İngilizce','İngilizce karşılık',i);
  const s=sent[i],ex=s?.s||ai[i]?.ex,t=s?.t||ai[i]?.tr||(!i?w.extr:'');
  if(s?.s&&ai[i]?.ex&&normText(s.s)!==normText(ai[i].ex))add('Tutarsızlık','Kayıtlı örnek ve kart cümlesi farklı',i);
  if(s?.t&&ai[i]?.tr&&normText(s.t)!==normText(ai[i].tr))add('Tutarsızlık','Kayıtlı çeviri ve kart çevirisi farklı',i);
  if(!usable(ex))add('Cümle','Örnek cümle',i);
  if(!usable(t))add('Çeviri','Cümle çevirisi',i);
  const img=imgs[i];
  if(!String(img||'').trim())add('Görsel','Görsel yok',i);
  else if(files&&!/^(?:https?:|data:|blob:)/i.test(img)&&!files.has(img))add('Görsel','Görsel dosyası cihazda yok',i);
  if(w.rd?.includes(i))add('Görsel','Yenilenmesi işaretlenmiş',i);
  if(count>1&&!w.sn&&!plain(w.alt?.[i]))add('Gizli karşılık','Gizli karşılık yok',i);
  if(n&&raw){
   const [front,back]=(blocks[i]||'').split(/<(?:span|div)\b[^>]*(?:display\s*:\s*none|class=["'](?:strz|xtr)["'])[^>]*>/i);
   if(!usable(front))add('Şablon','Kartta örnek cümle yok',i);
   if(!usable(back))add('Şablon','Kartta çeviri yok',i);
   else if(!/<(?:b|strong)\b[^>]*>[^<]+<\//i.test(back))add('Biçim','Çeviride vurgu yok',i);
   if(usable(front)){
    const bolds=Array.from(front.matchAll(/<(?:b|strong)\b[^>]*>(.*?)<\/(?:b|strong)>/gi),m=>normText(m[1]));
    if(!bolds.some(Boolean))add('Biçim','Hedef sözcüğün vurgusunu kontrol et',i);// v754: çekimli biçim de kabul (sprang, dries, arbeitet)
    if(!/<\/(?:b|strong)>\s*[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}]/iu.test(front))add('Biçim','Hedef sözcükten sonra emoji yok',i);/* v773: bayrak emojileri (🇬🇧 🇩🇪…) de emoji sayılır */
   }
  }
 }
 if(w.sn&&!n)return out;
 const tags=field('Etiketler'),meta=plain(tags.split(/<div[^>]*class=["']hint["']/i)[0]);
 const hint=tags.split(/<div[^>]*class=["']hint["'][^>]*>/i)[1]||'';
 const tip=plain(hint).replace(/^💡\s*Hafıza ipucu/i,'').trim();
 if(!usable(n?tip:w.hint))add('İpucu','Hafıza ipucu yok');
 else if(n&&!/<(?:strong|b)\b/i.test(hint))add('Biçim','İpucunda vurgu yok');
 const stars=(meta.match(/⭐/g)||[]).length,freq=String(w.tags||'').match(/Siklik::([123])/i)?.[1];
 if(n?stars<1||stars>3:!freq)add('Sıklık','1–3 sıklık yıldızı gerekli');
 if(stars&&freq&&stars!==Number(freq))add('Tutarsızlık','Yıldız ve sıklık etiketi farklı');
 const segments=meta.replace(/⭐/g,'').split('·').map(s=>s.trim()),pos=n?segments[0]:w.pos;
 if(!usable(pos)||/^[ABC][12]$/i.test(pos))add('Tür','Kelime türü eksik');
 else if(!LX_POS_RX.test(pos))add('Tür','Kelime türü farklı biçimde');
 if(!/\b[ABC][12]\b/i.test(meta+' '+(w.cefr||'')))add('Seviye','CEFR düzeyi eksik');
 if(!usable(w.category)&&!segments.slice(1).some(t=>usable(t)&&!/^([ABC][12]|YDS)$/i.test(t)))add('Kategori','Kategori eksik');
 if(langCode==='de'&&/^\s*(noun|isim|substantiv)\b/i.test(pos)&&!/^\s*(der|die|das)(\/(der|die|das))?\s/i.test(plain(field('Kelime')||w.ar||w.w)))add('Biçim','Almanca isim artikeli');// v754: yalnız asıl türü isim olan (özel ad değil); der/das Joghurt da geçerli
 if(!n)add('Şablon','Kayıtlı Anki kartı yok');
 // A missing value and the corresponding empty note field represent one gap.
 const empty={'Cümle alanı boş':'Cümle','İngilizce alanı boş':'İngilizce','Türkçe alanı boş':'Türkçe','Etiketler alanı boş':'İpucu','Resim alanı boş':'Görsel','Kartta örnek cümle yok':'Cümle','Kartta çeviri yok':'Çeviri'};
 return out.filter(([g,t,i])=>g!=='Şablon'||!empty[t]||!out.some(([kind,,j])=>kind===empty[t]&&(!i||i===j)))
}

function lxAuditPanel(){
 return '<details class="box" id="lxAudit" ontoggle="if(this.open)lxRunAudit(this)"><summary style="padding:14px;cursor:pointer"><b>Kart formatı kontrolü</b></summary><div style="padding:0 12px 12px;overflow-wrap:anywhere"></div></details>'
}
async function lxAuditFiles(){
 const db=await idb();
 try{return await new Promise((resolve,reject)=>{
  const r=db.transaction('i','readonly').objectStore('i').getAllKeys();
  r.onsuccess=()=>resolve(new Set(r.result));r.onerror=()=>reject(r.error)
 })}finally{db.close()}
}
function lxAuditTotals(rows){
 const t={cards:rows.length,issues:0,text:0,images:0,manual:0};
 for(const row of rows){
  const fields=lxRepairNeeds(row.issues);
  t.issues+=row.issues.length;
  if(fields.length)t.text++;
  else if(row.issues.every(([g,label])=>g==='Görsel'||label==='Resim alanı boş'))t.images++;
  else t.manual++
 }
 return t
}
function lxAuditSummary(total,prev){
 const show=k=>prev&&prev[k]!==total[k]?prev[k]+' → '+total[k]:String(total[k]);
 return 'Hazırlatılabilir kart '+show('text')+' · Yalnız görsel '+show('images')+' · Elle kontrol '+show('manual')+' · Toplam bulgu '+show('issues')
}
async function lxRunAudit(panel){
 const body=panel.querySelector('div'),l=lang(),job=Symbol();panel._job=job;
 const status=panel._result?panel._result+' ':'';
 body.textContent=status+'Görsel dizini okunuyor…';
 const files=await lxAuditFiles().catch(()=>null);
 const keys=Object.keys(D.words).filter(k=>k.startsWith(l+':')&&[1,2].includes(+D.words[k]?.s));
 const rows=[],groups=new Map();let checked=0;
 const active=()=>panel._job===job&&panel.isConnected&&panel.open&&l===lang();
 let start=performance.now();
 for(const k of keys){
  if(!active())return;
  const w=D.words[k];if(!w)continue;
  let issues;
  try{issues=lxCardIssues(k,w,files)}catch{issues=[['Şablon','Kayıt okunamadı',0]]}
  checked++;
  if(issues.length){
   rows.push({key:k,word:w.w||k,sense:w.sn||0,issues});
   for(const g of new Set(issues.map(x=>x[0])))groups.set(g,(groups.get(g)||0)+1)
  }
  if(performance.now()-start>12){
   body.textContent=status+'Taranıyor… '+checked+' / '+keys.length;
   await new Promise(r=>setTimeout(r,0));start=performance.now()
  }
 }
 if(!active())return;
 const totals=lxAuditTotals(rows),summary=lxAuditSummary(totals,panel._totals);
 panel._totals=totals;
 body.innerHTML='<div role="status" style="font-weight:600;margin:8px 0"></div><b>'+checked+' kayıt · '+rows.length+' kartta bulgu</b><p>'+summary+'</p><small>Bir kartta başka eksikler kaldığı sürece kart sayısı düşmez. '+(files?'Yerel görsel adları kontrol edildi.':'Görsel dosyalarına erişilemedi.')+'</small><div><button class="dch">Yeniden tara</button></div>';
 body.querySelector('[role=status]').textContent=status;
 body.querySelector('button').onclick=()=>{panel._result='';lxRunAudit(panel)};
 if(!rows.length)return;
 const select=document.createElement('select'),list=document.createElement('div'),copy=document.createElement('button');
 select.style.cssText='width:100%;min-height:44px;margin:8px 0;color:inherit;background:var(--card)';
 select.setAttribute('aria-label','Kontrol türü');
 select.add(new Option('Tüm farklılıklar ('+rows.length+')',''));
 for(const [g,n] of groups)select.add(new Option(g+' ('+n+')',g));
 copy.className='dch';copy.textContent='Raporu indir';const controls=document.createElement('div');body.append(copy,select,controls,list);
 const lastFilter=panel._filter??lxBatchState(l).filter;
 if(groups.has(lastFilter))select.value=lastFilter;
 function render(){
  const visible=rows.filter(r=>!select.value||r.issues.some(x=>x[0]===select.value));
  panel._filter=select.value;lxBatchControls(panel,controls,visible,select.value,l);
  const label=r=>r.word+(r.sense?' · '+r.sense+'. anlam':'');
  const desc=r=>r.issues.map(([,name,i])=>(i&&!r.sense?i+'. anlam · ':'')+name).join(' • ');
  copy.onclick=()=>{
   const report=visible.map(r=>label(r)+' — '+desc(r)).join('\n');
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([report],{type:'text/plain;charset=utf-8'}));
   a.download='lexora-'+l+'-rapor.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  };
  list.replaceChildren();let offset=0;
  function more(){
   for(const r of visible.slice(offset,offset+30)){
    const b=document.createElement('button');
    b.style.cssText='display:block;width:100%;min-height:44px;text-align:left;border:0;border-bottom:1px solid var(--line);background:transparent;color:inherit;padding:12px 0;font:inherit;overflow-wrap:anywhere';
    b.innerHTML='<b>'+esc(label(r))+'</b><br><small>'+esc(desc(r))+'</small>';
    b.onclick=()=>{const w=D.words[r.key];if(w?.w)card(w.w,w.ex||w.w,l,w.sn?{dictSenseKey:r.key}:undefined)};
    list.append(b)
   }
   offset+=30;
   if(offset<visible.length){const next=document.createElement('button');next.className='dch';next.textContent='Daha fazla göster';next.onclick=()=>{next.remove();more()};list.append(next)}
  }
  more()
 }
 select.onchange=render;render()
}

function lxBatchOrder(rows,after){
 if(!after)return rows;
 const i=rows.findIndex(r=>r.key===after);
 return i<0?rows:rows.slice(i+1).concat(rows.slice(0,i+1))
}
function lxBatchControls(panel,host,visible,filter,l){
 const state=lxBatchState(l),same=state.filter===filter;
 const all=visible.filter(r=>D.words[r.key]?.w&&lxRepairNeeds(r.issues,filter).length);
 const queue=lxBatchOrder(all,same?state.after:null);
 const images=visible.filter(r=>r.issues.some(([g,,i])=>g==='Görsel'&&i));
 host.innerHTML='<div style="display:grid;gap:8px;margin:10px 0"><label>Parti üst sınırı <select style="min-height:44px;background:var(--card);color:inherit"></select></label><small></small><button class="bpgo" style="min-height:46px" data-copy></button><button class="dch" data-retry>Kalanları daha küçük partiyle kopyala</button><button class="dch" data-next>Sonraki partiye geç</button><button class="dch" data-img>Görselleri Gemini için hazırla</button><div role="status"></div></div>';
 const el=s=>host.querySelector(s),size=el('select'),copy=el('[data-copy]'),next=el('[data-next]'),retry=el('[data-retry]'),msg=el('[role=status]'),img=el('[data-img]');
 size.add(new Option('Otomatik','auto'));
 for(const n of [5,10,20,40,60,100,150,250,500,1000])size.add(new Option('En çok '+n,n));
 size.value=state.maxCards||'auto';if(!size.value)size.value='auto';
 let offset=0,plan;
 const limit=()=>Number(size.value)||1000;
 function refresh(){
  plan=lxMakeBatch(l,queue.slice(offset,offset+limit()),filter,limit());
  const n=plan.entries.length;
  el('small').textContent=all.length+' kart hazırlanabilir. '+(n?'Bu parti '+n+' kart · İstek '+plan.prompt.length+' karakter · Tahmini yanıt '+plan.output+' karakter.':'')+(plan.oversize?' Tek kart uzunluk sınırını aşıyor.':'');
  copy.textContent=n?n+' kartı kopyala':'Metin eksiği yok';
  copy.disabled=!n;next.disabled=!n||(!offset&&n>=queue.length);
  next.textContent=offset+n>=queue.length?'İlk partiye dön':'Sonraki partiye geç'
 }
 size.onchange=()=>{offset=0;refresh()};
 next.onclick=()=>{offset+=plan.entries.length;if(offset>=queue.length)offset=0;refresh()};
 const pending=new Set([...(state.deferred||[]),...(state.entries||[]).map(e=>e.key)]);
 const remaining=same?all.filter(r=>pending.has(r.key)):[];
 if(!remaining.length)retry.style.display='none';
 else retry.textContent='Kalan '+remaining.length+' karttan küçük parti kopyala';
 img.hidden=true;// v541: resimler '2 · Resim kutuları' bölümünden gider
 if(img.hidden)img.style.display='none';
 img.onclick=()=>{
  const items=[];
  for(const r of images){
   const w=D.words[r.key],{senses}=lxRepairContext(w),seen=new Set();
   for(const [g,,i] of r.issues)if(g==='Görsel'&&i&&!seen.has(i)){
    seen.add(i);const x=senses[i-1];if(x)items.push({w:w.w,m:x.tr||x.en,s:x.example,n:i+'. anlam',redo:!!(w.imgs?.[i-1]||(!w.imgs&&w.img)),others:''})
   }
  }
  if(items.length)imgExport(items)
 };
 async function send(batch,isRetry){
  if(lang()!==l||!batch.entries.length)return;
  if($('#bjson').value.trim()){$('#bmsg').textContent='Önce kutudaki yanıtı uygula veya temizle.';bpGo('bjson');return}
  const old=lxBatchState(l);
  if(old.entries?.length&&!isRetry&&!confirm('Bekleyen yanıt var. Yeni parti kopyalanırsa eski yanıt geçersiz olur. Eksikler listede kalır. Devam edilsin mi?'))return;
  const {prompt,...stored}=batch;
  const selected=new Set(stored.entries.map(e=>e.key));
  const deferred=isRetry?remaining.map(r=>r.key).filter(k=>!selected.has(k)):[];
  lxBatchState(l,{...stored,deferred,retryCap:isRetry?selected.size:undefined,maxCards:size.value,after:old.filter===filter?old.after:null});
  await lxCopyRequest(prompt,stored.entries.length);
  msg.textContent='Yanıtı üstteki tek kutuya yapıştır ve Yanıtı uygula düğmesine dokun.'
 }
 copy.onclick=()=>send(plan,false);
 retry.onclick=()=>{
  const cap=Math.min(limit(),state.retryCap||Math.max(1,Math.ceil(remaining.length/2)));
  send(lxMakeBatch(l,remaining,filter,cap),true)
 };
 msg.textContent=state.entries?.length?state.entries.length+' kart için yanıt bekleniyor.':'';
 refresh()
}

// v736: Çalış düğmesindeki sayıya dokununca kaç kelimeyle çalışılacağı seçilir (listenin baştaki N kelimesi); seçim saklanır
const DSTUDY_OPTS=[10,20,50,100,200,500,1000];
function dictStudyCount(btn){document.getElementById('dsN')?.remove();const h=dhost(),res=(h&&h._res)||[];let all=0;for(const[k,w]of res)if(w&&w.s!==3&&mean(w))all++;const cur=dictStudyN(),m=document.createElement('div');m.id='dsN';
 const opts=[...DSTUDY_OPTS.filter(n=>n<all),all].filter((v,i,a)=>a.indexOf(v)===i);
 m.innerHTML=`<div class="dsn-bg"></div><div class="dsn-pop" role="dialog" aria-label="Çalışılacak kelime sayısı"><b>Kaç kelimeyle çalışılsın?</b><small>Listenin baştan ilk kelimeleri</small><div class="dsn-grid">${opts.map(n=>{const on=n===all?cur>=all:cur===n;return`<button type="button" data-n="${n===all?999999:n}" class="${on?'on':''}">${n===all?`Tümü <i>${all.toLocaleString('tr')}</i>`:n.toLocaleString('tr')}</button>`}).join('')}</div></div>`;
 document.body.append(m);const pop=m.querySelector('.dsn-pop');try{lxAnchor(pop,btn)}catch(_){}
 m.querySelector('.dsn-bg').onclick=()=>m.remove();m.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{D.dictStudyN=+b.dataset.n;save();m.remove();dictStudyBtn();toast(b.dataset.n==='999999'?'Listedeki tüm kelimelerle çalışılacak':`İlk ${(+b.dataset.n).toLocaleString('tr')} kelimeyle çalışılacak`)})}
// v799: tik her satırda o satırın resminin tam ortasında (satır yükseklikleri farklı)
function dSelMark(rows){try{rows.forEach(rw=>{const th=rw.querySelector('img.th,.dimg');if(!th)return;const a=rw.getBoundingClientRect(),q=th.getBoundingClientRect();if(!q.width)return;rw.style.setProperty('--dsx',Math.round(q.left-a.left+q.width/2-15)+'px');rw.style.setProperty('--dsy',Math.round(q.top-a.top+q.height/2-15)+'px')})}catch(_){}}

/* v893 (Pilot): SÖZLÜKTE KAYDIRMA. Sağa = Biliyorum, sola = bayrak (varsayılan); her yön Ayarlar → Sözlük → Kaydırma seçenekleri'nden değişir (D.dSwR / D.dSwL). Bütün diller aynı.
   Satır parmakla kayar, açılan boşlukta eylemin rengi ve simgesi görünür; eşik geçilmeden bırakılırsa hiçbir şey olmaz. Ekran kenarından (28 px) başlamaz: telefonun geri hareketi. */
const LX_SW={known:['Biliyorum','check','#1f9d63'],flag:['Bayrak','flagRed','#8a5a00'],level:['Seviye kutusu','chart','#0d7e80'],up:['Seviyeyi 1 artır','plus','#c98a00'],open:['Kelimeyi aç','bookopen','#0d7e80'],say:['Seslendir','speaker','#2f6fd6'],ign:['Yok say','ban','#6b7785'],del:['Sil','trash','#c62828'],none:['Kapalı','close','#6b7785']};
const lxSwAct=d=>{const v=d==='R'?D.dSwR:D.dSwL;return LX_SW[v]?v:d==='R'?'known':'flag'};
function lxSwSnap(k){const w=D.words[k],base=(w&&w.of&&D.words[w.of]?w.of:k).split('#')[0],o={};[k,base,...Array.from({length:8},(_,i)=>base+'#'+(i+1))].forEach(x=>{if(D.words[x])o[x]=JSON.parse(JSON.stringify(D.words[x]))});return o}
function lxSwUndo(msg,snap){undoBar(msg,snap);try{clearTimeout(undoT);const b=document.getElementById('undob');lxTapNow(b);undoT=setTimeout(()=>b.remove(),5000);b.querySelector('button').addEventListener('click',()=>setTimeout(()=>{try{DV++}catch(_){}lxDictRowRefresh(Object.keys(snap))},0))}catch(_){}}
function lxSwFlag(k,f){const w=D.words[k];if(!w)return;const s=lxSwSnap(k),n=lxFl(w,f)?0:f;lxFlPut(w,f,!!n);w.amod=Date.now();save();try{DV++}catch(_){}lxDictRowRefresh([k]);lxSwUndo(n===1?w.w+': resim hatası':n===2?w.w+': metin hatası':w.w+': bayrak kaldırıldı',s)}
function lxSwRun(a,k,row){const w=D.words[k];if(!w)return;if(a==='open')return lxRowOpen(k);if(a==='level')return lxLevelPick(k,row);if(a==='say')return speak(w.w,k.slice(0,2));if(a==='del')return lxWordDelete(k);
 const v=lxRowLv(w),cur=v.s==3?0:v.s==2?5:(v.lv||1),n=a==='known'?5:a==='ign'?0:Math.min(5,cur+1);if(n===cur){toast(n===5?'Zaten bilinen':'Zaten yok sayılıyor');return}
 const s=lxSwSnap(k);lxRowLvApply(k,n);lxSwUndo(n===5?'✓ '+w.w+' biliniyor':n===0?w.w+' yok sayıldı':w.w+' → seviye '+n,s)}
/* v970: kaydırmanın hemen ardından gelen dokunuşta tarayıcı 'click' göndermiyor (dokunuşu, süren kaydırma hareketini durdurma sayıyor); düğme basılı görünüp iş yapmıyordu.
   Dokunma touchend'de işlenir; preventDefault ardından gelecek click'i keser (iki kez çalışmaz, altındaki satır açılmaz). Fare ve klavye click ile sürer. */
function lxTapNow(box){let t0=null;
 box.addEventListener('touchstart',e=>{const t=e.changedTouches[0],b=e.target.closest('button');t0=b&&e.touches.length===1?{b,id:t.identifier,x:t.clientX,y:t.clientY}:null},{passive:true});box.addEventListener('touchcancel',()=>{t0=null});
 box.addEventListener('touchend',e=>{const q=t0,t=q&&[...e.changedTouches].find(t=>t.identifier===q.id);if(!t)return;t0=null;if(!e.cancelable)return;e.preventDefault();if(q.b.isConnected&&Math.hypot(t.clientX-q.x,t.clientY-q.y)<=24)q.b.click()},{passive:false})}
(function(){const EDGE=28,ARM=84,OPEN=184;let g=null,op=null,skip=0;
 const strip=()=>{let e=document.querySelector('#lxSwS:not([data-out])');if(!e){e=document.createElement('div');e.id='lxSwS';document.body.append(e)}return e};
 const place=(e,row,dx)=>{const r=row.getBoundingClientRect(),L=r.left-dx,w=Math.abs(dx);e.style.cssText=`top:${r.top}px;height:${r.height}px;width:${w}px;left:${dx>0?L:L+r.width-w}px;`+(e.style.getPropertyValue('--c')?`--c:${e.style.getPropertyValue('--c')}`:'')};
 const back=(row,e)=>{row.style.transition='transform .18s ease-out';row.style.transform='';if(e){e.dataset.out=1;e.style.pointerEvents='none';e.style.transition='opacity .14s';e.style.opacity=0}setTimeout(()=>{row.style.transition='';if(e)e.remove();if(!op&&!g)document.body.classList.remove('lx-swiping')},190)};
 const close=()=>{if(!op)return;const o=op;op=null;back(o.row,o.e)};window.lxSwClose=close;
 document.addEventListener('pointerdown',ev=>{if(op){if(ev.target.closest('#lxSwS'))return;close();skip=Date.now()+500;g=null;return}
  if(!ev.isPrimary||(ev.pointerType==='mouse'&&ev.button))return;const row=ev.target.closest&&ev.target.closest('#dlist .drow');if(!row||window.dSel||ev.clientX<EDGE||ev.clientX>innerWidth-EDGE)return;g={row,x:ev.clientX,y:ev.clientY,id:ev.pointerId,dx:0,on:0}},true);
 document.addEventListener('pointermove',ev=>{if(!g||ev.pointerId!==g.id)return;const mx=ev.clientX-g.x,my=ev.clientY-g.y;
  if(!g.on){if(Math.abs(my)>12&&Math.abs(my)>=Math.abs(mx)){g=null;return}if(Math.abs(mx)<12||Math.abs(mx)<Math.abs(my)*1.4)return;if(window.dSel||!g.row.isConnected){g=null;return}
   g.on=1;g.x0=ev.clientX;g.row.dispatchEvent(new PointerEvent('pointercancel'));document.body.classList.add('lx-swiping');try{g.row.setPointerCapture(g.id)}catch(_){}}
  let dx=ev.clientX-g.x0;const a=lxSwAct(dx>0?'R':'L');if(a==='none')dx=0;const lim=a==='flag'?OPEN:150;if(Math.abs(dx)>lim)dx=Math.sign(dx)*(lim+(Math.abs(dx)-lim)*.15);g.dx=dx;g.a=a;
  g.row.style.transform=dx?`translateX(${dx}px)`:'';const e=strip();if(!dx){e.style.width='0';return}
  const key=a+(dx>0?'R':'L');if(e.dataset.k!==key){e.dataset.k=key;e.className=(dx>0?'r':'l')+(a==='flag'?' fl':'');const w=D.words[g.row.dataset.k]||{},F=(f,ic,t)=>`<button type="button" data-f="${f}" class="f${f}">${lxIcon(ic,'lx-fl solo')}<span>${lxFl(w,f)?'Kaldır':t}</span></button>`;
   e.innerHTML=a==='flag'?F(1,'flagRed','Resim hatası')+F(2,'flagYellow','Metin hatası'):`<i>${lxIcon(LX_SW[a][1],'solo')}</i><b>${LX_SW[a][0]}</b>`;e.style.setProperty('--c',LX_SW[a][2])}
  place(e,g.row,dx);const arm=Math.abs(dx)>=ARM;if(arm!==g.arm){g.arm=arm;e.classList.toggle('arm',arm);if(arm)try{navigator.vibrate&&navigator.vibrate(12)}catch(_){}}},true);
 const end=ok=>ev=>{if(!g||ev.pointerId!==g.id)return;const q=g;g=null;if(!q.on)return;skip=Date.now()+400;const e=document.querySelector('#lxSwS:not([data-out])'),k=q.row.dataset.k;
  if(!ok||!q.arm||!q.dx){back(q.row,e);return}
  if(q.a==='flag'){const dx=Math.sign(q.dx)*OPEN;q.row.style.transition='transform .14s ease-out';q.row.style.transform=`translateX(${dx}px)`;setTimeout(()=>{q.row.style.transition='';if(op&&op.row===q.row)place(e,q.row,dx)},150);op={row:q.row,e,y:q.row.getBoundingClientRect().top};e.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(!op||op.e!==e)return;close();lxSwFlag(k,+b.dataset.f)});lxTapNow(e);return}
  back(q.row,e);setTimeout(()=>lxSwRun(q.a,k,q.row),q.a==='del'?200:60)};
 document.addEventListener('pointerup',end(true),true);document.addEventListener('pointercancel',ev=>{if(ev.isTrusted)end(false)(ev)},true);
 document.addEventListener('click',ev=>{if(Date.now()<skip&&ev.target.closest&&ev.target.closest('#dlist .drow')){skip=0;ev.stopPropagation();ev.preventDefault()}},true);
 addEventListener('scroll',()=>{if(op&&Math.abs(op.row.getBoundingClientRect().top-op.y)>6)close()},{passive:true,capture:true});addEventListener('resize',close)})();
// Ayarlar → Sözlük → Kaydırma seçenekleri
function lxSwSetHtml(){const g=(d,t)=>`<div class="lx-swset"><b>${t}</b><div class="lx-swopts" role="radiogroup" aria-label="${t}">${Object.entries(LX_SW).map(([k,x])=>`<button type="button" role="radio" data-d="${d}" data-a="${k}" aria-checked="${lxSwAct(d)===k}" onclick="lxSwSet('${d}','${k}')">${lxIcon(x[1],(k==='flag'?'lx-fl ':'')+'solo')}<span>${x[0]}</span></button>`).join('')}</div></div>`;
 return g('R','Sağa kaydırınca')+g('L','Sola kaydırınca')+'<button type="button" class="lx-swreset" onclick="lxSwSet()">Varsayılana dön</button>'}
function lxSwSet(d,a){if(!d){delete D.dSwR;delete D.dSwL}else D[d==='R'?'dSwR':'dSwL']=a;save();document.querySelectorAll('.lx-swopts button').forEach(b=>b.setAttribute('aria-checked',lxSwAct(b.dataset.d)===b.dataset.a))}
