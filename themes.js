// Tema ve renk seçici (üstteki "Görünüm" düğmesi). Seçimler cihazda tutulur: localStorage 'lexora-theme' ve 'lexora-accent'.
// Palet değişkenleri lexora-theme.css sonundaki :root[data-skin=…] ve :root[data-accent=…] kurallarındadır; uygulama applyTheme() ile (index.html) yapılır.
const THEMES=[
 ['system','Otomatik','Telefonun ayarına uyar',['#f4f7fa','#10243d','#0f8b8d']],
 ['light','Lexora Açık','Lacivert · turkuaz',['#f4f7fa','#10243d','#0f8b8d']],
 ['dark','Lexora Koyu','Arduvaz gri · turkuaz',['#15181d','#e9ecf0','#45c4bf']],
 ['oled','Gece','Siyaha yakın · mavi',['#0b0d12','#e8eaf0','#5b9dff']],
 ['paper','Kâğıt','Sıcak krem, göz yormaz',['#f6f1e7','#2d2a24','#1f7a6d']],
 ['forest','Orman','Koyu yeşil',['#0e1a14','#e8eee9','#69c49c']],
 ['cream','Krem','Sıcak, okumaya uygun',['#f5f0e5','#322b1e','#a87916']],
 ['mint','Nane','Yumuşak yeşil',['#e5efe8','#18372e','#1f7a6d']],
 ['ocean','Okyanus','Koyu petrol yeşili',['#0e2124','#eaf5f4','#58d2ce']]];
const ACCENTS=[['','Tema rengi','linear-gradient(135deg,#0f8b8d 50%,#5b9dff 50%)'],['blue','Mavi','#2d6fcf'],['gold','Altın','#c28a14'],['violet','Mor','#7050d0'],['rose','Gül','#c93b64']];
function themeSheetHtml(){const cur=localStorage.getItem(THEME_KEY)||'system',acc=localStorage.getItem(ACCENT_KEY)||'';
 return`<div class="lx-tback" onclick="closeThemeSheet()"></div><div class="lx-tpanel"><div class="lx-thead"><b>Tema ve renk</b><button type="button" class="lx-tclose" aria-label="Kapat" onclick="closeThemeSheet()">✕</button></div>
<div class="lx-tlabel">Tema</div><div class="lx-tgrid">${THEMES.map(([k,n,d,c])=>`<button type="button" class="lx-topt" data-theme-pick="${k}" aria-pressed="${k===cur}" onclick="pickTheme('${k}')"><span class="lx-tprev" style="background:${c[0]};color:${c[1]}" aria-hidden="true"><i style="background:${c[2]}"></i><u style="background:${c[1]}"></u><u style="background:${c[1]}"></u></span><b>${n}</b><small>${d}</small></button>`).join('')}</div>
<div class="lx-tlabel">Vurgu rengi</div><div class="lx-tacc">${ACCENTS.map(([k,n,c])=>`<button type="button" class="lx-aopt" data-accent-pick="${k}" aria-pressed="${k===acc}" aria-label="${n}" onclick="pickAccent('${k}')"><span style="background:${c}" aria-hidden="true"></span><small>${n}</small></button>`).join('')}</div></div>`}
function openThemeSheet(){let s=document.getElementById('lxThemeSheet');if(s){closeThemeSheet();return}
 s=document.createElement('div');s.id='lxThemeSheet';s.className='lx-tsheet';s.setAttribute('role','dialog');s.setAttribute('aria-modal','true');s.setAttribute('aria-label','Tema ve renk');
 s.innerHTML=themeSheetHtml();document.body.append(s);const b=s.querySelector('.lx-tclose');if(b)b.focus()}
function closeThemeSheet(){const s=document.getElementById('lxThemeSheet');if(s)s.remove()}
function pickTheme(k){if(k==='system')localStorage.removeItem(THEME_KEY);else localStorage.setItem(THEME_KEY,k);applyTheme();themeSheetMarks();try{if(D.readerPrefs&&readerPrefs().sepTheme){D.readerPrefs={...D.readerPrefs,sepTheme:false};save();applyReaderPrefs()}}catch(_){}}
function pickAccent(k){if(k)localStorage.setItem(ACCENT_KEY,k);else localStorage.removeItem(ACCENT_KEY);applyTheme();themeSheetMarks()}
function themeSheetMarks(){const cur=localStorage.getItem(THEME_KEY)||'system',acc=localStorage.getItem(ACCENT_KEY)||'';
 document.querySelectorAll('[data-theme-pick]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themePick===cur)));
 document.querySelectorAll('[data-accent-pick]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.accentPick===acc)))}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeThemeSheet()});
