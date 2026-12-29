// LingQ kelime dışa aktarımı (CSV) → kelime deposu.
// Kurallar: resimli/Anki notlu kelimelere dokunulmaz; anlamlar dile göre ayrılır (Türkçe → tr, İngilizce → en);
// depodaki resimli kelimenin çekimli biçimi ayrı kart olmaz, ona bağlanır.
function csvRows(t){t=t.replace(/^﻿/,'');const first=t.split(/\r?\n/,1)[0],d=[['\t',(first.match(/\t/g)||[]).length],[';',(first.match(/;/g)||[]).length],[',',(first.match(/,/g)||[]).length]].sort((a,b)=>b[1]-a[1])[0][0];
 const rows=[];let row=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];
  if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c;continue}
  if(c==='"'&&f==='')q=true;else if(c===d){row.push(f);f=''}else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(f);f='';if(row.some(x=>x.trim()))rows.push(row);row=[]}else f+=c}
 row.push(f);if(row.some(x=>x.trim()))rows.push(row);return rows}
const TRW=new Set('bir ve ile için olan olmak etmek yapmak gibi çok daha en kendi bu şu o ya da veya ama fakat değil var yok gelmek gitmek vermek almak bulunmak olarak birisi biri şey kimse hale haline durum kişi'.split(' ')),
 ENW=new Set('the a an to of and or be is are was someone something sb sth with for in on by from that which as not one person thing very more who what'.split(' '));
// >0 Türkçe, <0 İngilizce, 0 belirsiz. Türk alfabesinde q, w, x yok.
function langScore(s){s=String(s).toLowerCase();let n=(s.match(/[çğışöü]/g)||[]).length*2;const ws=s.match(/\p{L}+/gu)||[];
 for(const w of ws){if(TRW.has(w)||w.length>4&&/(mak|mek|lık|lik|luk|lük|sız|siz|suz|süz|ması|mesi|arak|erek|ması)$/.test(w))n++;if(ENW.has(w)||/[qwx]/.test(w)||w.length>5&&/(tion|ness|ment|ship|ful|ous|ing|ly)$/.test(w))n--}return n}
const isTr=s=>langScore(s)>0;
function splitMeans(cells){const parts=[];for(const c of cells){const ps=String(c||'').replace(/<[^>]*>/g,' ').split(/\s+\/\s+|\s*\|\s*|\n|;\s*/).map(x=>x.trim()).filter(Boolean);if(!ps.length)continue;
  const cs=langScore(ps.join(' '));for(const p of ps){const v=langScore(p);parts.push({p,v:v||cs})}}
 const dec=parts.filter(x=>x.v),trN=dec.filter(x=>x.v>0).length,enN=dec.length-trN,def=enN>trN||enN&&!trN?1:trN&&!enN?-1:1;
 const tr=[],en=[];for(const x of parts)((x.v||def)>0?tr:en).push(x.p);const u=a=>[...new Set(a)].join(' / ');return{tr:u(tr),en:u(en)}}
function lqStatus(v){const s=String(v||'').trim().toLowerCase();if(!s)return{s:1,lv:1};
 if(/known|bilin|ignored|^5$|^✓/.test(s))return{s:2,lv:4};if(/learned|^4$|^3$/.test(s))return{s:1,lv:4};if(/familiar|^2$/.test(s))return{s:1,lv:3};if(/recogni|^1$/.test(s))return{s:1,lv:2};return{s:1,lv:1}}
function lqCols(h){const H=h.map(x=>String(x).trim().toLowerCase()),f=re=>H.findIndex(x=>re.test(x)),all=re=>H.map((x,i)=>re.test(x)&&!/language|locale|lang$/.test(x)?i:-1).filter(i=>i>=0);
 const c={term:f(/^(term|word|kelime|lingq|text)$/),ex:f(/phrase|fragment|example|sentence|cümle|context/),st:f(/status|level|seviye/),tags:all(/^tags?\d*$|^etiket/),mean:all(/hint|meaning|translation|anlam|definition/),trc:f(/^(türkçe|turkish|tr|meaning_tr|hint_tr)$/),enc:f(/^(ingilizce|i̇ngilizce|english|en|meaning_en|hint_en)$/)};
 return c.term>=0&&(c.mean.length||c.trc>=0||c.ex>=0)?c:null}
async function lingqCsv(inp){const fl=inp.files[0];if(!fl)return;let l=$('#l')?$('#l').value:lang();const m=busyBox('🟡 '+fl.name,'Okunuyor…');
 const rows=csvRows(await fl.text());if(!rows.length){m.textContent='Dosya boş.';return}
 let c=lqCols(rows[0]),body=rows.slice(1);if(!c){body=rows;c={term:0,ex:-1,st:-1,tags:[],mean:[],trc:-1,enc:-1};const r=rows[0];for(let i=1;i<r.length;i++){const v=rows.slice(0,30).map(x=>x[i]||'');if(v.some(x=>/\s\S+\s\S+\s\S+/.test(x)&&x.length>25)&&c.ex<0)c.ex=i;else c.mean.push(i)}}
 {const smp=body.slice(0,3000);l=lxTextLang(c.ex>=0?smp.map(r=>String(r[c.ex]||'')).join(' ').slice(0,12000):'',lxWordsLang(smp.map(r=>r[c.term]),l))}
 lemmaIdx=null;const hasPic=w=>w&&(w.note||w.img||w.of&&D.words[w.of]&&(D.words[w.of].note||D.words[w.of].img));
 let add=0,kept=0,linked=0,filled=0,skip=0,upg=0,i=0;
 for(const r of body){i++;if(i%2000===0){busyPct(i/body.length);m.textContent=`İşleniyor… ${i} / ${body.length}`;await new Promise(z=>setTimeout(z))}
  const w=String(r[c.term]||'').replace(/<[^>]*>/g,'').replace(/[­​-‏⁠﻿]/g,'').replace(/ /g,' ').trim().replace(/[.,;:!?]+$/,'');
  if(!w||w.length>60){skip++;continue}const k=wkey(l,w),o=D.words[k],mn=c.trc>=0||c.enc>=0?{tr:c.trc>=0?String(r[c.trc]||'').trim():'',en:c.enc>=0?String(r[c.enc]||'').trim():''}:splitMeans(c.mean.map(j=>r[j])),ex=c.ex>=0?String(r[c.ex]||'').trim():'',st=lqStatus(c.st>=0?r[c.st]:''),tags=c.tags.map(j=>String(r[j]||'').trim()).filter(Boolean).join(' ');
  let up=0;if(o&&(o.s===1||o.s===2)){const cur=o.s===2?5:(o.lv||1),want=st.s===2?5:st.lv;if(want>cur){setLevel(o,want);up=1;upg++}}
  if(hasPic(o)){if(!up)kept++;continue}
  if(o){let ch=0;if(!o.tr&&mn.tr){o.tr=mn.tr;ch=1}if(!o.en&&mn.en){o.en=mn.en;ch=1}if(!o.ex&&ex){o.ex=ex;ch=1}if(o.s==0||o.s==null){o.s=st.s;o.lv=st.lv;if(st.s==1&&st.lv>1)setLevel(o,st.lv);ch=1}if(ch)filled++;else if(!up)kept++;continue}
  const nw={w,tr:mn.tr,en:mn.en,ex,s:st.s,lv:st.lv,int:0,deck:'LingQ',tags:['LingQ',...tags.split(/[,;]\s*|\s{2,}/).map(t=>t.trim().replace(/\s+/g,'_')).filter(Boolean)].join(' '),src:'lingq'};
  if(!/\s/.test(w)){const base=findLemma(l,w);if(base&&hasPic(D.words[base])&&base!==k&&goodLink(nw,D.words[base])){D.words[k]={...nw,of:base};linked++;continue}}
  D.words[k]=nw;if(st.s==1&&st.lv>1)setLevel(nw,st.lv);add++}
 lemmaIdx=null;try{lxStatBase(1)}catch(e){}save();
lxLandLang(l);try{linkForms()}catch(e){} m.innerHTML=`${FLAG[l]||''} <b>${LNAME[l]||l} sözlüğüne</b> yüklendi.<br>✅ ${add} yeni kelime eklendi.<br>🖼 ${kept} kelime zaten depodaydı (resimli kartlara dokunulmadı).<br>🔗 ${linked} çekimli biçim resimli köküne bağlandı.${filled?`<br>✏️ ${filled} kelimenin boş alanları dolduruldu.`:''}${upg?`<br>⬆️ ${upg} kelimenin seviyesi LingQ'daki yüksek seviyeye çıkarıldı.`:''}${skip?`<br>⏭ ${skip} satır atlandı.`:''}<br><small>Sütunlar: kelime=${c.term+1}, anlam=${c.trc>=0?'Türkçe '+(c.trc+1)+' · İngilizce '+(c.enc+1):c.mean.map(x=>x+1).join('+')||'-'}, cümle=${c.ex>=0?c.ex+1:'-'}, seviye=${c.st>=0?c.st+1:'-'}</small>`;inp.value='';busyDone('✅ Yükleme başarılı',m.innerHTML)}
