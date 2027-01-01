// Dosyadan ders oluşturma (LingQ içe aktarma): PDF, EPUB, Word (.docx), TXT, SRT.
// Uzun metinler ~1500 kelimelik derslere bölünür; kitaplar bölüm bölüm ders olur.
const LESSON_WORDS=1500;
const wc=s=>(s.match(/[\p{L}]+/gu)||[]).length;
function tidy(s){return s.replace(/\r/g,'').replace(/[ \t ]+/g,' ').replace(/(\p{L})-\n(\p{Ll})/gu,'$1$2').replace(/^\s*\d{1,4}\s*$/gm,'').replace(/\n{3,}/g,'\n\n').trim()}
// v683: içerik hangi dildeyse o dilin bölümüne gider; seçili dil yalnızca karar verilemeyince kullanılır.
const LX_LANGS=LX_LANG_ALL;/* v915: içe aktarılan içerik kayıttaki her dile gidebilir; dil listede yoksa kendiliğinden eklenir (lxLandLang) */
function lxPickedLang(){const e=document.querySelector('#l');return (e&&LX_LANGS.includes(e.value)&&e.value)||lang()}
// Akan metin (ders, altyazı, örnek cümle): Kiril oranı + sık kelimeler.
function lxTextLang(text,fallback){const s=String(text||'');if((s.match(/[\p{L}']+/gu)||[]).length<6)return fallback;
 const d=typeof webLang==='function'?webLang(s,''):'';return LX_LANGS.includes(d)?d:fallback}
// Kelime listesi: sözlükte/sıklık listesinde yalnız bir dilde bulunan kelimeler, Almanca artikel ve harfler.
function lxWordsLang(words,fallback){const ws=(words||[]).map(w=>String(w||'').replace(/<[^>]*>/g,' ').trim()).filter(Boolean).slice(0,3000);if(!ws.length)return fallback;
 {const sl=lxScriptLang(ws.map(w=>(w.match(/\p{L}/u)||[''])[0]).filter(Boolean));if(sl)return sl}
 const has=(l,w)=>!!(D.words&&D.words[wkey(l,w)])||(typeof fqRank==='function'&&fqRank(l,{w})>0),sc={en:0,de:0,es:0};
 for(const w0 of ws){const art=/^(der|die|das)\s+\S/i.test(w0),w=w0.replace(/^(der|die|das|to)\s+/i,'');
  if(art||/[äöß]/i.test(w))sc.de+=2;const esA=!art&&(/^(el|los|las)\s+\S/i.test(w0)||/[ñ¿¡áíóú]/i.test(w));if(esA){sc.es+=2;continue}
  const e=has('en',w),d=has('de',w);if(e&&!d)sc.en++;else if(d&&!e)sc.de++}
 const best=sc.es>sc.de&&sc.es>sc.en?'es':sc.de>sc.en?'de':'en',hi=sc[best],lo=Math.max(...Object.keys(sc).filter(x=>x!==best).map(x=>sc[x]));
 return hi>=2&&hi>=lo*2&&hi>=ws.length*0.15?best:fallback}
// Seçili dilin kurs seçimi yalnız o dil için geçerlidir; başka dile giden ders o dilin "Derslerim" kursuna girer.
function lxCourseFor(l){if(lxPickedLang()===l)return pickCourse(l);
 let c=D.courses.find(c=>c.l===l&&c.n==='Derslerim');if(!c){c={id:uid('c'),l,n:'Derslerim',at:Date.now()};D.courses.push(c)}return c.id}
// İçerik başka dile gittiyse uygulama da o dile geçer ki eklenen şey görünsün.
function lxLandLang(l){if(!LX_LANGS.includes(l))return false;lxLangAdd(l);if(D.lang===l)return false;D.lang=l;try{if(typeof ast!=='undefined')ast.deck=''}catch(e){}
 try{toast((typeof FLAG!=='undefined'&&FLAG[l]?FLAG[l]+' ':'')+((typeof LNAME!=='undefined'&&LNAME[l])||l.toUpperCase())+' içerik: '+((typeof LNAME!=='undefined'&&LNAME[l])||l.toUpperCase())+' bölümüne eklendi')}catch(e){}return true}
function splitLong(title,text){const paras=text.split(/\n\s*\n/),out=[];let cur='',n=0;
 for(const p of paras){const k=wc(p);if(n+k>LESSON_WORDS&&n>LESSON_WORDS*0.3){out.push(cur.trim());cur='';n=0}cur+=p+'\n\n';n+=k}
 if(cur.trim())out.push(cur.trim());return out.length<2?[{n:title,t:out[0]||text}]:out.map((t,i)=>({n:title+' · Bölüm '+(i+1),t}))}
let pdfLib=null;
function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error(src+' yüklenemedi'));document.head.append(s)})}
async function readPdf(file,prog){if(!pdfLib){await loadScript('lib/pdf.min.js');pdfLib=window.pdfjsLib;pdfLib.GlobalWorkerOptions.workerSrc='lib/pdf.worker.min.js'}
 const pdf=await pdfLib.getDocument({data:await file.arrayBuffer()}).promise;let text='';
 for(let i=1;i<=pdf.numPages;i++){prog(`PDF okunuyor… ${i}/${pdf.numPages}`);const c=await(await pdf.getPage(i)).getTextContent();let lastY=null,line='';const lines=[];
  for(const it of c.items){const y=Math.round(it.transform[5]);if(lastY!==null&&Math.abs(y-lastY)>2){lines.push(line);line=''}line+=it.str;if(it.hasEOL){lines.push(line);line='';lastY=null}else lastY=y}
  if(line)lines.push(line);
  // satırları paragraflara birleştir: kısa satır veya cümle sonu paragraf biter
  let para='';for(const l of lines){const s=l.trim();if(!s){if(para){text+=para+'\n\n';para=''}continue}para+=(para&&!para.endsWith('-')?' ':'')+s;if(/[.!?:"”]$/.test(s)&&s.length<60){text+=para+'\n\n';para=''}}
  if(para)text+=para+'\n\n'}
 const meta=await pdf.getMetadata().catch(()=>null),title=meta&&meta.info&&meta.info.Title||file.name.replace(/\.pdf$/i,'');
 text=tidy(text);if(wc(text)<20)throw new Error('Bu PDF\'de metin yok (taranmış sayfa olabilir). Şimdilik yalnızca metin içeren PDF\'ler okunabiliyor.');
 return{title,lessons:splitLong(title,text)}}
const xmlDoc=s=>new DOMParser().parseFromString(s,'application/xml');
function htmlText(html){const d=new DOMParser().parseFromString(html,'text/html');d.querySelectorAll('script,style,nav').forEach(e=>e.remove());
 /* v1087: HTML'de satır sonu boşluktur (bağlantı ayrı satıra düşmez); bağlantıdan önceki kayıp boşluk geri konur (a more ≠ amore) */{const tw=d.createTreeWalker(d.body||d,4);let n;while((n=tw.nextNode()))if(!n.parentElement?.closest('pre,textarea'))n.nodeValue=n.nodeValue.replace(/[ \t\r\n\u00a0]+/g,' ')}
 d.querySelectorAll('a').forEach(a=>{const p=a.previousSibling;if(p&&p.nodeType===3&&/\p{Ll}$/u.test(p.nodeValue)&&/^\p{Ll}/u.test(a.textContent)&&a.textContent.trim().includes(' '))a.before(' ')});
 d.querySelectorAll('br').forEach(e=>e.replaceWith('\n'));d.querySelectorAll('p,div,h1,h2,h3,h4,h5,h6,li,blockquote,tr').forEach(e=>{e.prepend('\n\n');e.append('\n\n')});
 return tidy((d.body?d.body.textContent:'').replace(/\n[ \t]+/g,'\n'))}
async function readEpub(file,prog){const z=await JSZip.loadAsync(file),cont=z.file('META-INF/container.xml');if(!cont)throw new Error('Geçerli bir EPUB değil.');
 const opfPath=xmlDoc(await cont.async('string')).querySelector('rootfile').getAttribute('full-path'),base=opfPath.includes('/')?opfPath.replace(/[^/]*$/,''):'';
 const opf=xmlDoc(await z.file(opfPath).async('string')),title=(opf.querySelector('metadata title, title')||{}).textContent||file.name.replace(/\.epub$/i,'');
 const man={};opf.querySelectorAll('manifest item').forEach(i=>man[i.getAttribute('id')]={href:i.getAttribute('href'),type:i.getAttribute('media-type'),props:i.getAttribute('properties')||''});
 const res=h=>decodeURIComponent((base+h).replace(/[^/]+\/\.\.\//g,''));
 let cover=null;const cid=(opf.querySelector('meta[name="cover"]')||{getAttribute:()=>null}).getAttribute('content'),ci=Object.values(man).find(m=>m.props.includes('cover-image'))||man[cid];
 if(ci&&/^image\//.test(ci.type)&&z.file(res(ci.href)))cover={name:'cover-'+Date.now()+'-'+ci.href.split('/').pop(),blob:new Blob([await z.file(res(ci.href)).async('arraybuffer')],{type:ci.type})};
 const items=[...opf.querySelectorAll('spine itemref')].map(r=>man[r.getAttribute('idref')]).filter(m=>m&&/html/.test(m.type));const lessons=[];let k=0;
 for(const m of items){prog(`EPUB okunuyor… ${++k}/${items.length}`);const f=z.file(res(m.href.split('#')[0]));if(!f)continue;const html=await f.async('string'),t=htmlText(html);if(wc(t)<40)continue;
  const d=new DOMParser().parseFromString(html,'text/html'),h=d.querySelector('h1')||d.querySelector('h2')||d.querySelector('h3')||d.querySelector('title'),name=(h&&h.textContent.replace(/\s+/g,' ').trim().slice(0,60))||'Bölüm '+(lessons.length+1);
  splitLong(name,t).forEach(x=>lessons.push(x))}
 if(!lessons.length)throw new Error('Kitapta okunabilir metin bulunamadı.');return{title,lessons,cover}}
async function readDocx(file){const z=await JSZip.loadAsync(file),d=z.file('word/document.xml');if(!d)throw new Error('Geçerli bir Word (.docx) dosyası değil. Eski .doc dosyalarını Word\'de .docx olarak kaydet.');
 const x=xmlDoc(await d.async('string')),W='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
 const text=[...x.getElementsByTagNameNS(W,'p')].map(p=>{let s='';for(const n of p.getElementsByTagNameNS(W,'*')){if(n.localName==='t')s+=n.textContent;else if(n.localName==='tab')s+=' ';else if(n.localName==='br')s+='\n'}return s}).join('\n\n');
 const title=file.name.replace(/\.docx$/i,'');return{title,lessons:splitLong(title,tidy(text))}}
async function readTxt(file){let s=await file.text();if(/\.srt$/i.test(file.name))s=s.replace(/\r/g,'').replace(/^\d+\n.*-->.*$/gm,'').replace(/<[^>]+>/g,'').replace(/\n{2,}/g,'\n').replace(/\n/g,' ');
 const title=file.name.replace(/\.\w+$/,'');return{title,lessons:splitLong(title,tidy(s))}}
let pendingImport=null;
// birden fazla ders paketi (.json) tek seferde: Başlangıç → Orta → İleri sırasıyla eklenir; her paket kendi hatasından bağımsız
// Bölünmüş paket: x-parca1.json… seçiliyse aynı içerikli büyük x.json atlanır (telefonda belleği zorlamasın, aynı dersler iki kez işlenmesin).
function packPick(js){const base=n=>n.replace(/\.json$/i,'').toLowerCase(),parts=new Set(js.map(f=>base(f.name)).filter(n=>/-par[cç]a\d+$/.test(n)).map(n=>n.replace(/-par[cç]a\d+$/,'')));const skip=js.filter(f=>parts.has(base(f.name)));return{use:js.filter(f=>!skip.includes(f)),skip}}
async function importMany(fs,el){const pp=packPick(fs.filter(f=>/\.json$/i.test(f.name))),js=pp.use,skipped=fs.length-js.length-pp.skip.length,m=$('#im');
 if(!js.length){if(m)m.textContent='Birden fazla dosya için .json ders paketlerini seç. PDF, EPUB, DOCX ve TXT dosyalarını tek tek ekle.';el.value='';return}
 const rk=n=>/ba[sş]lang[ıi]c|beginner/i.test(n)?0:/orta|inter/i.test(n)?1:/ileri|adv/i.test(n)?2:3;js.sort((a,b)=>rk(a.name)-rk(b.name)||a.name.localeCompare(b.name,'tr',{numeric:true}));
 const T={ok:0,nL:0,nU:0,nA:0,nT:0,bad:[]};busyBox('📚 '+js.length+' ders paketi','Başlıyor…');
 for(let i=0;i<js.length;i++){const f=js[i],t=document.getElementById('busyt');if(t)t.textContent=`${i+1}/${js.length} · ${f.name}`;busyPct(i/js.length);await new Promise(r=>setTimeout(r,60));
  try{const P=JSON.parse(await f.text());if(P&&P.kind==='kelime-durum'){importStatus(P);T.ok++;continue}if(!P||P.kind!=='kelime-dersleri'||!Array.isArray(P.courses))throw new Error('ders paketi değil');
   const r=importPackData(P);T.ok++;T.nL+=r.nL;T.nU+=r.nU;T.nA+=r.nA;T.nT+=r.nT||0}catch(e){T.bad.push(f.name+' ('+(e.message||e)+')')}}
 el.value='';try{libView='levels'}catch(e){}draw();
 busyDone(T.bad.length===js.length?'❌ Yüklenemedi':'✅ '+T.ok+' paket yüklendi',`${T.nL} yeni ders eklendi${T.nU?`, ${T.nU} ders güncellendi`:''}${T.nA?` (${T.nA} sesli)`:''}. Aynı dersler tek ders olarak birleşti.${T.nT?`<br>🎯 ${T.nT} dersin cümle zamanı LingQ'nun kendi zamanlarıyla yenilendi.`:''}${pp.skip.length?`<br><small>${pp.skip.map(f=>esc(f.name)).join(', ')} parçaları seçildiği için atlandı (aynı içerik).</small>`:''}${T.bad.length?`<br>⚠️ Yüklenemeyen: ${T.bad.map(esc).join(', ')}`:''}${skipped?`<br><small>${skipped} dosya .json olmadığı için atlandı; onları tek tek ekle.</small>`:''}`,T.bad.length===js.length)}
async function importFile(el){if(el.files&&el.files.length>1)return importMany([...el.files],el);const f=el.files[0],m=$('#im');if(!f)return;const prog=s=>m.textContent=s;prog('Okunuyor…');
 try{const ext=(f.name.match(/\.(\w+)$/)||[])[1]||'';if(ext.toLowerCase()==='json'){await importPack(f,prog);el.value='';return}const r=ext.toLowerCase()==='pdf'?await readPdf(f,prog):ext.toLowerCase()==='epub'?await readEpub(f,prog):ext.toLowerCase()==='docx'?await readDocx(f):await readTxt(f);
  pendingImport=r;const words=r.lessons.reduce((a,x)=>a+wc(x.t),0);
  m.innerHTML=`<div class="box"><b>${esc(r.title)}</b><br>${r.lessons.length} ders · ${words.toLocaleString('tr')} kelime<ol class="ilist">${r.lessons.slice(0,8).map(x=>`<li>${esc(x.n)} <small>(${wc(x.t)} kelime)</small></li>`).join('')}${r.lessons.length>8?'<li>…</li>':''}</ol>
  <label>Kurs adı<input id="ict" value="${esc(r.title)}"></label><small>Aynı adlı kurs varsa dersler onun sonuna eklenir.</small><div class="row"><button class="known" onclick="importGo()">İçe aktar</button></div></div>`}
 catch(e){m.textContent='Okunamadı: '+e.message}el.value=''}
async function importGo(){const r=pendingImport;if(!r)return;const l=lxTextLang(r.lessons.slice(0,6).map(x=>String(x.t||'').slice(0,3000)).join('\n'),lxPickedLang());const name=$('#ict').value.trim()||r.title;
 let c=D.courses.find(c=>c.l===l&&c.n===name);if(!c){c={id:uid('c'),l,n:name,at:Date.now()};D.courses.push(c)}
 let cover='';if(r.cover){try{await putImgs([[r.cover.name,r.cover.blob]]);cover=r.cover.name}catch(e){}}
 const added=[];r.lessons.forEach((x,i)=>{const lesson={id:uid('t'),l,c:c.id,n:x.n,t:x.t,cover:i===0?cover:'',src:'file'};D.texts.push(lesson);added.push(lesson)});
 if(cover)c.cover=cover;pendingImport=null;const moved=lxLandLang(l);save();queueLessonCovers(added);queueLessonTranslations(added);if(!moved)toast(r.lessons.length+' ders eklendi');openC(c.id)}
// Android paylaş menüsünden gelen metin (paylaşım hedefi)
function sharedIn(){const p=new URLSearchParams(location.search);if(!p.has('text')&&!p.has('url'))return;const t=[p.get('text'),p.get('url')].filter(Boolean).join('\n');history.replaceState(null,'',location.pathname);
 const ym=t.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})[^\s]*/);if(ym){const i=D.texts.findIndex(x=>ytId(x)===ym[1]);if(i>=0){const tm=(ym[0].match(/[?&#]t=([\dhms]+)/)||[])[1];let sec=0;if(tm){if(/^\d+s?$/.test(tm))sec=parseInt(tm);else{const g=k=>+((tm.match(new RegExp('(\\d+)'+k))||[])[1]||0);sec=g('h')*3600+g('m')*60+g('s')}}
  const x=D.texts[i];if(sec){x.vt=sec;x.fin=0;window._sharedPos=x.id}save();openL(i);toast(sec?`▶ ${x.n||'Ders'} · ${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}'den devam`:'▶ Ders açıldı (paylaşımda zaman yoktu: YouTube\'da Paylaş → "Başlangıç" kutusunu işaretle)');return}}
 tab='add';draw();if($('#t')){$('#t').value=t;$('#n').value=p.get('title')||'';$('#t').scrollIntoView()}}

// Ders paketi (.json): LingQ'dan aktarılan kurslar; YouTube bağlantısı, zaman damgalı cümleler ve Türkçe çevirilerle
async function importPack(f,prog){busyBox('📄 '+f.name,'Okunuyor…');let P;try{P=JSON.parse(await f.text())}catch(e){busyDone('❌ Yüklenemedi','Dosya okunamadı (JSON değil).',true);return}if(P&&P.kind==='kelime-durum'){const r=importStatus(P);prog(r);draw();busyDone('✅ Yükleme başarılı',r);return}if(!P||P.kind!=='kelime-dersleri'){busyDone('❌ Yüklenemedi','Bu dosya bir ders paketi ya da kelime listesi değil.',true);return}if(!P||P.kind!=='kelime-dersleri'||!Array.isArray(P.courses))throw new Error('Bu dosya bir ders paketi değil');
 const r=importPackData(P);prog(r.nL+' ders eklendi');if(r.first)openC(r.first);busyDone('✅ Yükleme başarılı',`${r.nL} ders eklendi${r.nU?`, ${r.nU} ders güncellendi`:''}${r.nA?` (${r.nA} sesli)`:''}. Kütüphane'de kursun açıldı.${r.nT?`<br>🎯 ${r.nT} dersin cümle zamanı LingQ'nun kendi zamanlarıyla yenilendi.`:''}`)}
// Cümle listesi ([metin, çeviri]) -> dersin cümle indeksine göre çeviri haritası
function packTrs(o,sents){const ss=sentsOf(o),trs={};let pos=0;for(const[t,tr]of sents){const p=pos+Math.max(0,t.search(/\p{L}/u));pos+=t.length+1;if(!tr)continue;const k=ss.findIndex(([a,b])=>p>=a&&p<b);if(k<0)continue;trs[k]=trs[k]?trs[k]+' '+tr:tr}return trs}
// Dersin videosunu altyazılarıyla aç (YouTube + cümle zamanları)
function openVidLesson(i){const x=D.texts[i];if(!x||!x.yt)return;tab='vid';draw();$('#l').value=x.l;$('#yt').value=x.yt;cues=(x.cues||[]).map(c=>({a:c.a,z:c.z,t:c.t,tr:c.tr}));cue=null;loadYT().then(()=>{$('#sub').textContent=cues.length?'Video hazır. Oynat; cümleler burada akar.':'Video hazır.'})}

// LingQ'daki bilinen ve yok sayılan kelimeler: depoda olmayanlar eklenir (kart olmaz), kartlara/seviyelere dokunulmaz
function importStatus(P){let kn=0,ig=0;for(const l of Object.keys(P.langs||{})){const L=P.langs[l];
 for(const w of L.known||[]){const k=wkey(l,w);if(!k.slice(3))continue;const o=D.words[k];if(!o){D.words[k]={w,s:2,src:'lingq-known'};kn++}else if(!o.s){o.s=2;kn++}}
 for(const w of L.ignored||[]){const k=wkey(l,w);if(!k.slice(3))continue;const o=D.words[k];if(!o){D.words[k]={w,s:3,src:'lingq-ign'};ig++}else if(!o.s){o.s=3;ig++}}}
 try{fixPossIgnored()}catch(e){}save();try{lxStatBase(1)}catch(e){}return`✅ ${kn.toLocaleString('tr')} bilinen, ${ig.toLocaleString('tr')} yok sayılan kelime eklendi`}


// Prefer the video's existing caption track. Gemini is an explicit fallback
// when the caption service cannot supply a track.
function youtubeVideoId(value){try{const u=new URL(value);const host=u.hostname.toLowerCase().replace(/^www\./,'');if(host==='youtu.be')return /^[\w-]{11}$/.test(u.pathname.slice(1).split('/')[0])?u.pathname.slice(1).split('/')[0]:null;if(host==='youtube.com'||host==='m.youtube.com'||host==='music.youtube.com'){const id=u.searchParams.get('v')||u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]{11})(?:\/|$)/)?.[1];return id&&/^[\w-]{11}$/.test(id)?id:null}}catch(_){}return null}
function youtubeTranscriptCues(items){if(!Array.isArray(items))throw new Error('Zaman damgalı cümleler alınamadı.');const seconds=v=>{if(typeof v==='number')return v;const parts=String(v||'').trim().split(':');if(!parts.length||parts.length>3||parts.some(p=>!/^\d+(?:\.\d+)?$/.test(p)))return NaN;return parts.reduce((n,p)=>n*60+Number(p),0)};const out=items.map(c=>({a:seconds(c.a??c.start),z:seconds(c.z??c.end),t:String(c.t??c.text??'').replace(/<[^>]*>/g,'').trim()})).filter(c=>Number.isFinite(c.a)&&c.a>=0&&Number.isFinite(c.z)&&c.z>c.a&&c.t.length>0&&c.t.length<800).sort((a,b)=>a.a-b.a);if(!out.length)throw new Error('Okunabilir zaman damgalı metin çıkmadı. SRT/VTT dosyasıyla deneyebilirsin.');return out}
const YT_CAP_KEY='lexora-youtube-caption-key';
/* v1055: YouTube dersinin altyazısı anahtar ister; bu, video seçilmeden önce söylenir (ekleme ekranı, Güncel'deki YouTube araması ve önizleme) */
function lxYtKeyMiss(){try{return!youtubeCaptionKey()&&!aiCfg().key}catch(e){return!youtubeCaptionKey()}}
/* v1234 (L57): konukta anahtar istenmez; altyazıyı sahibin Lexora'sı alır (konukyt.js) */const lxYtViaOwner=()=>!!(window.lxKonukYt&&lxKonukYt.on());
function lxYtKeyNote(){if(lxYtViaOwner())return`<p class="lx-ytkey" role="note">Anahtar gerekmez. Dersi ekle’ye dokun; video hemen kaydolur, yazısı hazırlanınca derse kendiliğinden gelir.</p>`;if(lxYtKeyMiss()&&typeof lxGuest==='function'&&lxGuest())return`<p class="lx-ytkey" role="note"><b>Önce Google hesabınla bağlan.</b> Bağlanınca videonun yazısı senin için hazırlanır; anahtar gerekmez. Bağlanmadan yalnız video kaydedilir.</p>`;return lxYtKeyMiss()?`<p class="lx-ytkey" role="note"><b>Önce bir kez anahtar gerekir.</b> Altyazıyı almak için Ayarlar’daki “YouTube’un kendi altyazısı” bölümüne Supadata ya da yapay zekâ bölümüne Gemini anahtarı kaydet. Anahtarsız yalnız video kaydedilir.</p>`:''}
function youtubeCaptionKey(){return localStorage.getItem(YT_CAP_KEY)||''}
function saveYoutubeCaptionKey(inputId='ytCapKey'){const el=document.getElementById(inputId),key=el?.value.trim()||'';if(!el)return;if(key)localStorage.setItem(YT_CAP_KEY,key);else localStorage.removeItem(YT_CAP_KEY);el.value='';const m=document.getElementById(inputId==='ytCapKey'?'lessonYtStatus':'ytCapSettingsStatus');if(m)m.textContent=key?'Altyazı anahtarı bu cihazda kaydedildi.':'Altyazı anahtarı bu cihazdan silindi.';const hint=document.getElementById('lessonYtKeyState');if(hint)hint.textContent=key?'✅ Altyazı anahtarı bu cihazda kayıtlı.':'Altyazı anahtarı henüz kayıtlı değil.'}
function youtubeNativeCues(data){
 const rows=Array.isArray(data.content)?data.content:data.transcript;
 if(!Array.isArray(rows))throw new Error('Zamanlı altyazı alınamadı.');
 const cues=youtubeTranscriptCues(rows.map(s=>({a:Number(s.offset)/1000,z:(Number(s.offset)+Number(s.duration))/1000,t:s.text})));
 // Rolling captions often remain visible after the next line starts.
 for(let i=1;i<cues.length;i++){
  const prev=cues[i-1],next=cues[i];
  if(next.a>prev.a&&prev.z>next.a)prev.z=next.a;
 }
 return cues;
}
function ytAutoTranscript(){
 return localStorage.getItem('lexora-yt-auto-transcript')!=='off';
}
function ytCaptionPreference(){
 return `<label style="display:flex;align-items:center;gap:8px;margin:8px 0">
 <input type="checkbox" style="width:auto;flex:none" ${ytAutoTranscript()?'checked':''}
 onchange="localStorage.setItem('lexora-yt-auto-transcript',this.checked?'on':'off')">
 <span>Hazır altyazı yoksa konuşmayı otomatik yazıya dök</span></label>
 <small class="lx-add-desc">Ses dökümü ek kredi kullanabilir. Kapalıyken yalnızca hazır altyazı aranır.</small>`;
}
async function youtubeTranscriptCaptions(id,l,auto=ytAutoTranscript(),progress=()=>{}){
 const key=youtubeCaptionKey();
 if(!key)throw new Error('Altyazı servisi anahtarı kayıtlı değil.');
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),600000);
 let retried=false;
 let url='https://api.supadata.ai/v1/transcript?url='+encodeURIComponent('https://www.youtube.com/watch?v='+id)
   +'&lang='+encodeURIComponent(l)+'&mode='+(auto?'auto':'native')+'&text=false';
 try{
  for(let attempt=0;attempt<130;attempt++){
   const r=await fetch(url,{headers:{'x-api-key':key},signal:controller.signal});
   let data=await r.json().catch(()=>null);
   if(!data)throw new Error('Altyazı servisi okunabilir yanıt vermedi.');
   if(r.ok&&(r.status===202||['queued','active','processing','pending','running'].includes(data.status))){
    if(data.jobId)url='https://api.supadata.ai/v1/transcript/'+encodeURIComponent(data.jobId);
    if(!url.includes('/transcript/'))throw new Error('Altyazı işlem numarası alınamadı.');
    progress('Zamanlı altyazı hazırlanıyor… Uzun videolarda bu işlem birkaç dakika sürebilir.');
    await new Promise(ok=>setTimeout(ok,Math.min(5000,1000+attempt*500)));
    continue;
   }
   if(r.status===206)throw new Error('Bu video için hazır altyazı bulunamadı.');
   if(!r.ok||data.status==='failed')throw new Error(data.details||data.message||data.error?.details||data.error?.message||'Altyazı servisi HTTP '+r.status);
   if(data.status==='completed'&&data.result)data=data.result;
   if(data.lang&&!data.lang.toLowerCase().startsWith(l)){
    // Servis başka dili döndürdü: istenen dil listede varsa tam koduyla (en-US, en-GB…) bir kez daha iste
    const av=(data.availableLangs||[]).map(String),hit=av.find(x=>x.toLowerCase().startsWith(l));
    if(hit&&!retried){retried=true;url='https://api.supadata.ai/v1/transcript?url='+encodeURIComponent('https://www.youtube.com/watch?v='+id)+'&lang='+encodeURIComponent(hit)+'&mode=native&text=false';continue}
    const got=String(data.lang).toLowerCase().slice(0,2);
    // v683: videoda istenen dil yok ama öğrenilen başka bir dilde altyazı var: o dilin dersi olarak alınır
    if(!hit&&lxLangIs(got))return {title:'',cues:youtubeNativeCues(data),src:'youtube-captions',lang:got};
    const LN=lxLangMap('n');
    throw new Error('Ders dili '+(LN[l]||l)+' seçili ama bu videoda '+(LN[l]||l)+' altyazı '+(hit?'alınamadı':'yok')+'. Videodaki diller: '+(av.length?av:[data.lang]).join(', ')+'. ');
   }
   return {title:'',cues:youtubeNativeCues(data),src:'youtube-captions'};
  }
  throw new Error('Altyazı servisi zaman aşımına uğradı.');
 }catch(e){
  if(controller.signal.aborted)throw new Error('Altyazı işlemi 10 dakika içinde tamamlanmadı.');
  throw e;
 }finally{clearTimeout(timer)}
}
async function youtubeTranscriptGemini(id,l){const c=aiCfg();if(!c.key)throw new Error('Otomatik döküm için Ayarlar → Gemini bölümüne API anahtarı ekle.');const model=c.txt||'gemini-flash-latest',url='https://www.youtube.com/watch?v='+id,language=lxLangEn(l);const prompt=`Listen to the public YouTube video and transcribe its speech verbatim in the original spoken language (expected ${language}; if the speech is English, German or Russian instead, transcribe that language). Return EVERY spoken sentence in order with start and end times in seconds. Never invent content or timestamps. Do not translate. Return JSON only: {"title":"short descriptive title","cues":[{"a":0.0,"z":2.5,"t":"spoken words"}]}. If the audio cannot be accessed or there is no English, German or Russian speech, return {"cues":[]}.`;const j=await gemFetch(`models/${model}:generateContent`,{contents:[{role:'user',parts:[{fileData:{fileUri:url}},{text:prompt}]}],generationConfig:{responseMimeType:'application/json',temperature:0,maxOutputTokens:16384}});const raw=(j.candidates?.[0]?.content?.parts||[]).map(p=>p.text||'').join('');let data;try{data=JSON.parse(raw.replace(/^```(?:json)?\s*|\s*```$/g,''))}catch(_){throw new Error('Otomatik döküm tamamlanamadı veya yanıt eksik geldi. Kısa video ya da SRT/VTT dosyası dene.')}return{title:String(data.title||'').slice(0,120),cues:youtubeTranscriptCues(data.cues)}}
function ytHasCaptions(lesson){
 return Array.isArray(lesson?.cues)&&lesson.cues.some(q=>q&&String(q.t||'').trim()&&Number.isFinite(+q.a)&&+q.a>=0);
}
function ytLessonMatch(id,l){
 const matches=t=>t&&t.l===l&&youtubeVideoId(t.yt||'')===id;
 // Prefer a usable lesson even if an earlier import left a blank record.
 const ready=D.texts.find(t=>matches(t)&&ytHasCaptions(t)&&!t.ytPending);
 if(ready)return ready;
 return D.texts.find(t=>matches(t)&&(t.ytPending||(!String(t.t||'').trim()&&!t.au&&!t.cues?.length)));
}
// Sağlayıcı hata metinlerini kısa, anlaşılır Türkçeye çevirir (uzun İngilizce fatura metni ekrana dökülmesin)
function ytErrTr(m){m=String(m||'');const out=[];
 if(/Supadata:[^|]*(invalid api key|unauthori[sz]ed|401|403)/i.test(m))out.push('Supadata anahtarı geçersiz. Ayarlar → Altyazı ve ses araçları bölümünden anahtarı yeniden gir.');
 else if(/Supadata:[^|]*(limit|quota|credit|402|429)/i.test(m))out.push('Supadata kredisi/limiti dolmuş.');
 if(/Gemini:.*(prepayment credits are depleted|billing|quota|RESOURCE_EXHAUSTED|429)/i.test(m))out.push('Gemini kredisi bitmiş (AI Studio → Billing).');
 else if(/Gemini:.*(api key not valid|API_KEY_INVALID|401|403)/i.test(m))out.push('Gemini anahtarı geçersiz.');
 return out.length?out.join(' '):m.slice(0,300)}
async function importYoutubeLesson(videoOnly=false,trigger=null){
 const form=trigger?.closest('.lx-youtube-import')||document;
 const field=form.querySelector('#lessonYtUrl')||form.querySelector('#yt');
 const id=youtubeVideoId(field?.value.trim()),status=form.querySelector('#lessonYtStatus'),button=form.querySelector('#lessonYtImport');
 const active=()=>button.isConnected&&field.isConnected&&youtubeVideoId(field.value.trim())===id;
 function openTarget(lesson){
  if(!active())return;
  const i=D.texts.indexOf(lesson);
  if(i<0||youtubeVideoId(lesson.yt)!==id||lesson.l!==l){
   status.textContent='Video bağlantısı değişti. Dersi tekrar ekle.';return;
  }
  clearInterval(yti);
  if(yp?.destroy)try{yp.destroy()}catch(_){}
  yp=null;
  vlStop();
  vlCarry=null;
  openL(i);
 }
 if(!status||!button)return;
 if(!id){status.textContent='Geçerli bir YouTube bağlantısı yapıştır.';return}
 if(button.disabled)return;
 let l=document.querySelector('#l')?.value||lang();const name=form.querySelector('#lessonYtName')?.value.trim();
 let found=LX_LANGS.map(x=>ytLessonMatch(id,x)).find(t=>t&&ytHasCaptions(t)&&!t.ytPending)||ytLessonMatch(id,l)||LX_LANGS.map(x=>ytLessonMatch(id,x)).find(Boolean);if(found)l=found.l;
 const pending=found&&(found.ytPending||!ytHasCaptions(found));
 const local0=field.lxCaptions,viaOwner=!videoOnly&&lxYtViaOwner()&&local0?.id!==id;
 if(viaOwner&&pending){lxKonukYt.ask(found);toast('Altyazı istendi; hazır olunca derse kendiliğinden gelir.',6000);openTarget(found);return}
 if(viaOwner)videoOnly=true;
 if(found&&(!pending||videoOnly)){status.textContent='Bu video zaten derste kayıtlı; mevcut ders açıldı.';openTarget(found);return}
 // A pasted key must work when the user presses the lesson button directly.
 const keyInput=document.querySelector('#ytCapKey'),draftKey=keyInput?.value.trim();
 if(draftKey){localStorage.setItem(YT_CAP_KEY,draftKey);keyInput.value='';const hint=document.querySelector('#lessonYtKeyState');if(hint)hint.textContent='✅ Altyazı anahtarı bu cihazda kayıtlı.'}
 const auto=ytAutoTranscript();
 const local=field.lxCaptions;
 const manual=local?.id===id?local.cues:null;
 if(!manual&&!videoOnly&&lxYtKeyMiss()&&typeof lxGuest==='function'&&lxGuest()){status.textContent='Videonun yazısı için önce Google hesabınla bağlan. İstersen “Yalnızca videoyu kaydet”e dokun.';return}
 if(!manual&&!videoOnly&&!youtubeCaptionKey()&&!auto){status.textContent='Hazır altyazı için Supadata anahtarını kaydet veya otomatik dökümü aç.';return}
 if(!manual&&!videoOnly&&!youtubeCaptionKey()&&!aiCfg().key){status.textContent='Otomatik altyazı için Supadata veya Gemini anahtarı gerekiyor. Ayarlar’da kayıtlı anahtarı kontrol et.';return}
 const fallback=form.querySelector('#lessonYtOnly');
 if(fallback)fallback.disabled=true;
 button.disabled=true;status.textContent=youtubeCaptionKey()?'Supadata altyazısı alınıyor…':'Gemini video dökümü hazırlanıyor…';
 try{
  let result,captionError='';
  if(videoOnly)result={cues:[],src:'youtube-video'};
  else if(manual)result={cues:youtubeTranscriptCues(manual),src:'youtube-srt'};
  else if(youtubeCaptionKey()){try{result=await youtubeTranscriptCaptions(id,l,auto,msg=>{status.textContent=msg})}catch(e){captionError=e.message||String(e)}}
  if(!result&&auto&&aiCfg().key&&button.isConnected){
   status.textContent=captionError?'Supadata: '+captionError+' · Gemini deneniyor…':'Gemini video dökümü hazırlanıyor…';
   try{result={...await youtubeTranscriptGemini(id,l),src:'youtube-gemini'}}
   catch(e){throw new Error((captionError?'Supadata: '+captionError+' | ':'')+'Gemini: '+(e.message||e))}
  }
  if(!result)throw new Error('Supadata: '+(captionError||'Altyazı servisi yanıt vermedi.'));
  if(!active()){status.textContent='Bağlantı değişti. Yeni video için Dersi ekle’ye dokun.';return}
  // v683: dersin dili altyazının dilidir (seçili dil değil)
  {const dl=result.cues.length?lxTextLang(result.cues.slice(0,400).map(c=>c.t).join(' '),result.lang||l):l;
   if(dl!==l){const other=ytLessonMatch(id,dl);if(other&&ytHasCaptions(other)&&!other.ytPending){lxLandLang(dl);openTarget(other);return}if(found&&found.l===l){found.l=dl;if(found.c&&courseOf(found.c)&&courseOf(found.c).l!==dl)found.c=lxCourseFor(dl)}l=dl}}
  const x={id:uid('t'),l,n:name||result.title||'YouTube dersi · '+id,t:result.cues.map(c=>c.t).join('\n'),yt:'https://www.youtube.com/watch?v='+id,cues:result.cues,src:result.src};
  if(videoOnly)x.ytPending=true;
  if(viaOwner)x.ytAsk=Date.now();
  const current=ytLessonMatch(id,l);
  if(current&&ytHasCaptions(current)&&!current.ytPending){openTarget(current);return}
  if(current!==found){status.textContent='Ders listesi değişti. Lütfen tekrar dene.';return}
  const saved=pending?found:x;
  if(pending){
   Object.assign(saved,{t:x.t,cues:x.cues,src:x.src,mt:Date.now()});
   delete saved.ytPending;
  }else{
   x.c=lxCourseFor(l);
   D.texts.push(x);
  }
  lxLandLang(l);
  save();
  if(viaOwner){lxKonukYt.ask(saved);toast('Video eklendi. Yazısı hazırlanıyor; hazır olunca derse kendiliğinden gelir.',7000)}
  if(!videoOnly)queueLessonTranslations([saved]);
  openTarget(saved)
 }catch(e){status.textContent='Ders eklenemedi: '+ytErrTr(e.message||e)+' İstersen videoyu altyazısız ekleyebilir ya da SRT/VTT dosyası yükleyebilirsin.'}
 finally{button.disabled=false;if(fallback)fallback.disabled=false}
}

// Automatic per-sentence & subtitle Turkish translation for added lessons
const _trActive=new WeakMap();
// Çeviri geçerli mi? (boş, sadece rakam, sağlayıcı hata/kota mesajı, kaynakla aynı ya da çok uyumsuz uzunluk olmasın)
window.trOk=function(src,tr){src=String(src||'').trim();tr=String(tr||'').trim();if(!tr)return false;if(/MYMEMORY|QUERY LENGTH|INVALID LANGUAGE|PLEASE SELECT|NO CONTENT|TRANSLATED\.NET/i.test(tr))return false;
 const sl=(src.match(/\p{L}/gu)||[]).length,tl=(tr.match(/\p{L}/gu)||[]).length;if(sl>=3&&tl<2)return false;if(sl>=12&&(tr.length<src.length*.25||tr.length>src.length*4))return false;if(sl>=25&&tr.toLowerCase()===src.toLowerCase())return false;return true};
async function sentGtx(line,sl,target){if(sl==='en'&&target==='tr'&&typeof lxContr==='function'){const c=lxContr(line);if(c)return c.gl}const ac=new AbortController(),t=setTimeout(()=>ac.abort(),9000);try{const r=await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl='+sl+'&tl='+target+'&q='+encodeURIComponent(line),{signal:ac.signal});if(!r.ok)return'';const j=await r.json();return((j&&j[0])||[]).map(p=>p&&p[0]||'').join('').trim()}catch(e){return''}finally{clearTimeout(t)}}
async function sentMyMemory(line,sl,target){try{const r=await getJ('https://api.mymemory.translated.net/get?q='+encodeURIComponent(line)+'&langpair='+sl+'|'+target);return String(r&&r.responseData&&r.responseData.translatedText||'').trim()}catch(e){return''}}
// v907: Google satırları tek istekte (satır sonuyla ayrılmış, bağlam korunur); satır sayısı tutmazsa tek tek.
async function gtxLines(lines,sl,target){const out=lines.map(()=>''),run=async ix=>{if(!ix.length)return;if(ix.length>1){const r=(await sentGtx(ix.map(i=>lines[i]).join('\n'),sl,target)).split('\n');if(r.length===ix.length){ix.forEach((i,j)=>{out[i]=r[j].trim()});return}}for(const i of ix)out[i]=await sentGtx(lines[i],sl,target)};
 let b=[],n=0;for(let i=0;i<lines.length;i++){const s=lines[i];if(!s)continue;if(sl==='en'&&target==='tr'&&typeof lxContr==='function'&&lxContr(s)){out[i]=await sentGtx(s,sl,target);continue}if(b.length&&n+s.length>1400){await run(b);b=[];n=0}b.push(i);n+=s.length+1}await run(b);return out}
window.gtxLines=gtxLines;
async function translateBatchToTr(lines,lang,target='tr'){
  const sl=/^[a-z]{2}$/.test(String(lang||''))?lang:'en';/* v907: Yunanca vb. İngilizce sanılıyordu */
  const clean=lines.map(s=>String(s||'').replace(/\s+/g,' ').trim());
  // 1. Try configured AI (Claude/Gemini) if key exists
  if(typeof aiJson==='function'&&typeof aiCfg==='function'&&(aiCfg().key||cOn())){
    try{
      const languages={tr:'Turkish',en:'English',de:'German',ru:'Russian',el:'Greek',fr:'French',es:'Spanish',it:'Italian'};
      const prompt='Translate each '+(languages[sl]||('"'+sl+'"'))+' sentence/subtitle into natural '+languages[target]+'. Keep the exact same array length and order. Return JSON array of strings only.\n'+JSON.stringify(clean);
      const res=await aiJson(prompt);
      const arr=Array.isArray(res)?res:(res&&Array.isArray(res.translations)?res.translations:null);
      if(arr&&arr.length===clean.length)return arr.map((x,i)=>{x=String(x||'').trim();return window.trOk(clean[i],x)?x:''});
    }catch(e){}
  }
  // 2. Fallback to the existing translator or a direct language pair.
  // v907: ÖNCE Google. MyMemory (gönüllü çeviri belleği) başka bağlamın cümlesini getirebiliyor; yalnız Google yanıt vermezse yedek.
  const out=[],G=await gtxLines(clean,sl,target);
  for(let i=0;i<clean.length;i++){
    const line=clean[i];let tr=line?G[i]:'';
    if(line&&!window.trOk(line,tr)){tr=await sentMyMemory(line,sl,target);if(!window.trOk(line,tr))tr=''}
    out.push(String(tr||'').trim());
  }
  return out;
}
// v992 (Pilot 26.12, kılavuz L19): ÇEVİRİ PARMAK İZİ. "Derste kelime ekleyip çıkarınca çeviri düğmesi değişikliği fark etsin, çeviriyi yeni metne göre yapsın."
// Her çeviri, çevrildiği cümlenin parmak iziyle durur: cue.trh (cues[].tr), x.trh (x.trs), x.translations[dil].ch / .sh (öbür hedef diller).
// lxTrFresh(x): izi tutmayan (cümlesi değişmiş) çeviri silinir → çeviri düğmesi yalnız o cümleleri yeniden çevirir. Yeri değişen ama metni aynı cümle çevirisini yeni yerinde korur;
// aynı cümle derste iki kez geçerse çeviri paylaşılır. İzi olmayan eski çeviri o anki metinle damgalanır (kabul edilir). My Mistakes (src hatalar) çevirisi hata kaydından gelir: dokunulmaz.
// Kullanıcının elle yazdığı çeviri (cue.trM, Dersi düzenle) cümlesi aynı kaldıkça korunur; çeviri denetimi (lxTrCheck) onu değiştirmez.
const trN=s=>String(s==null?'':s).replace(/\s+/g,' ').trim();
window.lxTrSig=function(s){s=trN(s);let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)+s.length.toString(36)};
// store {i:çeviri}, hs {i:iz}, src [şimdiki cümleler]. Döner {a: damgalanan, d: silinen, m: taşınan/paylaşılan}
function trMapFresh(store,hs,src){const r={a:0,d:0,m:0},sig=src.map(s=>trN(s)?lxTrSig(s):''),pool=new Map(),keep=new Map();
 for(const k of Object.keys(store)){const i=+k,v=store[k],s=hs[k];
  if(!v||!(i>=0&&i<src.length&&sig[i])){if(v&&s){if(!pool.has(s))pool.set(s,[]);pool.get(s).push(v)}delete store[k];delete hs[k];r.d++;continue}
  if(s==null){hs[k]=sig[i];r.a++;if(!keep.has(sig[i]))keep.set(sig[i],v);continue}
  if(s===sig[i]){if(!keep.has(s))keep.set(s,v);continue}
  if(!pool.has(s))pool.set(s,[]);pool.get(s).push(v);delete store[k];delete hs[k];r.d++}
 for(const k of Object.keys(hs))if(!(k in store))delete hs[k];
 sig.forEach((s,i)=>{if(!s||store[i])return;const a=pool.get(s);let v=a&&a.length?a.shift():keep.get(s);if(v){store[i]=v;hs[i]=s;keep.set(s,v);r.m++}});return r}
/* v1163 (O91, Pilot 28.12 21:46): ÇEVİRİ KANITI. Hazır çeviri kelimenin anlamını seçtirmeden önce gerçekten bu cümlenin mi diye bakılır: sayılar ve özel adlar iki dilde aynı yazılır. */
const TRK=s=>new Set(String(s||'').match(/\d+|(?<![\p{L}\p{N}])\p{Lu}\p{L}{2,}/gu)||[]),TRST=/^(?:The|This|That|These|Those|There|They|She|Her|His|Its|When|What|Where|Who|Why|How|And|But|For|With|From|After|Before|While|Some|Many|Most|Der|Die|Das|Ein|Eine|Und|Aber|Wir|Sie|Ich|Bir|Bu|Şu|Ama|Ancak|İki|Daha|Her|Yeni|Ayrıca)$/;
function trSc(a,b){if(!a||!b)return 0;const A=[...TRK(a)].filter(t=>!TRST.test(t)),B=[...TRK(b)].filter(t=>!TRST.test(t)),h=A.filter(t=>B.includes(t)).length,q=b.length/a.length;return h?2*h:(A.length&&B.length?-1:0)+(q>.45&&q<2.2?.5:-.5)}
window.lxTrTrust=(s,t)=>{try{s=trN(s);t=trN(t);if(!s||!t)return false;const q=t.length/s.length;if(s.length>60&&q<.25||s.length>25&&q>4)return false;const n=x=>new Set((x.match(/\d+/g)||[]).filter(z=>z.length>1)),A=n(s),B=n(t);/* yalnız sayılar: ülke ve kurum adları Türkçede değişir, onlarla eleme yapılmaz */const a=(s.match(/(?<=\p{Ll},?\s)\p{Lu}\p{L}{3,}/gu)||[]);return!(A.size&&B.size)||[...A].some(z=>B.has(z))||a.some(z=>t.includes(z.slice(0,5)))}catch(e){return true}};
/* v1039'da cümle bölme düzeldi ("Manni L. Perez" artık iki cümle değil); daha önce çevrilmiş derste çeviriler sonraki cümlelere kaymıştı. Eski bölmeyle yerleri bulunur, yalnız açıkça daha iyi oturuyorsa taşınır. */
function trOld(x){const T=x.t,raw=[],re=/[^.!?\n]*(?:[.!?]+["'”’)«»]*|\n+|$)[ \t]*/g;let m;while((m=re.exec(T))&&m[0]){if(/\p{L}/u.test(m[0]))raw.push(m.index);if(re.lastIndex>=T.length)break}return raw}
window.lxTrHeal=function(x){try{if(!x||!x.t||x.tro||x.src==='hatalar'||!x.trs||typeof x.trs!=='object'||typeof sentsOf!=='function')return 0;const S=sentsOf(x),O=trOld(x);x.tro=1;if(O.length<=S.length||!Object.keys(x.trs).length)return 0;const s=S.map(([a,b])=>trN(x.t.slice(a,b))),N={};let k=0;O.forEach((p,j)=>{while(k<S.length-1&&p>=S[k][1])k++;const v=x.trs[j];if(v)N[k]=N[k]?N[k]+' '+v:v});
  let a=0,b=0,w=0;for(let i=0;i<S.length;i++){const o=x.trs[i]||'',n=N[i]||'';if(o===n)continue;const p=trSc(s[i],o),q=trSc(s[i],n);a+=p;b+=q;if(q>p&&q>=2)w++}if(!(w>=2&&b>=a+4&&b>a*1.5))return 0;
  const H={};for(const i in N)H[i]=lxTrSig(s[i]);x.trs=N;x.trh=H;if(x.translations)for(const g in x.translations){const z=x.translations[g];if(z&&z.sentences){z.sentences={};z.sh={}}}
  /* yanlış çeviriden çıkarılmış geçici kelime kararları silinir; kullanıcının ve yapay zekânın kararı kalır */const C=D.ctxSense||{},Q=new Set();s.forEach(q=>{const key=ctxSenseKey(x.l,'x',q);Q.add(key.slice(key.indexOf('|')))});for(const c in C){const v=C[c];if(v&&!v.u&&!v.a&&c.startsWith(x.l+':')&&Q.has(c.slice(c.indexOf('|')).split('#')[0]))delete C[c]}
  x.mt=Date.now();return 1}catch(e){console.error(e);return 0}};
(function run(i){if(!window.booted||typeof D==='undefined'||!Array.isArray(D.texts))return setTimeout(()=>run(0),3000);const L=D.texts,t0=Date.now();let n=window._trHn||0;for(;i<L.length&&Date.now()-t0<25;i++)if(L[i]&&!L[i].tro&&L[i].trs)n+=lxTrHeal(L[i]);window._trHn=n;if(i<L.length)return setTimeout(()=>run(i),60);if(n){try{DV++}catch(e){}save();if(tab==='lesson')try{lxRerender()}catch(e){}}})(0);
window.lxTrFresh=function(x,o){o=o||{};if(!x||x.src==='hatalar'||typeof sentsOf!=='function')return 0;lxTrHeal(x);let a=0,d=0,m=0;const add=r=>{a+=r.a;d+=r.d;m+=r.m};
 try{const C=Array.isArray(x.cues)?x.cues:[],cs=C.map(q=>q&&trN(q.t)?lxTrSig(q.t):''),pool=new Map(),keep=new Map();
  C.forEach((q,i)=>{if(!q||!q.tr)return;const s=cs[i];if(q.trh==null){if(s){q.trh=s;a++}}else if(q.trh!==s){(pool.get(q.trh)||pool.set(q.trh,[]).get(q.trh)).push(q.tr);delete q.tr;delete q.trh;delete q.trM;d++;return}if(s&&!keep.has(s))keep.set(s,q.tr)});
  C.forEach((q,i)=>{const s=cs[i];if(!q||q.tr||!s)return;const p=pool.get(s),v=p&&p.length?p.shift():keep.get(s);if(v){q.tr=v;q.trh=s;m++}});
  const S=x.t?sentsOf(x).map(([b,e])=>String(x.t).slice(b,e).trim()):[];
  if(x.trs&&typeof x.trs==='object'){x.trh=x.trh&&typeof x.trh==='object'?x.trh:{};add(trMapFresh(x.trs,x.trh,S))}
  const T=x.translations;if(T&&typeof T==='object')for(const lg of Object.keys(T)){const g=T[lg];if(!g||typeof g!=='object')continue;
   if(g.cues&&typeof g.cues==='object'){g.ch=g.ch||{};add(trMapFresh(g.cues,g.ch,C.map(q=>q&&q.t||'')))}
   if(g.sentences&&typeof g.sentences==='object'){g.sh=g.sh||{};add(trMapFresh(g.sentences,g.sh,S))}}
 }catch(e){return 0}
 if(d||m){x.mt=Date.now();if(!o.noSave)try{save()}catch(e){}}else if(a&&!o.noSave)try{saveUi()}catch(e){}
 return d};
// Yeni çeviri yazılırken izi de yazılır (translateLesson, cümle modundaki tek cümle çevirisi).
window.lxTrStamp=function(x,kind,i,target){try{const tr=(target||'tr')==='tr';if(kind==='cues'){const q=(x.cues||[])[i];if(!q)return;const s=lxTrSig(q.t);if(tr)q.trh=s;else{const g=x.translations[target];g.ch=g.ch||{};g.ch[i]=s}}
 else{const z=sentsOf(x)[i];if(!z)return;const s=lxTrSig(String(x.t).slice(z[0],z[1]));if(tr){x.trh=x.trh&&typeof x.trh==='object'?x.trh:{};x.trh[i]=s}else{const g=x.translations[target];g.sh=g.sh||{};g.sh[i]=s}}}catch(e){}};
// v992 bir kezlik: v989'da "Dersi düzenle" ile zamanlı cümlesi değişen derste eski çeviri cümlede kalıyordu. Düzenleme yedeğindeki (kv lesEdBak) eski hâliyle karşılaştırılır:
// metni değişmiş ama çevirisi aynı kalmış cümlenin çevirisi silinir (yeniden çevrilir). Elle yazılan (trM) dokunulmaz.
async function trSigMig(){if(!window.booted||typeof D==='undefined'||!Array.isArray(D.texts)||typeof dataDb!=='function'){setTimeout(trSigMig,2500);return}if(D.trSigMig>=1)return;
 try{const db=await dataDb(),B=await new Promise((ok,no)=>{const r=db.transaction('kv').objectStore('kv').get('lesEdBak');r.onsuccess=()=>ok(r.result||{});r.onerror=()=>no(r.error)});let n=0;const fx=[];
  for(const[id,b]of Object.entries(B||{})){const x=D.texts.find(t=>t&&t.id===id),old=b&&b.s&&b.s.cues;if(!x||x.src==='hatalar'||!Array.isArray(x.cues)||!Array.isArray(old))continue;let k=0;
   for(const q of x.cues){if(!q||!q.tr||q.trM)continue;const o=old.find(c=>c&&c.a===q.a&&c.b===q.b);if(o&&trN(o.t)!==trN(q.t)&&trN(o.tr)===trN(q.tr)){delete q.tr;delete q.trh;k++}}
   if(k){n+=k;x.mt=Date.now();fx.push(x)}}
  D.trSigMig=1;save();if(n&&typeof queueLessonTranslations==='function')queueLessonTranslations(fx);return n}catch(e){D.trSigMig=1;try{save()}catch(_){}}}
window.lxTrSigMig=trSigMig;setTimeout(trSigMig,3500);
// v1149 (O86, Pilot 28.12 17:53): ajanın düzelttiği cümle çevirisi hatırlanır; aynı cümle başka derste gelince hazır çeviri servisinin eski yanlışı değil düzeltilmişi yazılır. Son sözü yine ajan söyler.
function trFromMem(x,rows,set){let n=0;try{if(!window.lxTrMem)return 0;rows.forEach((s,i)=>{const v=s&&lxTrMem(x.l,s);if(v&&set(i,v))n++})}catch(e){}return n}
async function translateLesson(x,opts){
  opts=opts||{};
  if(!x)return;
  const target=opts.target||((opts.manual&&D.vtrLang)||'tr');
  if(!(target==='tr'||lxLangIs(target))||target===x.l)return;
  try{if(typeof lxTrFresh==='function')lxTrFresh(x,{noSave:1})}catch(e){}
  if(opts.manual&&!opts.fromToggle){D.vtr=true;x.showTr=true;save();if(typeof syncLessonTrDom==='function')syncLessonTrDom(x)}
  let active=_trActive.get(x);if(!active){active=new Set();_trActive.set(x,active)}if(active.has(target))return;active.add(target);
  let changed=false;
  try{
    if(opts.manual&&typeof toast==='function')toast('Çeviriler hazırlanıyor...');
    const nonTr=target!=='tr';if(nonTr){x.translations=x.translations||{};x.translations[target]=x.translations[target]||{cues:{},sentences:{}}}
    if(nonTr){x.translations[target].cues=x.translations[target].cues||{};x.translations[target].sentences=x.translations[target].sentences||{}}
    const cueStore=nonTr?x.translations[target].cues:null,sentStore=nonTr?x.translations[target].sentences:null;
    const cueAt=i=>nonTr?cueStore[i]:x.cues[i].tr,sentAt=i=>nonTr?sentStore[i]:(x.trs||{})[i];
    if(!nonTr&&Array.isArray(x.cues)&&x.cues.length&&trFromMem(x,x.cues.map(c=>c&&c.t),(i,v)=>{if(x.cues[i].tr)return false;x.cues[i].tr=v;lxTrStamp(x,'cues',i,target);return true}))changed=true;
    // Translate timed video cues (cues[].tr)
    if(Array.isArray(x.cues)&&x.cues.length){
      const todo=[];
      x.cues.forEach((c,i)=>{if(c&&c.t&&!cueAt(i))todo.push(i)});
      for(let p=0;p<todo.length;p+=20){
        const chunk=todo.slice(p,p+20);
        const trs=await translateBatchToTr(chunk.map(i=>x.cues[i].t),x.l,target);
        chunk.forEach((idx,j)=>{if(trs[j]){if(nonTr)cueStore[idx]=trs[j];else x.cues[idx].tr=trs[j];lxTrStamp(x,'cues',idx,target);changed=true}});
        if(changed){x.mt=Date.now();save();if(typeof syncLessonTrDom==='function')syncLessonTrDom(x)}
      }
    }
    // Translate text sentences (x.trs[i])
    const sents=(typeof sentsOf==='function')?sentsOf(x).map(z=>String(x.t||'').slice(z[0],z[1]).trim()):String(x.t||'').split(/(?<=[.!?])\s+|\n+/).map(s=>s.trim()).filter(Boolean);
    if(sents.length){
      if(!nonTr&&(!x.trs||typeof x.trs!=='object'))x.trs={};
      if(!nonTr&&trFromMem(x,sents,(i,v)=>{if(x.trs[i])return false;x.trs[i]=v;lxTrStamp(x,'sentences',i,target);return true}))changed=true;
      const todo=[];
      sents.forEach((s,i)=>{if(s&&!sentAt(i))todo.push(i)});
      for(let p=0;p<todo.length;p+=20){
        const chunk=todo.slice(p,p+20);
        const trs=await translateBatchToTr(chunk.map(i=>sents[i]),x.l,target);
        chunk.forEach((idx,j)=>{if(trs[j]){if(nonTr)sentStore[idx]=trs[j];else x.trs[idx]=trs[j];lxTrStamp(x,'sentences',idx,target);changed=true}});
        if(changed){x.mt=Date.now();save();if(typeof syncLessonTrDom==='function')syncLessonTrDom(x)}
      }
    }
    const remaining=(x.cues||[]).filter((c,i)=>c&&c.t&&!cueAt(i)).length+(x.cues&&x.cues.length?0:sents.filter((s,i)=>s&&!sentAt(i)).length);
    if(changed){
      save();
      if(typeof cur!=='undefined'&&D.texts[cur]===x){if(typeof tab!=='undefined'&&tab==='vlesson'){if(typeof syncLessonTrDom==='function')syncLessonTrDom(x)}else if(typeof draw==='function')draw()}
      if(typeof toast==='function'&&!opts.quiet)toast(remaining?'Çevirilerin bir kısmı alınamadı; tekrar deneyebilirsin.':'✅ Ders çevirileri hazır');
    }else if(opts.manual&&typeof toast==='function'){
      toast(remaining?'Çeviri alınamadı. Bağlantıyı veya çeviri ayarlarını kontrol et.':'Bu dersin çevirileri zaten mevcut.');
    }
  }catch(e){
    if(opts.manual&&typeof toast==='function')toast('Çeviri alınamadı: '+(e.message||e));
  }finally{active.delete(target);if(!active.size)_trActive.delete(x)}
}
function queueLessonTranslations(list){
  const arr=(list||[]).filter(Boolean);
  if(!arr.length)return;
  (async()=>{for(const x of arr)await translateLesson(x)})();
}
window.translateLesson=translateLesson;
// v907 (Pilot: "buna benzer çevirisi hatalı başka ders var mı?"): ders açılınca bir kez, kayıtlı Türkçe Google'ınkiyle karşılaştırılır. Yalnız 6+ kelimelik ve
// TEK ORTAK KÖK bile taşımayan (başka cümlenin çevirisi olan) satır değişir; LingQ'nun düzgün çevirileri aynen kalır. Ağ yoksa işaretlenmez, sonra yeniden denenir.
const trStems=s=>new Set((String(s||'').toLocaleLowerCase('tr').match(/\p{L}{4,}|\d+/gu)||[]).map(w=>w.slice(0,4)));
window.lxTrAlien=function(src,old,g){if((String(src||'').match(/[\p{L}\p{N}'’-]+/gu)||[]).length<6||!window.trOk(src,g))return false;const A=trStems(old),B=trStems(g);if(A.size<2||B.size<2)return false;for(const w of A)if(B.has(w))return false;return true};
const _trChk=new WeakMap();
window.lxTrCheck=async function(x){if(!x||x.trV===1||x.src==='hatalar'||x.l==='tr'||(_trChk.get(x)||0)>Date.now()||navigator.onLine===false)return 0;_trChk.set(x,1/0);let n=0;try{
  const rows=[];(x.cues||[]).forEach(q=>{if(q&&q.t&&q.tr&&!q.trM)rows.push([q.t,q.tr,(v,o)=>{if(q.tr===o)q.tr=v}])});
  const t0=x.t;if(x.t&&x.trs&&typeof x.trs==='object')sentsOf(x).forEach(([a,b],i)=>{if(x.trs[i])rows.push([x.t.slice(a,b).trim(),x.trs[i],(v,o)=>{if(x.t===t0&&x.trs&&x.trs[i]===o)x.trs[i]=v}])});
  const src=[...new Set(rows.map(r=>r[0].replace(/\s+/g,' ').trim()).filter(s=>s.split(' ').length>=6))].slice(0,600),M=new Map();
  for(let p=0;p<src.length;p+=20){const c=src.slice(p,p+20),g=await gtxLines(c,x.l,'tr');if(!g.some(Boolean)){_trChk.set(x,Date.now()+3e5);return n}c.forEach((s,i)=>M.set(s,g[i]));await new Promise(r=>setTimeout(r,250))}
  for(const[s,o,set]of rows){const g=M.get(s.replace(/\s+/g,' ').trim());if(g&&window.lxTrAlien(s,o,g)){set(g,o);n++}}
  x.trV=1;if(n)x.mt=Date.now();save();if(n&&D.texts[cur]===x&&typeof syncLessonTrDom==='function')syncLessonTrDom(x)}catch(e){_trChk.set(x,Date.now()+3e5)}return n};
setInterval(()=>{try{if(window.booted&&document.visibilityState==='visible'&&(tab==='lesson'||tab==='vlesson'))window.lxTrCheck(D.texts[cur])}catch(e){}},6000);
window.queueLessonTranslations=queueLessonTranslations;

// v262: bozuk kayıtlı çevirileri (rakam/hata mesajı) bir kez temizle; temizlik sürümü D.trFixV.
setTimeout(function fixBadTr(){if(!window.booted||typeof D==='undefined'||!Array.isArray(D.texts)){setTimeout(fixBadTr,2500);return}if(D.trFixV>=2)return;let n=0;
 const bad=(src,v)=>typeof v==='string'&&(v.trim()===''||!window.trOk(src,v)||(!/\p{L}/u.test(v)&&/\d/.test(v)));
 const srcOf=(t,i)=>{try{const z=sentsOf(t)[i];return z?String(t.t||'').slice(z[0],z[1]).trim():''}catch(e){return''}};
 const fixed=new Set();for(const t of D.texts){if(!t)continue;const n0=n;if(t.trs&&typeof t.trs==='object')for(const k of Object.keys(t.trs))if(bad(srcOf(t,+k),t.trs[k])){delete t.trs[k];n++}
  if(Array.isArray(t.cues))t.cues.forEach(c=>{if(c&&c.tr&&bad(c.t,c.tr)){delete c.tr;n++}});
  const tt=t.translations;if(tt&&typeof tt==='object')for(const lg of Object.keys(tt)){const ss=tt[lg]&&tt[lg].sentences;if(ss)for(const k of Object.keys(ss))if(bad(srcOf(t,+k),ss[k])){delete ss[k];n++}}if(n>n0)fixed.add(t)}
 D.trFixV=2;if(n){save();/* v975: ekran baştan kurulmaz (oynayan video/ses duruyordu); yalnız açık dersin çevirileri yenilenir */try{const x=D.texts[cur];if(x&&fixed.has(x)){if(tab==='vlesson')syncLessonTrDom(x);else if(tab==='lesson')lxRerender()}}catch(e){}try{if(fixed.size&&typeof queueLessonTranslations==='function')queueLessonTranslations([...fixed].slice(0,12))}catch(e){}}},3000);

// Ses dosyasından Gemini ile zaman damgalı döküm (BBC Global News Podcast gibi metni olmayan sesler için). Satır içi ses ≤ ~14 MB.
async function audioTranscriptGemini(blob,l){const c=aiCfg();if(!c.key)throw new Error('Döküm için Ayarlar → Gemini bölümüne API anahtarı ekle.');if(blob.size>14e6)throw new Error('Ses dosyası Gemini için çok büyük.');
 const b64=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=()=>no(r.error);r.readAsDataURL(blob)});
 const model=c.txt||'gemini-flash-latest',language=lxLangEn(l);
 const prompt=`Transcribe the spoken ${language} in this audio verbatim, in order, as complete sentences. Skip music and jingles. Give start and end times in seconds for each sentence. Never invent content. Return JSON only: {"cues":[{"a":0.0,"z":2.5,"t":"sentence"}]}. If there is no speech, return {"cues":[]}.`;
 const j=await gemFetch(`models/${model}:generateContent`,{contents:[{role:'user',parts:[{inlineData:{mimeType:blob.type&&/^audio\//.test(blob.type)?blob.type:'audio/mpeg',data:b64}},{text:prompt}]}],generationConfig:{responseMimeType:'application/json',temperature:0,maxOutputTokens:32768}});
 const raw=(j.candidates?.[0]?.content?.parts||[]).map(p=>p.text||'').join('');let data;try{data=JSON.parse(raw.replace(/^```(?:json)?\s*|\s*```$/g,''))}catch(_){throw new Error('Döküm yanıtı eksik geldi; tekrar dene.')}
 return youtubeTranscriptCues(data.cues).map(c=>({a:c.a,b:c.z,t:c.t,tr:''}))}

// Altyazı kaynağında kelime iki satıra bölünmüş olabilir ("…is u" / "sually considered…"). Bilinen bir kelimeye
// birleşiyorsa ve ikinci parça kendi başına kelime değilse parçaları birleştirir.
function lxFixSplitWords(x){const cs=x&&x.cues;if(!cs||cs.length<2||x.fixW===2)return false;const l=x.l||lang(),hasW=w=>{const k=l+':'+w;return !!(D.words&&D.words[k])};
 const cnt={};for(const c of cs)for(const t of(c.t.toLowerCase().match(/[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*/gu)||[]))cnt[t]=(cnt[t]||0)+1;
 const isW=w=>hasW(w)||(cnt[w]||0)>=3;let n=0;
 for(let i=1;i<cs.length;i++){const A=cs[i-1],B=cs[i];if(/[.!?…:;,"”)]$/.test(A.t.trim()))continue;const am=A.t.match(/^(.*?)(?:^|\s)([\p{L}]{1,3})\s*$/su),bm=B.t.match(/^\s*([\p{L}]{3,})([\s\S]*)$/u);if(!am||!bm)continue;const f=am[2],g=bm[1];if(g!==g.toLowerCase()||f!==f.toLowerCase())continue;const j=(f+g).toLowerCase();if(isW(g.toLowerCase()))continue;if(!(hasW(j)||(cnt[j]||0)>=1))continue;
  A.t=A.t.replace(/\s*[\p{L}]{1,3}\s*$/u,'').trim();B.t=f+g+bm[2];n++;if(x.t)x.t=x.t.replace(new RegExp('\\b'+f+'\\s+'+g+'\\b'),f+g)}
 x.fixW=2;return n>0}
