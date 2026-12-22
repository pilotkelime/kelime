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
 fun:['Eğlenceli','Dekoratif','casual,"Comic Sans MS","Chalkboard SE",fantasy'],
 cond:['Dar','Sıkışık harfler','"sans-serif-condensed","Arial Narrow",sans-serif'],
 thin:['İnce','Hafif çizgiler','"sans-serif-light","Segoe UI Light",sans-serif'],
 ital:['Eğik','İtalik','Georgia,"Times New Roman",serif'],
 wide:['Geniş','Aralıklı harfler','Verdana,"Noto Sans",sans-serif']
};
const names={main:'Ana ders metni',sentence:'Cümle modu',translation:'Cümle çevirileri',gloss:'Kelime altı anlamları',list:'Ders içi kelime listesi',caption:'Ses ve video altyazıları',word:'Kelime penceresi'};
const colors={auto:'Otomatik',accent:'Vurgu',blue:'Mavi',green:'Yeşil'};
const ranges={size:['Yazı boyutu',10,36],line:['Satır aralığı',1,2.5,.05],icon:['Simge boyutu',20,29],gap:['Satır içi boşluk',7,20],tr:['Türkçe anlam',11,24],en:['İngilizce anlam',11,24],image:['Görsel boyutu',36,88]};
const base={ui:{font:'system',size:16,icon:24,gap:12},dict:{font:'system',size:17,tr:14,en:14,image:52,line:1.35}};
function range(k,f){
 if(f!=='size')return ranges[f];
 return ({ui:['Menü yazısı',14,20],dict:['Başlık kelimesi',13,26],gloss:['Kelimeye göre boyut (%)',28,70],list:['Kelime boyutu',12,34]})[k]||['Yazı boyutu',k==='main'?14:11,36];
}
function read(p,k){
 const a=p.appearance||{};
 const main={font:p.font,size:p.size,line:p.line,weight:p.weight,color:a.main?.color||'auto'};
 const fallback={sentence:p.size,translation:Math.round(p.size*.88),gloss:p.glSize||40,list:Math.max(12,Math.min(p.listSize||Math.round(p.size*.8),p.size)),caption:16,word:26};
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
  const {font,size,line,weight}=o||{font:'system',size:17,line:1.6,weight:'normal'};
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
 const a=p.appearance||{};
 if(a.ui){
  const o=read(p,'ui');
  rule('body :is(.lx-crow-tx,.lx-src-tx) b,body .lx-sgroup,body #nav button small',face(o)+'font-size:'+o.size+'px;');
  rule('body :is(.lx-crow-tx,.lx-src-tx) small',face(o)+'font-size:'+(o.size-3)+'px;');
  rule('body #nav button .nav-icon,body :is(.lx-crow-ico,.lx-src-ico) .lx-i',`width:${o.icon}px;height:${o.icon}px;`);
  rule('body .lx-crow,body .lx-src',`padding-block:${o.gap}px;min-height:${44+2*o.gap}px;`);
 }
 if(a.dict){
  const o=read(p,'dict'),s='body #v .drow ';
  rule(s+'.di',face(o)+'line-height:'+o.line+';');
  rule(s+'.di>b','font-size:'+o.size+'px;');
  rule(s+'.di>span','font-size:'+o.tr+'px;');
  rule(s+'.di>span.lx-en','font-size:'+o.en+'px;');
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
  const o=read(p,k),s=(k==='word'?'body #sh ':'body #v ')+target;
  // A section that only picked its own font keeps every other inherited measure.
  const fontOnly=a[k]&&Object.keys(a[k]).every(f=>f==='font');
  if(fontOnly&&k==='list'){rule('body #v :is(#vsent,#p) .vswr :is(b,small)',face(o));continue}
  if((!a[k]||fontOnly)&&k!=='sentence'){
   // Inherit the family and tint, leaving existing relative sizes and spacing intact.
   rule(s,face(o)+ink(o));continue;
  }
  if(k==='gloss'){rule(s,face(o)+ink(o)+'font-weight:'+(o.weight==='bold'?650:400)+';line-height:'+o.line+';');continue}
  rule(s,type(o));
  if(k==='sentence'||k==='main')rule(s+' .w','font-weight:'+(o.weight==='bold'?650:400)+';');
  if(k==='list')rule('body #v :is(#vsent,#p) .vswr small',type({...o,size:o.size*.78}));
  if(k==='word')rule('body #sh :is(.ankim .atr,.ankim .aen,.psent)',type({...o,size:o.size*.72}));
 }
 // Quick word balloon (#lxpk): font only, sizes stay its own.
 if(a.peek?.font&&Object.hasOwn(fonts,a.peek.font)){
  rule('body #lxpk',face({font:a.peek.font}));
  out+='body #lxpk *{font-family:inherit!important}\n';
 }
 return out;
}
// Per-part font choice used by Ayarlar > Görünüm > YAZI TİPİ (main = p.font).
window.lxPartFont={
 parts:{main:'Ders metni',gloss:'Kelime altı',list:'Kelime listesi',peek:'Hızlı bakış'},
 own(k,p=readerPrefs()){const f=k==='main'?p.font:p.appearance?.[k]?.font;return Object.hasOwn(fonts,f||'')?f:null},
 get(k,p=readerPrefs()){return this.own(k,p)||this.own('main',p)||'system'},
 css(k,p=readerPrefs()){return face({font:this.get(k,p)})},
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
  D.readerPrefs=p;save();applyReaderPrefs();
 }
};
let last='',style;
window.lxTypeApply=p=>{
 if(!p.appearance&&!style)return;
 const key=JSON.stringify([p.appearance,p.font,p.weight,p.size,p.line,p.listSize,p.glSize]);
 if(key===last)return;
 if(!style){style=document.createElement('style');document.head.append(style)}
 style.textContent=css(p);last=key;
};
window.lxTypeOpen=start=>{
 if(document.getElementById('lxType'))return;
 const d=document.createElement('dialog'),p=readerPrefs(),lesson=!!names[start];
 let k=start,o;
 d.id='lxType';d.setAttribute('aria-labelledby','lxTypeTitle');
 document.body.append(d);
 const get=q=>d.querySelector(q);
 const example=({de:['Ich lese ein Buch.','Buch','kitap'],ru:['Я читаю книгу.','книгу','kitap']})[lang()]||['I read a book.','book','kitap'];
 function preview(){
  const box=get('.lt-example'),[sentence,word,meaning]=example;
  box.style.cssText='';box.className='lt-example';
  if(k==='ui'){
   box.style.cssText=face(o)+`font-size:${o.size}px;padding-block:${o.gap}px`;
   box.innerHTML=`<span style="display:inline-flex;width:${o.icon}px;height:${o.icon}px">${lxIcon('bookopen','solo')}</span><b>Ders ayarları</b>`;
  }else if(k==='dict'){
   box.style.cssText=face(o)+'line-height:'+o.line;
   box.innerHTML=`<span style="width:${o.image}px;height:${o.image}px">${lxIcon('dictionary','solo')}</span><div><b style="font-size:${o.size}px">book</b><div style="font-size:${o.tr}px">kitap</div><div style="font-size:${o.en}px">a written work</div></div>`;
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
  const fields=k==='ui'?['size','icon','gap']:k==='dict'?['size','tr','en','image','line']:['size','line'];
  const title=lesson?'Ders yazıları':k==='ui'?'Uygulama görünümü':'Sözlük listesi';
  const hint=lesson?'Yalnızca ders ekranındaki seçili bölümü düzenler.':k==='ui'?'Menü satırları ve gezinme simgeleri. Ders ve sözlük yazıları ayrı ayarlanır.':'Kelimeler ekranındaki listeyi düzenler. İngilizce anlam, Türkçesi bulunmayan satırlarda görünür.';
  d.innerHTML=`<header><button data-act="cancel" class="lx-back" aria-label="Vazgeç" title="Geri">${lxIcon('back')}</button><b id="lxTypeTitle">${title}</b><button data-act="save">Kaydet</button></header>
  <p>${hint}</p>
  ${lesson?'<div class="lt-grid">'+choices('section',names)+'</div>':''}
  <div class="lt-preview"><small>${names[k]||title} · Canlı önizleme</small><div class="lt-example"></div></div>
  ${child?'<label class="lt-link"><input type="checkbox" '+(follow?'checked':'')+'>Ana ders metninin ayarlarını kullan</label>':''}
  ${follow?'<p>Bu bölüm dersin varsayılan oranlarını kullanır. Ayrı düzenlemek için bağlantıyı kaldır.</p>':
   fields.map(slider).join('')+
   (lesson?'<h4>Kalınlık</h4><div class="lt-grid">'+choices('weight',{normal:'Normal',bold:'Kalın'})+'</div><h4>Yazı rengi</h4><div class="lt-grid">'+choices('color',colors)+'</div>':'')+
   '<h4>Yazı tipi</h4><p>Örnekler cihazındaki yazı tipleriyle gösterilir. Bazıları aynı görünebilir.</p><div class="lt-grid">'+
   choices('font',Object.fromEntries(Object.entries(fonts).map(([id,[label,note]])=>[id,`<b>${label} · Aa</b><small>${note}</small>`])))+
   '</div><button class="lt-reset" data-act="reset">Bu bölümü sıfırla</button>'}`;
  d.querySelectorAll('[data-choice="section"]').forEach(b=>b.setAttribute('aria-pressed',b.value===k));
  d.querySelectorAll('[data-choice="font"] b').forEach(b=>b.style.cssText=face({font:b.parentNode.value}));
  preview();
 }
 function change(el){
  o[el.dataset.field]=+el.value;el.parentNode.querySelector('output').textContent=el.value;
  write(p,k,o);preview();
 }
 d.oninput=e=>{if(e.target.dataset.field)change(e.target)};
 d.onchange=e=>{if(e.target.type==='checkbox'){write(p,k,e.target.checked?null:o);render()}};
 d.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const {act,choice,step}=b.dataset;
  if(act==='cancel')return d.close();
  if(act==='save'){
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
   D.readerPrefs=current;save();applyReaderPrefs();d.close();
   if(lesson&&document.querySelector('#sh2 .reader-prefs, #sh2.reader-prefs')){lxRerender();readerPrefsMenu()}
   return;
  }
  if(step){const el=b.parentNode.querySelector('input');if(+step>0)el.stepUp();else el.stepDown();change(el);return}
  if(choice==='section'){k=b.value;render();d.scrollTop=0;return}
  if(act==='reset'){write(p,k,null);render();d.scrollTop=0;return}
  if(choice){
   o[choice]=b.value;write(p,k,o);preview();
   d.querySelectorAll('[data-choice="'+choice+'"]').forEach(btn=>btn.setAttribute('aria-pressed',btn===b));
  }
 };
 d.onclose=()=>d.remove();render();d.showModal();
};
})();
