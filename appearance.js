// Scoped typography. Keep reader controls and the settings screen on one preference model.
(()=>{
const fonts={
 system:['Sistem','Cihazın yazısı','system-ui,sans-serif'],
 sans:['Modern','Düz ve sade','Arial,"Helvetica Neue",sans-serif'],
 rounded:['Yuvarlak','Yumuşak hatlar','"Trebuchet MS",system-ui,sans-serif'],
 serif:['Klasik','Çıkıntılı harfler','Georgia,"Times New Roman",serif'],
 book:['Kitap','Basılı sayfa','"Palatino Linotype",Palatino,serif'],
 mono:['Tek aralıklı','Eşit harf genişliği','ui-monospace,monospace'],
 hand:['El yazısı','Bitişik harfler','cursive,"Segoe Script","Brush Script MT"'],
 fun:['Eğlenceli','Dekoratif','casual,"Comic Sans MS","Chalkboard SE","Lexora El",fantasy'],
 cond:['Dar','Sıkışık harfler','"sans-serif-condensed","Arial Narrow",sans-serif'],
 thin:['İnce','Hafif çizgiler','"sans-serif-light","Segoe UI Light",sans-serif'],
 ital:['Eğik','İtalik','Georgia,"Times New Roman",serif'],
 wide:['Geniş','Aralıklı harfler','Verdana,"Noto Sans",sans-serif']
};
// Sıra ekrandaki iki sütun: sol = ders yazıları yukarıdan aşağı, sağ = diğerleri (lt-secs)
const names={main:'Ana ders metni',gloss:'Kelime altı anlam',translation:'Cümle çevirisi',list:'Kelime listesi',sentence:'Cümle modu',caption:'Ses ve video altyazısı',word:'Sözlük penceresi'};
const colors={auto:'Otomatik',accent:'Vurgu',blue:'Mavi',green:'Yeşil'};
const ranges={size:['Yazı boyutu',10,36],line:['Satır aralığı',1,2.5,.05],icon:['Simge boyutu',20,29],gap:['Satır içi boşluk',7,20],tr:['Anlam',11,24],en:['İngilizce anlam',11,24],image:['Görsel boyutu',36,88]};
// v1073: tablette (kısa kenar ≥ 600, dokunmatik) hiçbir ayar yapılmadan geniş puntoyla açılır; kullanıcının seçtiği boy her zaman üstündür
const tab=typeof screen!=='undefined'&&typeof matchMedia==='function'&&Math.min(screen.width,screen.height)>=600&&matchMedia('(pointer:coarse)').matches;
const base=tab?{ui:{font:'system',size:19,icon:27,gap:14},dict:{font:'system',size:21,tr:18,en:17,image:72,line:1.4,gap:10}}:{ui:{font:'system',size:16,icon:24,gap:12},dict:{font:'system',size:17,tr:14,en:14,image:52,line:1.35,gap:8}};
function range(k,f){
 if(k==='dict'&&f==='gap')return['Kartlar arası boşluk',0,24];
 if(f!=='size')return ranges[f];
 return ({ui:['Menü yazısı',12,24],dict:['Kelime kartı',13,26],gloss:['Kelimeye göre boyut (%)',28,70],list:['Kelime boyutu',12,34]})[k]||['Yazı boyutu',k==='main'?14:11,36];
}
function read(p,k){
 const a=p.appearance||{};
 const main={font:p.font,size:p.size,line:p.line,weight:p.weight,color:a.main?.color||'auto'};
 const fallback={sentence:p.size,translation:Math.round(p.size*.88),gloss:p.glSize||40,list:Math.max(12,Math.min(p.listSize||Math.round(p.size*.8),p.size)),caption:tab?20:16,word:tab?32:26};
 const o=base[k]?{...base[k],...a[k]}:{...main,size:fallback[k]||p.size,...a[k]};
 if(k==='list'||k==='gloss')o.size=fallback[k];
 if(!Object.hasOwn(fonts,o.font))o.font='system';
 if(!Object.hasOwn(colors,o.color))o.color='auto';
 o.weight=o.weight==='bold'?'bold':'normal';
 for(const f of Object.keys(ranges))if(f in o){
  const [,lo,hi]=range(k,f);
  o[f]=Math.max(lo,Math.min(hi,Number(o[f])||lo));
 }
 return o;
}
function linked(p,k){return !p.appearance?.[k]&&!(k==='list'&&p.listSize)&&!(k==='gloss'&&p.glSize)}
function write(p,k,o){
 const a={...p.appearance};p.appearance=a;
 if(o)a[k]={...o};else delete a[k];
 if(k==='main'){
  const {font,size,line,weight}=o||{font:'system',size:tab?26:20,line:1.6,weight:'normal'};
  Object.assign(p,{font,size,line,weight});
  if(o)a.main={color:o.color};
 }
 if(k==='list'||k==='gloss'){
  const key=k==='list'?'listSize':'glSize';
  if(o){p[key]=o.size;delete a[k].size}else delete p[key];
 }
}
function face(o){
 return `font-family:${fonts[o.font][2]};font-style:${o.font==='ital'?'italic':'normal'};letter-spacing:${o.font==='wide'?'.035em':'normal'};`;
}
function ink(o){
 const color={accent:'var(--ac)',blue:'color-mix(in srgb,#378bfa 60%,var(--fg))',green:'color-mix(in srgb,#11a688 60%,var(--fg))'}[o.color];
 return color?'color:'+color+';':'';
}
function type(o){return face(o)+`font-size:${o.size}px;line-height:${o.line};font-weight:${o.weight==='bold'?650:400};`+ink(o)}
function css(p){
 let out='';
 const rule=(selector,props)=>{out+=selector+'{'+props.replaceAll(';','!important;')+'}\n'};
 const a=tab?{ui:{},dict:{},word:{},caption:{},...p.appearance}:p.appearance||{};
 if(a.ui){
  const o=read(p,'ui');
  rule('body :is(.lx-crow-tx,.lx-src-tx) b,body .lx-sgroup',face(o)+'font-size:'+o.size+'px;');
  rule('body #nav button small',face(o)+'font-size:'+Math.min(o.size,15)+'px;');// alt menü beş düğme: taşmasın
  rule('body :is(.lx-crow-tx,.lx-src-tx) small',face(o)+'font-size:'+(o.size-3)+'px;');
  rule('body #nav button .nav-icon,body :is(.lx-crow-ico,.lx-src-ico) .lx-i',`width:${o.icon}px;height:${o.icon}px;`);
  rule('body .lx-crow,body .lx-src',`padding-block:${o.gap}px;min-height:${44+2*o.gap}px;`);
 }
 if(a.dict){
  const o=read(p,'dict'),s='body #v .drow ';
  rule('body #v #dlist .drow',`padding-block:${o.gap/2}px;`);
  rule(s+'.di',face(o)+'line-height:'+o.line+';');
  rule(s+'.di>b','font-size:'+o.size+'px;');
  rule(s+'.di>span','font-size:'+o.tr+'px;');
  rule(s+'.di>span.lx-en','font-size:'+o.tr+'px;');rule(s+'.di>span.lx-def','font-size:'+o.tr+'px;');
  rule('body #v #dlist',`--dim:${o.image}px;`);
  rule(s+':is(img.th,.dimg)',`width:${o.image}px;height:${o.image}px;flex-basis:${o.image}px;`);
 }
 const targets={
  main:':is(#txt:not(.sent2),#vls .vs .vt,#vpage .vps)',
  sentence:':is(#txt.sent2,#vsent .vt)',
  translation:':is(.rdtr,#trb,#vsent .str,#vls .str,#vpage .str)',
  gloss:':is(#txt,#vls,#vpage,#vsent) .w.hasgl::after',
  list:':is(#vsent,#p) .vswr b',
  caption:'#vcc div',
  word:'.lqw'
 };
 for(const [k,target] of Object.entries(targets)){
  if(!a[k]&&!a.main)continue;
  // Preserve the native full-screen caption size when following the lesson.
  if(k==='caption'&&!a[k]){rule('body #v #vcc div',face(read(p,k)));continue}
  const o=read(p,k),s=(k==='word'?'body #sh ':k==='translation'?'body #v:not(#_) ':'body #v ')+target;
  // v793: a section that only picked its own font / size / weight keeps every other inherited measure.
  const own=a[k]||{},partial=a[k]&&k in window.lxPartFont.parts&&Object.keys(own).every(f=>f==='font'||f==='size'||f==='weight'||f==='line'||f==='dist'||f==='bg'||f==='bar');
  if(partial){
   const fam=own.font||a.main?face(o)+ink(o):'';
   if(k==='list'){
    if(fam)rule('body #v :is(#vsent,#p) .vswr :is(b,small)',fam);
    if(own.weight)rule('body #v :is(#vsent,#p) .vswr b','font-weight:'+PW.list[own.weight]+';');
   }else{
    // translation: :not(#_) outranks the reader's own #v #txt .rdtr !important size and italics.
    if(fam)rule(s,fam);
    if(own.weight)rule(s,'font-weight:'+PW[k][own.weight]+';');
    if(k==='translation'&&own.line)rule(s,'line-height:'+o.line+';');
    if(k==='translation'&&own.size)rule(s,'font-size:var(--tr-size,'+o.size+'px);');
   }
   continue;
  }
  if(!a[k]&&k!=='sentence'){
   // Inherit the family and tint, leaving existing relative sizes and spacing intact.
   rule(s,face(o)+ink(o));continue;
  }
  if(k==='gloss'){rule(s,face(o)+ink(o)+'font-weight:'+(o.weight==='bold'?650:400)+';line-height:'+o.line+';');continue}
  rule(s,type(o));
  if(k==='sentence'||k==='main')rule(s+' .w','font-weight:'+(o.weight==='bold'?650:400)+';');
  if(k==='list')rule('body #v :is(#vsent,#p) .vswr small',type({...o,size:o.size*.78}));
  if(k==='word')rule('body #sh :is(.ankim .atr,.ankim .aen,.psent)',type({...o,size:o.size*.72}));
 }
 // Quick word balloon (#lxpk): own font, weight and a scale for its texts (buttons keep their size).
 const pk=a.peek||{};
 // v796: alt zemin boyası — her yazı türü için ayrı renk (gloss 'word' = kelimenin kendi rengi, p.glossBg)
 const B=(k,m)=>{const c=lxPartBg.hex[a[k]?.bg];return c&&`color-mix(in srgb,${c} ${m}%,${k==='peek'?'var(--card,#fff)':'transparent'})`};
 let b;
 if(b=B('main',24))rule('body #v :is(#txt .ss,#txt.sent2,#vls .vt,#vpage .vt,#vsent .vt)',`background-color:${b};border-radius:6px;-webkit-box-decoration-break:clone;box-decoration-break:clone;`);
 if((b=B('gloss',38))&&!p.glossBg)rule('body #v :is(#txt,#vls,#vpage,#vsent) .w.hasgl:not([data-gl=""])::after',`background-color:${b};border-radius:4px;box-shadow:0 0 0 2px ${b};`);
 const TR='body #v:not(#_) '+targets.translation;
 if(a.translation?.bg==='none')rule(TR,'background:transparent;');else if(b=B('translation',24))rule(TR,`background:${b};border-radius:6px;`);
 if(a.translation?.bar===false)rule(TR,'border-left-color:transparent;');
 if(a.list&&a.list.dist!=null){const g=Math.max(0,Math.min(40,+a.list.dist||0));rule('body #v :is(#vsent,#p) .vswr',`padding-top:${g/2}px;padding-bottom:${g/2}px;min-height:0px;`)}
 if(b=B('list',22))rule('body #v :is(#vsent,#p) .vswr',`background:${b};border-radius:10px;`);
 if(b=B('peek',20)){rule('body #lxpk',`background:${b};`);rule('body #lxpk::before',`background:${b};`)}
 if(pk.font&&Object.hasOwn(fonts,pk.font)){
  rule('body #lxpk',face({font:pk.font}));
  out+='body #lxpk *{font-family:inherit!important}\n';
 }
 if(pk.weight)rule('body #lxpk :is(.lxpk-w,.lxpk-row.main b)','font-weight:'+PW.peek[pk.weight]+';');
 if(pk.size)for(const [q,px] of [['.lxpk-w',18],['.lxpk-row.main b',18],['.lxpk-row.en small',13.5],['.lxpk-row.alt>span',14],['.lxpk-cands button',15.5]])rule('body #lxpk '+q,`font-size:calc(${px}px*var(--pk-scale,1));`);
 else if(tab)for(const [q,px] of [['.lxpk-w',18],['.lxpk-row.main b',18],['.lxpk-row.en small',13.5],['.lxpk-row.alt>span',14],['.lxpk-cands button',15.5]])rule('body #lxpk '+q,`font-size:${px*1.25}px;`);
 return out;
}
// Zemin renkleri (tek liste: ayar satırı, örnek ve ders aynı yerden okur)
window.lxPartBg={hex:{accent:'var(--ac)',yellow:'#f2c037',green:'#2fa866',blue:'#3b82f6',violet:'#8b5cf6',pink:'#ec4899',orange:'#f97316',gray:'#7c8794'},
 names:{none:'Boyasız',word:'Kelimenin rengi',accent:'Vurgu rengi',yellow:'Sarı',green:'Yeşil',blue:'Mavi',violet:'Mor',pink:'Pembe',orange:'Turuncu',gray:'Gri'},
 get(k,p=readerPrefs()){if(k==='gloss'&&p.glossBg)return'word';return p.appearance?.[k]?.bg||(k==='translation'?'accent':'none')},
 set(k,v){if(k==='gloss')D.readerPrefs={...readerPrefs(),glossBg:v==='word'};window.lxPartFont.put(k,'bg',v===(k==='translation'?'accent':'none')||v==='word'?null:v)}};
// Weight pairs per part; def = how the part looks when nothing is chosen.
const PW={translation:{normal:400,bold:650,def:'normal'},gloss:{normal:400,bold:800,def:'bold'},list:{normal:400,bold:700,def:'bold'},peek:{normal:400,bold:800,def:'bold'}};
// Per-part font, weight and size used by Ayarlar > Görünüm (main = p.font / p.weight / p.size).
window.lxPartFont={
 parts:{main:'Ders metni',gloss:'Kelime altı',translation:'Çeviri',list:'Kelime listesi',peek:'Kelime penceresi'},
 own(k,p=readerPrefs()){const f=k==='main'?p.font:p.appearance?.[k]?.font;return Object.hasOwn(fonts,f||'')?f:null},
 get(k,p=readerPrefs()){return this.own(k,p)||this.own('main',p)||'system'},
 css(k,p=readerPrefs()){
  const f=this.own(k,p)||k==='main'?face({font:this.get(k,p)}):'font-family:'+fonts[this.get(k,p)][2]+';';
  return f+(k==='main'?'':'font-weight:'+PW[k][this.weight(k,p)]+';');
 },
 weight(k,p=readerPrefs()){return k==='main'?p.weight:p.appearance?.[k]?.weight||PW[k].def},
 // Any other measure of a part (weight, size); null returns to the default.
 put(k,field,v){
  const p=readerPrefs(),ap={...p.appearance},cur={...ap[k]};
  if(v==null)delete cur[field];else cur[field]=v;
  if(Object.keys(cur).length)ap[k]=cur;else delete ap[k];
  p.appearance=ap;D.readerPrefs=p;saveUi();applyReaderPrefs();
 },
 set(k,f){
  const p=readerPrefs();
  if(f&&!Object.hasOwn(fonts,f))return;
  if(k==='main'){if(f)p.font=f}
  else{
   const ap={...p.appearance},cur={...ap[k]};
   if(f)cur.font=f;else delete cur.font;
   if(Object.keys(cur).length)ap[k]=cur;else delete ap[k];
   p.appearance=ap;
  }
   D.readerPrefs=p;saveUi();applyReaderPrefs();
 }
};
// Sözlük listesinde hangi anlamlar yazsın (varsayılan: Sözlük penceresinde ilk sıradaki anlam; o yoksa diğeri)
window.lxDictShow=f=>{const p=readerPrefs(),v=p['dl'+f];if(f==='Def')return!!v;/* v817: İngilizce açıklama, varsayılan kapalı */if(v!==undefined)return!!v;if(p.dlTr!==undefined||p.dlEn!==undefined)return f==='Tr';const en=lxMeanOrder('dc').find(k=>k!=='syn')==='en';return f==='En'?en:!en};
let last='',style;
window.lxTypeApply=p=>{
 if(!p.appearance&&!style&&!tab)return;
 const key=JSON.stringify([p.appearance,p.font,p.weight,p.size,p.line,p.listSize,p.glSize]);
 if(key===last)return;
 if(!style){style=document.createElement('style');document.head.append(style)}
 style.textContent=css(p);last=key;
};
// host: Ders ayarlarında aynı düzenleyici yerinde açılır; Kaydet yok, her değişiklik hemen işler
window.lxTypeOpen=(start,host)=>{
 if(!host&&document.getElementById('lxType'))return;
 const d=host||document.createElement('dialog'),p=readerPrefs(),lesson=!!names[start];
 let k=start,o;const DL={Tr:lxDictShow('Tr'),En:lxDictShow('En'),Def:lxDictShow('Def')};
 let sync=p.dlSync!==false,ratio=0;
 if(!host){d.id='lxType';d.setAttribute('aria-labelledby','lxTypeTitle');document.body.append(d)}
 const get=q=>d.querySelector(q);
 const example=lxLangSmp(lang(),'sent');
 function preview(){
  const box=get('.lt-example'),[sentence,word,meaning]=example;
  box.style.cssText='';box.className='lt-example';
  if(k==='ui'){
   box.style.cssText=face(o)+`font-size:${o.size}px;padding-block:${o.gap}px`;
   box.innerHTML=`<span style="display:inline-flex;width:${o.icon}px;height:${o.icon}px">${lxIcon('bookopen','solo')}</span><b>Örnek menü satırı</b>`;
  }else if(k==='dict'){
   box.style.cssText=face(o)+'line-height:'+o.line;
   box.innerHTML=`<span style="width:${o.image}px;height:${o.image}px">${lxIcon('dictionary','solo')}</span><div><b style="font-size:${o.size}px">book</b>${DL.Tr?`<div style="font-size:${o.tr}px">kitap</div>`:''}${DL.En?`<div style="font-size:${o.tr}px">volume, title</div>`:''}${DL.Def?`<div style="font-size:${o.tr}px;opacity:.75;font-style:italic">a set of printed pages you read</div>`:''}</div>`;
  }else{
   const m=read(p,'main');
   box.style.cssText=type(k==='gloss'?m:o);
   if(k==='caption')box.classList.add('lt-caption');
   box.textContent=k==='translation'?'Bir kitap okuyorum.':sentence;
   if(['list','word','gloss'].includes(k)){
    box.textContent=word;
    const sub=document.createElement('div');sub.textContent=meaning;
    sub.style.cssText=type({...o,size:k==='gloss'?o.size*m.size/100:o.size*(k==='word'?.72:.78)});
    box.append(sub);box.style.display='block';
   }
  }
 }
 function choices(field,values){
  return Object.entries(values).map(([id,label])=>`<button data-choice="${field}" value="${id}" aria-pressed="${o[field]===id}">${label}</button>`).join('');
 }
 function slider(f){
  const [label,min,max,step=1]=range(k,f);
  return `<div class="lt-control"><label for="lt-${f}">${label}</label><output for="lt-${f}">${o[f]}</output>
  <button data-step="-1" aria-label="${label} azalt">−</button><input id="lt-${f}" data-field="${f}" type="range" min="${min}" max="${max}" step="${step}" value="${o[f]}"><button data-step="1" aria-label="${label} artır">+</button></div>`;
 }
 function render(){
  const child=lesson&&k!=='main',follow=child&&linked(p,k);
  o=read(p,k);
  const fields=k==='ui'?['size','icon','gap']:k==='dict'?['image','size','tr','line','gap']:['size','line'];
  const title=lesson?'Ders yazıları':k==='ui'?'Uygulama görünümü':'Sözlük görünümü';
  const hint=lesson?'Yalnızca ders ekranındaki seçili bölümü düzenler.':k==='ui'?'Menü satırları ve gezinme simgeleri. Ders ve sözlük yazıları ayrı ayarlanır.':'Kelimeler ekranındaki listeyi düzenler. İki anlam da açıksa Sözlük penceresindeki sırayla alt alta yazılır.';
  if(k==='dict')ratio=o.tr/o.size;
  d.innerHTML=(host?'':`<header><button data-act="cancel" class="lx-back" aria-label="Geri" title="Geri">${lxIcon('back')}</button><b id="lxTypeTitle">${title}</b><span class="lt-hsp" aria-hidden="true"></span></header>
  <p>${hint}</p>`)+`
  ${lesson?'<div class="lt-grid lt-secs">'+choices('section',names)+'</div>':''}
  <div class="lt-preview"><small>ÖNİZLEME · ${lesson?names[k]:k==='ui'?'menüler böyle görünür':'sözlük böyle görünür'}</small><div class="lt-example"></div></div>
  ${child?'<label class="lt-link lt-sw"><input type="checkbox" role="switch" '+(follow?'checked':'')+'>Ana ders metninin ayarlarını kullan</label>':''}
  ${follow?'<p>Bu bölüm dersin varsayılan oranlarını kullanır. Ayrı düzenlemek için bağlantıyı kaldır.</p>':
   '<div class="lt-card">'+fields.map(f=>slider(f)+(k==='dict'&&f==='tr'?`<label class="lt-link lt-sw"><input type="checkbox" role="switch" data-sync ${sync?'checked':''}> Kelime kartı ve anlam birlikte büyüsün</label>`:'')).join('')+
   (k==='dict'?['Tr','En','Def'].map(f=>`<label class="lt-link lt-sw"><input type="checkbox" role="switch" data-dl="${f}" ${DL[f]?'checked':''}> ${f==='Tr'?'🇹🇷 Türkçe anlam':f==='En'?'🇬🇧 İngilizce eş anlam':'📘 İngilizce açıklama'} görünsün</label>`).join(''):'')+'</div>'+
   (lesson?'<h4>Kalınlık</h4><div class="lt-grid">'+choices('weight',{normal:'Normal',bold:'Kalın'})+'</div><h4>Yazı rengi</h4><div class="lt-grid">'+choices('color',colors)+'</div>':'')+
   '<h4>Yazı tipi</h4><p>Örnekler cihazındaki yazı tipleriyle gösterilir. Bazıları aynı görünebilir.</p><div class="lt-grid">'+
   choices('font',Object.fromEntries(Object.entries(fonts).map(([id,[label,note]])=>[id,`<b>${label} · Aa</b><small>${note}</small>`])))+
   '</div><button class="lt-reset" data-act="reset">↺ Varsayılan ayar</button>'}`;
  d.querySelectorAll('[data-choice="section"]').forEach(b=>b.setAttribute('aria-pressed',b.value===k));
  d.querySelectorAll('[data-choice="font"] b').forEach(b=>b.style.cssText=face({font:b.parentNode.value}));
  preview();
 }
 function commit(){
   const current=readerPrefs();
   if(lesson){
    for(const field of ['size','font','line','weight','glSize','listSize']){
     if(field in p)current[field]=p[field];else delete current[field];
    }
   }
   current.appearance={...current.appearance};
   for(const key of lesson?Object.keys(names):[k]){
    if(p.appearance?.[key])current.appearance[key]=p.appearance[key];else delete current.appearance[key];
   }
   if(k==='dict'){current.dlTr=DL.Tr;current.dlEn=DL.En;if(DL.Def)current.dlDef=true;else delete current.dlDef;if(sync)delete current.dlSync;else current.dlSync=false}
   D.readerPrefs=current;applyReaderPrefs();
 }
 let dirty=false;function live(){dirty=true;commit();saveUi()}// v803: Kaydet düğmesi yok; her değişiklik anında kalıcı
 function change(el){
  const f=el.dataset.field;
  o[f]=+el.value;el.parentNode.querySelector('output').textContent=el.value;
  if(k==='dict'&&(f==='size'||f==='tr')){
   if(sync&&ratio){// oran korunur: biri değişince öbürü de aynı oranda
    const g=f==='size'?'tr':'size',[,lo,hi]=range(k,g),q=d.querySelector('[data-field="'+g+'"]');
    o[g]=Math.max(lo,Math.min(hi,Math.round(g==='tr'?o.size*ratio:o.tr/ratio)));
    if(q){q.value=o[g];q.parentNode.querySelector('output').textContent=o[g]}
   }else ratio=o.tr/o.size;
  }
  write(p,k,o);preview();live();
 }
 d.oninput=e=>{if(e.target.dataset.field)change(e.target)};
 d.onchange=e=>{if('sync'in e.target.dataset){sync=e.target.checked;ratio=o.tr/o.size;live();return}const dl=e.target.dataset.dl;if(dl){DL[dl]=e.target.checked;if(!DL.Tr&&!DL.En){DL[dl]=true;e.target.checked=true;toast('En az bir anlam açık kalmalı')}preview();live();return}if(e.target.type==='checkbox'){write(p,k,e.target.checked?null:o);render();live()}};
 d.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const {act,choice,step}=b.dataset;
  if(act==='cancel')return d.close();
  if(step){const el=b.parentNode.querySelector('input');if(+step>0)el.stepUp();else el.stepDown();change(el);return}
  if(choice==='section'){k=b.value;render();if(!host)d.scrollTop=0;return}
  if(act==='reset'){if(k==='dict'){DL.Tr=true;DL.En=false;DL.Def=false;sync=true}write(p,k,null);render();live();if(!host)d.scrollTop=0;return}
  if(choice){
   o[choice]=b.value;write(p,k,o);preview();live();
   d.querySelectorAll('[data-choice="'+choice+'"]').forEach(btn=>btn.setAttribute('aria-pressed',btn===b));
  }
 };
 render();if(host)return;d.onclose=()=>{d.remove();if(!dirty)return;if(lesson&&document.querySelector('#sh2 .reader-prefs, #sh2.reader-prefs')){lxRerender();readerPrefsMenu()}else if(tab==='dict'||tab==='settings')draw()};d.showModal();
};
})();
