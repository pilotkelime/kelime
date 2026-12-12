// Güncel akış: Wikipedia'nın herkese açık (CORS izinli) günlük akışından haber, en çok okunan, günün maddesi ve tarihte bugün.
// Metinler CC BY-SA; derse kaynak adresi (wu) yazılır. İsteğe bağlı: günde bir kez otomatik 3 ders ekler (D.feedAuto).
(function(){
const WK={en:'en',de:'de',ru:'ru'};
const e=s=>typeof esc==='function'?esc(s):String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const strip=h=>String(h||'').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#0?39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
const pad=n=>String(n).padStart(2,'0'),ymd=d=>d.getFullYear()+'/'+pad(d.getMonth()+1)+'/'+pad(d.getDate());
let F={},busy={},err={},V={},B={};
const FILES={en:'voa.json',de:'wikinews-de.json'};
const lk=(l,d)=>'lexora-feed|'+l+'|'+d;
async function getJson(u){const r=await fetch(u,{headers:{Accept:'application/json'}});if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}
function norm(j){const out={news:[],read:[],tfa:null,otd:[]};
 for(const n of j.news||[]){const lks=(n.links||[]).filter(x=>x&&x.titles);const t=strip(n.story);if(t.length<20)continue;out.news.push({title:t.length>110?t.slice(0,107)+'…':t,story:t,links:lks.slice(0,3).map(x=>({t:x.titles.normalized||x.title,x:x.extract||''}))})}
 for(const m of ((j.mostread||{}).articles||[]).filter(a=>a&&a.titles&&a.extract&&a.extract.length>60&&!/^(Main_Page|Special:|Wikipedia:|Portal:|Help:)/.test(a.title||'')).slice(0,10))out.read.push({title:m.titles.normalized||m.title,key:m.title,blurb:m.description||'',x:m.extract,views:m.views});
 if(j.tfa&&j.tfa.extract)out.tfa={title:j.tfa.titles.normalized||j.tfa.title,key:j.tfa.title,blurb:j.tfa.description||'',x:j.tfa.extract};
 for(const o of ((j.onthisday||[]).slice(0,6)))out.otd.push({title:(o.year!=null?o.year+' — ':'')+strip(o.text),year:o.year,pages:(o.pages||[]).slice(0,1).map(p=>({t:p.titles&&p.titles.normalized||p.title,key:p.title}))});
 return out}
async function jf(n){const r=await fetch('feeds/'+n+'?d='+ymd(new Date()),{cache:'no-store'});if(!r.ok)return[];const j=await r.json();return j.items||[]}
async function voaLoad(l){if(V[l]!==undefined||!FILES[l])return;V[l]=null;try{V[l]=(await jf(FILES[l])).filter(x=>x&&x.text&&x.text.length>=120).slice(0,15)}catch(x){}
 if(l==='en'){try{B[l]=(await jf('bbc.json')).filter(x=>x&&x.title&&x.link).slice(0,20)}catch(x){}}if(tab==='lib'&&libView==='feed')draw()}
window.feedLoad=async function(l,force){voaLoad(l);const w=WK[l];if(!w){err[l]='Bu dil için akış yok (EN, DE, RU).';return}const dk=ymd(new Date());
 if(!force){try{const c=JSON.parse(localStorage.getItem(lk(l,dk))||'null');if(c){F[l]=c;return}}catch(x){}}
 if(busy[l])return;busy[l]=1;err[l]='';
 try{let j;for(let back=0;back<2;back++){const d=new Date(Date.now()-back*864e5);try{j=await getJson('https://'+w+'.wikipedia.org/api/rest_v1/feed/featured/'+ymd(d));if(j&&(j.mostread||j.tfa||(j.news||[]).length))break}catch(x){if(back)throw x}}
  F[l]=norm(j||{});F[l].at=Date.now();try{localStorage.setItem(lk(l,dk),JSON.stringify(F[l]))}catch(x){}}
 catch(x){err[l]='Akış alınamadı ('+(x.message||x)+'). İnternetini kontrol edip yenile.'}
 finally{busy[l]=0;if(tab==='lib'&&libView==='feed')draw()}};
async function fullText(l,title){const w=WK[l];const j=await getJson('https://'+w+'.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&exsectionformat=plain&redirects=1&format=json&origin=*&titles='+encodeURIComponent(title));
 const p=Object.values((j.query||{}).pages||{})[0];let t=(p&&p.extract||'').replace(/\n{3,}/g,'\n\n').trim();if(t.length>6000){t=t.slice(0,6000);const i=t.lastIndexOf('\n');if(i>3000)t=t.slice(0,i)}return t}
function course(l,n){n=n||'Güncel (Wikipedia)';let c=D.courses.find(c=>c.l===l&&c.n===n);if(!c){c={id:uid('c'),l,n,at:Date.now(),cat:'Haber'};D.courses.push(c)}return c.id}
function addLesson(l,name,text,key,ex){const w=WK[l],url=ex&&ex.url||(key?'https://'+w+'.wikipedia.org/wiki/'+encodeURIComponent(key):'https://'+w+'.wikipedia.org/'),cid=course(l,ex&&ex.course);
 const parts=typeof splitLong==='function'?splitLong(name,text):[{n:name,t:text}];const added=[];
 for(const x of parts){const t={id:uid('t'),l,c:cid,n:x.n,t:x.t,src:'web',wu:url,coverUrl:ex&&ex.img||''};if(ex&&ex.au&&parts.length===1)t.au=ex.au;D.texts.push(t);added.push(t)}
 D.feedSeen=(D.feedSeen||[]).concat(['k:'+l+':'+(key||name)]).slice(-400);save();try{queueLessonCovers(added);queueLessonTranslations(added)}catch(x){}return added}
const seen=(l,key)=>(D.feedSeen||[]).includes('k:'+l+':'+key);
window.feedAdd=async function(kind,i){const l=lang(),d=F[l];if(kind!=='v'&&!d)return;const b=document.querySelector('[data-fd="'+kind+i+'"]');if(b){b.disabled=true;b.textContent='Ekleniyor…'}
 try{let name,text,key,ex;
  if(kind==='v'){const v=(V[l]||[])[i];name=v.title;key=v.link;text=v.text;ex={url:v.link,course:v.name||'VOA Learning English',au:v.au,img:v.img}}
  else if(kind==='b'){const v=(B[l]||[])[i];if(typeof webFetchArticle!=='function')throw new Error('Sayfa alma kapalı');const r=await webFetchArticle(v.link,()=>{});name=v.title;key=v.link;text=r.text;ex={url:v.link,course:'BBC News',img:r.img||''}}
  else if(kind==='n'){const n=d.news[i];name=n.title;key=n.links[0]&&n.links[0].t;text=n.story+'\n\n'+n.links.map(x=>x.x).filter(Boolean).map(strip).join('\n\n')}
  else{const a=kind==='r'?d.read[i]:kind==='t'?d.tfa:null,o=kind==='o'?d.otd[i]:null;
   if(o){name=o.title.slice(0,80);key=o.pages[0]&&o.pages[0].key||name;text=o.title+(o.pages[0]?'\n\n'+await fullText(l,o.pages[0].key):'')}
   else{name=a.title;key=a.key;text=await fullText(l,a.key);if(text.length<200)text=a.x}}
  if(!text||text.length<60)throw new Error('Metin çok kısa');
  const added=addLesson(l,name,text,key,ex);toast(added.length>1?added.length+' ders eklendi':'Ders eklendi: '+name);if(tab==='lib'&&libView==='feed')draw()}
 catch(x){toast('Eklenemedi: '+(x.message||x));if(b){b.disabled=false;b.textContent=kind==='b'?'Dersi çıkar':'Derse ekle'}}};
window.feedAuto=function(on){D.feedAuto=!!on;save();draw()};
window.feedRefresh=function(){const l=lang();delete F[l];feedLoad(l,true);draw()};
function item(kind,i,x,l,lab){const done=seen(l,x.key||x.title);return`<div class="fdi"><div class="fdt"><b>${e(x.title)}</b>${x.blurb?`<small>${e(x.blurb)}</small>`:''}<p>${e(strip(x.x||x.story||'').slice(0,170))}${(x.x||x.story||'').length>170?'…':''}</p></div><button type="button" data-fd="${kind}${i}" ${done?'disabled':''} onclick="feedAdd('${kind}',${i})">${done?'Eklendi ✓':(lab||'Derse ekle')}</button></div>`}
window.feedView=function(l){if(!WK[l])return`<div class="box">Güncel akış şimdilik İngilizce, Almanca ve Rusça için var.</div>`;
 if(!F[l]&&!busy[l]&&!err[l])feedLoad(l);const d=F[l];
 const top=`<div class="sec"><h3>📰 Güncel</h3><button type="button" onclick="feedRefresh()">↻ Yenile</button></div><label class="auto fdauto"><input type="checkbox" ${D.feedAuto?'checked':''} onchange="feedAuto(this.checked)"> Her gün 3 güncel dersi kendiliğinden ekle (Güncel (Wikipedia) kursuna)</label>`;
 if(err[l])return top+`<div class="box">${e(err[l])}</div>`;if(!d)return top+`<div class="box">Akış yükleniyor…</div>`;
 const sec=(h,a)=>a.length?`<div class="sec"><h3>${h}</h3></div>${a.join('')}`:'';
 const voa=(V[l]||[]).map((x,i)=>item('v',i,{title:x.title,key:x.link,blurb:(x.au?'🎧 sesli · ':'')+(x.name||''),x:x.desc||x.text},l)),bbc=(B[l]||[]).map((x,i)=>item('b',i,{title:x.title,key:x.link,blurb:'BBC News · '+(x.cat||''),x:x.desc},l,'Dersi çıkar'));
 return top+sec(l==='de'?'Wikinews (Deutsch)':'VOA Learning English (sade İngilizce)',voa)+sec('BBC News (başlıklar; metin sayfadan alınır)',bbc)+sec('Haberlerde',d.news.map((x,i)=>item('n',i,x,l)))+(d.tfa?sec('Günün seçkin maddesi',[item('t',0,d.tfa,l)]):'')+sec('En çok okunanlar',d.read.map((x,i)=>item('r',i,x,l)))+sec('Tarihte bugün',d.otd.map((x,i)=>item('o',i,x,l)))+`<small class="fdsrc">Kaynaklar: Wikipedia (CC BY-SA 4.0), VOA Learning English (kamu malı), Wikinews (CC BY 2.5), BBC News (yalnız başlık; metin kendi cihazından alınır). Her dersin kaynak adresi derste kayıtlıdır.</small>`};
// günde bir kez otomatik ekleme
async function auto(){if(!D||!D.feedAuto||!window.booted)return;const l=lang();if(!WK[l])return;const dk=ymd(new Date()),k='lexora-feedauto|'+l;if(localStorage.getItem(k)===dk)return;
 try{await feedLoad(l);await voaLoad(l);const d=F[l];if(!d)return;let n=0;const cand=[...(V[l]||[]).slice(0,2).map((x,i)=>['v',i,x.link]),...(d.news||[]).map((x,i)=>['n',i,x.links[0]&&x.links[0].t||x.title]),...(d.tfa?[['t',0,d.tfa.key]]:[]),...(d.read||[]).slice(0,4).map((x,i)=>['r',i,x.key])];
  for(const[kind,i,key]of cand){if(n>=3)break;if(seen(l,key))continue;try{let name,text,k2=key,ex;if(kind==='v'){const x=V[l][i];name=x.title;text=x.text;ex={url:x.link,course:x.name||'VOA Learning English',au:x.au,img:x.img}}else if(kind==='n'){const x=d.news[i];name=x.title;text=x.story+'\n\n'+x.links.map(y=>y.x).filter(Boolean).map(strip).join('\n\n')}else{const a=kind==='t'?d.tfa:d.read[i];name=a.title;text=await fullText(l,a.key);if(text.length<200)text=a.x}
   if(text&&text.length>=60){addLesson(l,name,text,k2,ex);n++}}catch(x){}}
  localStorage.setItem(k,dk);if(n)toast('📰 '+n+' güncel ders eklendi')}catch(x){}}
setTimeout(auto,6000);
})();
