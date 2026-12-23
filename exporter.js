// .apkg dışa aktarma (Anki 2.1, şema 11): notlar, kartlar, desteler, not türleri, medya, isteğe bağlı ilerleme ve tekrar geçmişi.
// İçe aktarılmış notlar Anki'deki kimlikleriyle (guid) çıkar; AnkiDroid aynı notları yinelemeden günceller.
const GUIDC='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&()*+,-./:;<=>?@[]^_`{|}~';
const newGuid=()=>[...crypto.getRandomValues(new Uint8Array(10))].map(b=>GUIDC[b%GUIDC.length]).join('');
async function csum(t){const d=new TextEncoder().encode(t),h=new Uint8Array(await crypto.subtle.digest('SHA-1',d));return((h[0]<<24)>>>0)+(h[1]<<16)+(h[2]<<8)+h[3]}
const stripF=t=>{const d=document.createElement('div');d.innerHTML=String(t||'').replace(/<br\s*\/?>/gi,' ');return d.textContent.trim()};
function strId(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return 1500000000000+h%400000000000}
function modelJson(id,m,did){const now=Math.floor(Date.now()/1000);if(m.raw){const r=JSON.parse(JSON.stringify(m.raw));r.mod=now;r.usn=-1;r.did=did;return r}
 return{id:+id||strId(id),name:m.name||'Kelime Atölyesi',type:0,mod:now,usn:-1,sortf:0,did,tmpls:(m.tmpls||[{name:'Kart 1',qfmt:m.qfmt,afmt:m.afmt}]).map((t,i)=>({name:t.name,ord:i,qfmt:t.qfmt,afmt:t.afmt,bqfmt:'',bafmt:'',did:null,bfont:'',bsize:0})),
  flds:m.flds.map((n,i)=>({name:n,ord:i,sticky:false,rtl:false,font:'Arial',size:20,media:[]})),css:m.css||'',latexPre:'\\documentclass[12pt]{article}\n\\special{papersize=3in,5in}\n\\usepackage[utf8]{inputenc}\n\\usepackage{amssymb,amsmath}\n\\pagestyle{empty}\n\\setlength{\\parindent}{0in}\n\\begin{document}\n',latexPost:'\\end{document}',latexsvg:false,req:[[0,'any',[0]]],tags:[],vers:[]}}
function deckJson(id,name){const now=Math.floor(Date.now()/1000);return{id,name,mod:now,usn:-1,lrnToday:[0,0],revToday:[0,0],newToday:[0,0],timeToday:[0,0],collapsed:false,browserCollapsed:false,desc:'',dyn:0,conf:1,extendNew:0,extendRev:0}}
function dconfJson(){const c=conf(),now=Math.floor(Date.now()/1000);return{id:1,name:'Default',mod:now,usn:-1,maxTaken:60,autoplay:true,timer:0,replayq:true,dyn:false,
 new:{bury:false,delays:c.new.delays,initialFactor:c.new.initialFactor,ints:[c.new.ints[0],c.new.ints[1],0],order:1,perDay:c.new.perDay},
 rev:{bury:false,ease4:c.rev.ease4,ivlFct:c.rev.ivlFct,maxIvl:c.rev.maxIvl,perDay:c.rev.perDay,hardFactor:c.rev.hardFactor},
 lapse:{delays:c.lapse.delays,leechAction:c.lapse.leechAction!=null?c.lapse.leechAction:1,leechFails:c.lapse.leechFails||8,minInt:c.lapse.minInt,mult:c.lapse.mult},desiredRetention:c.dr||0.9}}
const noGemN=l=>Object.entries(D.words).filter(([k,w])=>k.startsWith(l+':')&&w.s!=3&&!w.of&&needsPic(w)&&!!(w.tr||w.en||w.note)).length;
// v856 (Pilot: 'bildim dediğim kelime AnkiDroid'de askıya alınsın'): Anki, dosyadan içe aktarırken VAR OLAN kartın askı durumunu değiştirmez (Anki 26.11 motoruyla denendi), etiketi günceller.
// Bu yüzden bilinen (✓) kelimenin AnkiDroid'de zaten bulunan notu da dosyaya 'Lexora::Bildim' etiketiyle konur; seviyesi sonra düşürülen kelime 'Lexora::Geri' etiketi alır. Arama satırı aktarma ekranında kopyalanır.
const LX_AK='Lexora::Bildim',LX_AG='Lexora::Geri',ankKnown=w=>!!w&&w.s==2&&!w.of&&!!(w.note&&w.note.guid&&w.note.f);
const ankTags=w=>{const t=String(w.tags||'').split(/\s+/).filter(x=>x&&x!==LX_AK&&x!==LX_AG);if(ankKnown(w))t.push(LX_AK);else if(w.ankK)t.push(LX_AG);return t.length?' '+t.join(' ')+' ':''};
const LX_AKQ='tag:'+LX_AK+' -is:suspended',LX_AGQ='tag:'+LX_AG+' is:suspended';
window.lxCopyQ=async b=>{try{await navigator.clipboard.writeText(b.dataset.q);toast('📋 Kopyalandı')}catch(e){toast(b.dataset.q)}};
const ankSteps=()=>`<div class="ank-susp"><b>AnkiDroid'de bildiklerini askıya almak</b><small>Dosyayı içe aktardıktan sonra AnkiDroid'in kart tarayıcısında bu aramayı yap, çıkanların hepsini seçip askıya al:</small><button type="button" data-q="${LX_AKQ}" onclick="lxCopyQ(this)"><code>${LX_AKQ}</code>${lxIcon('clipboard','solo')}</button><small>Seviyesini sonradan düşürdüğün kelimeler için bu aramayı yap, çıkanları askıdan çıkar:</small><button type="button" data-q="${LX_AGQ}" onclick="lxCopyQ(this)"><code>${LX_AGQ}</code>${lxIcon('clipboard','solo')}</button></div>`;
async function buildApkg(deck,withSched,withMedia,prog){const SQL=await initSqlJs(),db=new SQL.Database(),now=Date.now(),nowS=Math.floor(now/1000);
 db.run(`CREATE TABLE col (id integer primary key,crt integer not null,mod integer not null,scm integer not null,ver integer not null,dty integer not null,usn integer not null,ls integer not null,conf text not null,models text not null,decks text not null,dconf text not null,tags text not null);
 CREATE TABLE notes (id integer primary key,guid text not null,mid integer not null,mod integer not null,usn integer not null,tags text not null,flds text not null,sfld integer not null,csum integer not null,flags integer not null,data text not null);
 CREATE TABLE cards (id integer primary key,nid integer not null,did integer not null,ord integer not null,mod integer not null,usn integer not null,type integer not null,queue integer not null,due integer not null,ivl integer not null,factor integer not null,reps integer not null,lapses integer not null,left integer not null,odue integer not null,odid integer not null,flags integer not null,data text not null);
 CREATE TABLE revlog (id integer primary key,cid integer not null,usn integer not null,ease integer not null,ivl integer not null,lastIvl integer not null,factor integer not null,time integer not null,type integer not null);
 CREATE TABLE graves (usn integer not null,oid integer not null,type integer not null);
 CREATE INDEX ix_notes_usn on notes (usn);CREATE INDEX ix_cards_usn on cards (usn);CREATE INDEX ix_revlog_usn on revlog (usn);CREATE INDEX ix_cards_nid on cards (nid);CREATE INDEX ix_cards_sched on cards (did, queue, due);CREATE INDEX ix_revlog_cid on revlog (cid);CREATE INDEX ix_notes_csum on notes (csum);`);
 const crtD=new Date(dayStart(now));crtD.setDate(crtD.getDate()-3650);const crt=Math.floor(crtD.getTime()/1000);
 const slots=/^@slots:/.test(deck||''),noimg=slots||/^@noimg:/.test(deck||''),nlg=noimg?deck.slice(7):'';const list=slots?(window._lxSlotList||[]):Object.entries(D.words).filter(([k,w])=>noimg?(k.startsWith(nlg+':')&&w.s!=3&&!w.of&&needsPic(w)&&!!(w.tr||w.en||w.note)):(isCard(w)||ankKnown(w))&&(!deck||(w.deck||'Kendi kelimelerim')===deck||(w.deck||'').startsWith(deck+'::')));
 const decks={'1':deckJson(1,'Default')},deckId={},models={},media=new Set(),usedIds=new Set(),uid2=x=>{while(usedIds.has(x))x++;usedIds.add(x);return x};
 const did=n=>{if(!deckId[n]){const parts=n.split('::');for(let i=1;i<=parts.length;i++){const p=parts.slice(0,i).join('::');if(!deckId[p]){deckId[p]=strId('deck:'+p);decks[deckId[p]]=deckJson(deckId[p],p)}}}return deckId[n]};
 const nst=db.prepare('insert into notes values (?,?,?,?,?,?,?,?,?,?,?)'),cst=db.prepare('insert into cards values (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)'),cidOf={};let pos=0,i=0;
 for(const[k,w]of list){if(++i%50===0)prog(`Kartlar hazırlanıyor… ${i}/${list.length}`);
  const n=noteOf(w),m=D.models[n.mid],dk=did(slots?'Gemini resim kutulari '+(LNAME[nlg]||nlg):noimg?'Gemini resmi bekleyen '+(LNAME[nlg]||nlg):(w.deck||'Kendi kelimelerim'));const mid=n.mid==='builtin'?strId('model:builtin'):+n.mid;
  if(!models[mid])models[mid]=Object.assign(modelJson(mid,m,dk),{id:mid});
  const f=n.f.map(x=>noimg?String(x||'').replace(/<img\b[^>]*>/gi,''):String(x||''));for(const x of f.join(' ').matchAll(/<img[^>]+src=["']([^"']+)["']|\[sound:([^\]]+)\]/g)){const nm=x[1]||x[2];if(!/^(data:|https?:)/.test(nm)&&(noimg||!ankKnown(w)))media.add(nm)}
  const nid=uid2(w.note&&w.note.nid||now-list.length+i),cid=uid2(w.note&&w.note.cid||nid),sf=stripF(f[(m.raw&&m.raw.sortf)||0]);
  nst.run([nid,w.note&&w.note.guid||newGuid(),mid,nowS,-1,ankTags(w),f.join('\x1f'),sf,await csum(stripF(f[0])),0,'']);
  const s=sc(w);let type=0,queue=0,due=pos++,ivl=0,fac=0,left=0,data='{}';
  if(withSched&&s.t!==0){type=s.t;ivl=s.t===2||s.t===3?Math.max(1,s.ivl||1):0;fac=s.fac||2500;
   if(s.t===2){queue=2;due=Math.round((dayStart(s.due)-crt*1000)/DAY)}else{queue=1;due=Math.floor(s.due/1000);const st=(s.t===3?conf().lapse.delays:conf().new.delays).length,r=Math.max(1,st-(s.step||0));left=r*1000+r}
   if(s.stab)data=JSON.stringify({s:+s.stab.toFixed(4),d:+s.diff.toFixed(4)})}
  if(w.susp||!noimg&&ankKnown(w))queue=-1;else if(w.bury===dayStart())queue=-3;
  cst.run([cid,nid,dk,n.ord||0,nowS,-1,type,queue,due,ivl,fac,withSched?s.reps||0:0,withSched?s.lapses||0:0,left,0,0,w.flag||0,data]);cidOf[k]=cid}
 nst.free();cst.free();
 if(withSched){const rst=db.prepare('insert into revlog values (?,?,?,?,?,?,?,?,?)'),seen=new Set();for(const r of D.revlog||[]){const cid=cidOf[r.k];if(!cid)continue;let id=r.t;while(seen.has(id))id++;seen.add(id);
  rst.run([id,cid,-1,r.e,r.ni?r.ni:-60,r.iv||0,2500,r.ms||0,r.ty===0?0:r.ty===1?0:r.ty===2?1:2])}rst.free()}
 const curModel=Object.keys(models)[0]||'';
 db.run('insert into col values (1,?,?,?,11,0,0,0,?,?,?,?,?)',[crt,now,now,JSON.stringify({nextPos:pos,estTimes:true,activeDecks:[1],sortType:'noteFld',timeLim:0,sortBackwards:false,addToCur:true,curDeck:1,newBury:true,newSpread:0,dueCounts:true,curModel,collapseTime:1200,schedVer:2}),JSON.stringify(models),JSON.stringify(decks),JSON.stringify({'1':dconfJson()}),'{}']);
 const bytes=db.export();db.close();const z=new JSZip();z.file('collection.anki21',bytes);z.file('collection.anki2',bytes);
 const map={};let mi=0;if(withMedia){for(const nm of media){prog(`Medya ekleniyor… ${mi+1}/${media.size}`);const b=await getImg(nm).catch(()=>null);if(!b)continue;z.file(String(mi),b);map[mi]=nm;mi++}}
 z.file('media',JSON.stringify(map));const blob=await z.generateAsync({type:'blob',compression:'DEFLATE',compressionOptions:{level:1}});
 const kn=noimg?[]:list.filter(([,w])=>ankKnown(w));return{blob,n:list.length-kn.length,m:mi,kn}}
function syncAgo(t){if(!t)return'henüz yok';const m=Math.round((Date.now()-t)/6e4);if(m<1)return'az önce';if(m<60)return m+' dk önce';const h=Math.round(m/60);if(h<24)return h+' sa önce';return Math.round(h/24)+' gün önce'}
function exportPanel(){const decks=deckList(),sy=D.ankiSync||{};$('#v').innerHTML=`<div class="phead"><button type="button" onclick="lxDataBack('rev')" title="Geri" aria-label="Geri">${lxIcon('back')}</button><b>Anki ile dosya üzerinden eşitle</b></div>
 <div class="box lx-exp lx-sync-top"><b>Son eşitleme</b><div class="lx-sync-st"><span>${lxIcon('download')}Uygulamadan Anki'ye: <i>${syncAgo(sy.outAt)}</i></span><span>${lxIcon('cloud')}Anki'den uygulamaya: <i>${syncAgo(sy.inAt)}</i></span></div>
  <small>İki dosya yolu aynı notları kimliklerinden tanır; yinelenmez. Çakışmada daha çok tekrar yapılan taraf (tekrar sayısı fazla olan) kalır, iki tarafın tekrar geçmişi birleşir.</small></div>
 <div class="box lx-exp"><b>1 · Uygulamadan Anki'ye</b>
 <label>Deste<select id="xd"><option value="">Tüm desteler</option><option value="@noimg:en">Gemini resmi olmayanlar · İngilizce (${noGemN('en')} kart)</option><option value="@noimg:de">Gemini resmi olmayanlar · Almanca (${noGemN('de')} kart)</option>${decks.map(d=>`<option>${esc(d)}</option>`).join('')}</select></label>
 <label class="auto"><input type="checkbox" id="xs" checked> İlerlemeyi ve tekrar geçmişini dahil et</label>
 <label class="auto"><input type="checkbox" id="xm" checked> Resimleri ve sesleri dahil et</label>
 <small>AnkiDroid'de: dosyaya dokun → AnkiDroid ile aç (ya da AnkiDroid → ⋮ → İçe aktar). Aynı notlar güncellenir.</small>
 <div class="row"><button class="known" onclick="doExport(false)">${lxIcon('download')}İndir</button><button class="known" onclick="doExport(true)">${lxIcon('cloud')}Paylaş</button></div><div id="xmsg"></div>${ankSteps()}</div>
 <div class="box lx-exp"><b>2 · Anki'den uygulamaya</b>
 <small>AnkiDroid → deste → ⋮ → <b>Dışa aktar</b> → “Zamanlama bilgisini dahil et” açık → .apkg dosyasını buradan seç. Tekrarlarınız, aralıklar ve askıya alma bilgisi alınır.</small>
 <input type="hidden" id="l" value="${lang()}">
 <label class="lx-file-btn"><span class="lx-btn-ico" aria-hidden="true">${lxIcon('cards')}</span><span class="lx-file-copy"><b>Anki dosyasını seç (.apkg)</b></span><input type="file" multiple accept=".apkg,.zip" onchange="apkg(this)"></label></div>`}
function lxPatchApkg(){const o=window.apkg;if(typeof o!=='function'||o.__sy)return;window.apkg=async function(el){const had=el&&el.files&&el.files.length;const r=await o.apply(this,arguments);if(had){D.ankiSync=Object.assign(D.ankiSync||{},{inAt:Date.now()});save();if(tab==='export')exportPanel()}return r};window.apkg.__sy=1}
if(document.readyState==='complete')lxPatchApkg();else addEventListener('load',lxPatchApkg);
async function doExport(share,over){const m=$('#xmsg')||{set textContent(t){if(t)toast(t)},set innerHTML(t){toast('Dosya hazır')}},deck=over||$('#xd').value,prog=t=>m.textContent=t;prog('Hazırlanıyor…');
 try{const{blob,n,m:mc,kn}=await buildApkg(deck,over?false:$('#xs').checked,over?false:$('#xm').checked,prog),name=(deck?deck.replace(/^@noimg:(\w+)$/,(a,b)=>'Gemini resmi bekleyen '+(LNAME[b]||b)).replace(/::/g,' - '):'Kelime Atolyesi')+' '+ymd()+'.apkg',safe=name.replace(/[^\p{L}\p{N} ._-]/gu,'');
  if(share){const f=new File([blob],safe,{type:'application/octet-stream'});if(!navigator.canShare||!navigator.canShare({files:[f]}))throw new Error('Paylaşım desteklenmiyor, İndir düğmesini kullan.');await navigator.share({files:[f],title:safe})}
  else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=safe;document.body.append(a);a.click();a.remove()}
  kn.forEach(([,w])=>{w.ankK=1});D.ankiSync=Object.assign(D.ankiSync||{},{outAt:Date.now()});save();m.innerHTML=`✅ <b>${esc(safe)}</b> hazır: ${n} kart, ${mc} medya dosyası, ${(blob.size/1048576).toFixed(1)} MB.<br>AnkiDroid'de: dosyaya dokun → AnkiDroid ile aç, ya da AnkiDroid → ⋮ → İçe aktar.${kn.length?`<br>Bildiğin ${kn.length} kelime de askıya alınmak üzere etiketlendi.`:''}`}
 catch(e){if(e.name!=='AbortError')m.textContent='Dışa aktarılamadı: '+e.message;else m.textContent=''}}
