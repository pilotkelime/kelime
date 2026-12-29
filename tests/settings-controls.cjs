// Ayarlar ekranı, Ders Ayarları penceresi ve ders içi ayar menüsü: her denetim yerinde, seçili hâli doğru, dokununca doğru ayarı yazar.
// Menüler artık açılan ekranda (DOM) kurulduğu için (v701 açılır bölümler, v796 satır satır yazı ayarları) işaretleme dizgisi yerine gerçek uygulama denenir.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8'),css=read('lexora-theme.css'),html=read('index.html');
const part=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
// --- alt menü: beş yer
const nav={},nc=vm.createContext({tab:'lib',libView:'home',$:()=>nav,lxIcon:n=>n});
vm.runInContext(part(html,'const navLabels =','/* v923: alt menüdeki Kurslar')+'drawNavigation()',nc);
assert.equal((nav.innerHTML.match(/<button /g)||[]).length,5);
for(const icon of ['navHome','navBooks','navAdd','navDict','navReview']){assert(nav.innerHTML.includes(icon));assert(read('icons.js').includes(icon+':'))}
assert(css.includes('#nav>button,#nav>button.nv-add{box-sizing:border-box;flex:1 1 0!important'));
// --- ortak ayar denetimlerinin stili (yalnız v518 bölümü; dosyanın sonuna eklenen başka bölümler değil)
const from=css.indexOf('/* v518: shared settings controls'),scoped=css.slice(from,css.indexOf('/* v520:',from));assert(from>0&&scoped.length>5000);
for(const key of ['--lx-control-height:48px','--lx-control-radius:12px','--lx-control-gap:8px','#sh2 .reader-prefs .reader-fonts','#sh2 .reader-prefs .reader-tabs','#v .lx-setcard .lx-mini-seg','#lxThemeSheet .lx-tgrid','appearance:none','background-position:18px center',':focus-visible',':disabled','grid-template-columns:repeat(6,minmax(0,1fr))'])assert(scoped.includes(key),key);
assert(!scoped.includes('@import'));assert(!scoped.includes('url('));assert(!scoped.includes('@keyframes'));assert(!css.includes('.rp-sep input{width:24px!important'));
assert(!css.includes('@import'));assert.deepEqual([...css.matchAll(/url\(\s*(["']?[^)]{0,60})/g)].map(m=>m[1]).filter(u=>!/^["']?data:/.test(u)),[],'stil dosyası dışarıdan bir şey indirmez');
assert.equal((css.match(/{/g)||[]).length,(css.match(/}/g)||[]).length);
console.log('PASS five navigation slots; preference-only styling, theme variables, focus and switch states; no external assets');

(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage(),errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))errs.push(e.message)});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
await p.evaluate(()=>{D.lang='en';D.words={};D.showAI=true;D.showGemImg=false;D.courses=[{id:'c',l:'en',n:'K'}];const T=['One two three.','Four five six.'];
 D.texts=[{id:'v1',l:'en',c:'c',n:'Sample lesson',t:T.join(' '),cues:T.map((t,i)=>({a:i*3,b:i*3+3,t})),yt:'https://youtu.be/dQw4w9WgXcQ'}];
 D.readerPrefs={font:'serif',size:21,sepTheme:true,theme:'cream',wordStyle:'underline',line:1.65,weight:'bold',wordFollow:true};D.vlMode='sent';DV++;
 window.CALLS=[];for(const f of ['openThemeSheet','aiSetProv','lxTypeOpen']){const o=window[f];window[f]=function(...a){CALLS.push([f,...a.slice(0,1)]);return f==='aiSetProv'?undefined:o.apply(this,a)}}go('settings')});await p.waitForTimeout(250);

// --- 1) Ayarlar ana sayfası (v771 sırası)
const S=await p.evaluate(()=>{const q=s=>document.querySelector('#v '+s);return{groups:[...document.querySelectorAll('#v>h4.lx-sgroup')].map(x=>x.textContent),row:!!q('.lx-setrow'),panel:!!q('.lx-settings-panel'),choices:!!q('.lx-settings-choices'),
 ids:['cak','aik','ytCapSettingsKey','sndt','lxLessonSettings','lxTrashRow','lxMaintenance'].filter(i=>!q('#'+i)),ver:document.querySelector('#v').textContent.includes('Uygulama sürümü: '+APPV),
 ai:[q('#lxAISettings').open,q('#lxAISettings').contains(q('#cak'))&&q('#lxAISettings').contains(q('#aik'))],oldLang:document.querySelectorAll('#v .lx-language-row,#v #lxLangSettings').length}});
assert.deepEqual(S.groups,['Görünüm','Dersler','Sözlük','Hedef ve bildirimler','Çalışma modları','Kartlar ve istatistik','Yapay zekâ','Veri ve bakım','Yardım','Hakkında']);
assert(S.row&&S.panel&&S.choices);assert.deepEqual(S.ids,[]);assert(S.ver,'sürüm yazar');assert.deepEqual(S.ai,[false,true],'yapay zekâ bölümü kapalı başlar, anahtar kutuları içinde');
assert.equal(S.oldLang,0,'v760: dil listesi Ayarlar’dan kalktı, dil yalnız ortak seçiciden değişir');
for(const [code,name] of Object.entries({de:'Almanca',ru:'Rusça',en:'İngilizce'})){
 await p.click('.app-lang-wrap button[data-l="'+code+'"]');await p.waitForTimeout(80);
 const r=await p.evaluate(()=>({l:D.lang,tab,on:[...document.querySelectorAll('.app-lang-wrap button[aria-pressed="true"]')].map(b=>b.getAttribute('aria-label')),voice:document.querySelector('#lxLessonSettings label[for="lxCourseVoice"]').textContent}));
 assert.deepEqual(r,{l:code,tab:'settings',on:[name],voice:'Ses · '+name});
}
await p.click('#v button:has-text("Tema ve renk")');assert.deepEqual(await p.evaluate(()=>CALLS.pop()),['openThemeSheet']);
{const t=await p.evaluate(()=>({d:!!document.querySelector('#lxThemeSheet [data-theme-pick="dark"]'),a:!!document.querySelector('#lxThemeSheet [data-accent-pick="blue"]')}));assert(t.d&&t.a,'tema penceresi');await p.evaluate(()=>document.querySelector('#lxThemeSheet').remove())}
await p.evaluate(()=>document.querySelector('#lxAISettings').open=true);
const box=t=>p.locator('#lxAISettings label.auto',{hasText:t}).locator('input');
assert(await box('ile hazırla düğmesini göster').isChecked());assert(!await box('Gemini resim').isChecked());await box('ile hazırla düğmesini göster').click();await box('Gemini resim').click();assert.deepEqual(await p.evaluate(()=>[D.showAI,D.showGemImg]),[false,true]);
await p.click('#lxAISettings .lx-settings-choices button:has-text("Claude")');assert.deepEqual(await p.evaluate(()=>CALLS.pop()),['aiSetProv','claude']);
await p.evaluate(()=>settingsScreen(document.getElementById('v')));assert(await p.evaluate(()=>document.querySelector('#lxAISettings').open),'yeniden çizimde açık kalır');
assert.equal(await p.locator('#v button[onclick="go(\'bak\')"]').count(),1);await p.click('#v button[onclick="go(\'bak\')"]');await p.waitForTimeout(150);assert.equal(await p.evaluate(()=>tab),'bak');await p.evaluate(()=>{go('settings')});await p.waitForTimeout(250);
console.log('PASS general settings: group order, shared language picker, options write, AI section collapsed and kept open on redraw');

// --- 2) Ders Ayarları penceresi: üç grup, boş (yer tutucu) satır yok, anahtarlar doğru alanı yazar
await p.click('#v button:has-text("Ders Ayarları")');await p.waitForTimeout(150);
const L=await p.evaluate(()=>{const d=document.getElementById('lxLessonSettings');return{open:d.open,g:[...d.querySelectorAll('h4.lx-sgroup')].map(x=>x.textContent),s:[...d.querySelectorAll('.lx-ls-sec')].map(x=>x.dataset.k+(x.open?'+':'')),blank:d.querySelectorAll('.lx-lesson-blank,[aria-disabled="true"]').length,out:document.querySelectorAll('#lxReadPrefs').length,inn:!!d.querySelector('#lxReadPrefs'),voices:d.querySelectorAll('#lxCourseVoice option').length}});
assert.deepEqual(L,{open:true,g:['Okuma','Görünüm','Kelimeler ve çeviri','Ses ve video'],s:['mode','type','look','words','gloss','tr','list','tts','follow','video'],blank:0,out:1,inn:true,voices:L.voices});assert(L.voices>=1,'ses listesi dolu');
await p.evaluate(()=>document.querySelectorAll('#lxLessonSettings details').forEach(d=>{d._keep=1}));
for(const f of ['autoSay','rdAutoKnown','vCardResume','vAutoSent','vtr','vloop','rdAutoNext']){const r=await p.evaluate(f=>{const e=document.querySelector('#lxLessonSettings #lxls-'+f),a=e.checked,others=JSON.stringify({...D,[f]:0});e.click();const R=[a,e.checked,D[f],others===JSON.stringify({...D,[f]:0})];e.click();return[...R,D[f]===a]},f);assert.equal(r[1],!r[0],f);assert.equal(r[2],r[1],f+' yazıldı');assert(r[3],f+' başka ayara dokunmaz');assert(r[4],f)}
const v0=await p.evaluate(()=>{const s=document.querySelector('#lxCourseVoice');s.value='system';s.dispatchEvent(new Event('change',{bubbles:true}));return[D.rvoice.en,!!document.querySelector('#sh2'),document.getElementById('lxLessonSettings').open]});
assert.deepEqual(v0,['system',false,true],'ses seçimi yazılır, ders içi menü açılmaz');
await p.evaluate(()=>document.getElementById('lxLessonSettings').close());
console.log('PASS lesson settings: groups and order, no placeholders, every switch writes only its own option, voice');

// --- 3) Ders içi menü (videolu ders)
await p.evaluate(()=>{openL(0)});await p.waitForFunction(()=>tab==='vlesson'&&document.querySelector('#vsent'));
const menu=async t=>{await p.evaluate(()=>{if(!document.querySelector('#sh2 .reader-prefs'))vlMenu()});await p.evaluate(t=>[...document.querySelectorAll('#sh2 .reader-tabs button')].find(b=>b.textContent===t).click(),t)};
const click=s=>p.evaluate(s=>{const e=document.querySelector('#sh2 '+s);if(!e)throw new Error('yok: '+s);e.click()},s),rp=()=>p.evaluate(()=>JSON.parse(JSON.stringify(readerPrefs())));
await menu('Ders');assert.deepEqual(await p.evaluate(()=>[document.querySelector('#sh2 .reader-prefs').getAttribute('role'),document.querySelector('#sh2 .reader-prefs').getAttribute('aria-modal'),[...document.querySelectorAll('#sh2 .reader-tabs button')].map(b=>b.textContent+(b.className==='on'?'+':'')).join()]),['dialog','true','Ders+,Okuma,Çalış,Görünüm']);
assert(await p.evaluate(()=>[...document.querySelectorAll('#sh2 .rp-lesson-acts button')].some(b=>b.getAttribute('onclick').includes('moveLessonMenu(0)'))));
await menu('Çalış');assert.deepEqual(await p.evaluate(()=>{const got=[],o=window.lessonStudyMode;window.lessonStudyMode=m=>got.push(m);document.querySelector('#sh2 .rp-study-modes button').click();window.lessonStudyMode=o;return[got,!!document.querySelector('#sh2')]}),[['learn'],false]);
// Görünüm: beş yazının her biri kendi satırında (v796); seçili hâller, bağımsız boyutlar
await menu('Görünüm');
const F=await p.evaluate(()=>{const R=(k)=>[...document.querySelectorAll('#sh2 .rp-pr[data-kind="'+k+'"]')].map(r=>r.dataset.part).join();return{ft:R('ft'),wt:R('wt'),sz:R('sz'),ln:R('ln'),bg:R('bg'),vals:[...document.querySelectorAll('#sh2 .rp-pr[data-kind="sz"] output')].map(o=>o.textContent),bold:document.querySelector('#sh2 .rp-pr[data-kind="wt"][data-part="main"] [data-v="bold"]').getAttribute('aria-pressed'),sep:document.querySelector('#sh2 .rp-sep input').checked,rt:document.querySelector('#sh2 .rt-cream').className,acc:[...document.querySelectorAll('#sh2 .reader-accents .on')].map(b=>b.title)}});
const five='main,gloss,translation,list,peek';assert.deepEqual([F.ft,F.wt,F.sz,F.ln,F.bg],[five,five,five,'main,gloss,translation,list',five]);assert.equal(F.vals[0],'21px');assert.equal(F.bold,'true');assert(F.sep);assert.match(F.rt,/^on /);assert.deepEqual(F.acc,['Turkuaz']);
await click('.rp-pr[data-kind="ft"][data-part="main"] .rp-op');assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('#sh2 .rp-pop[data-kind="ft"][data-part="main"] .reader-fonts [aria-pressed="true"]')].map(b=>b.className)),['on rf-serif']);
await click('.rp-pop[data-kind="ft"][data-part="main"] [data-font="mono"]');assert.equal((await rp()).font,'mono');assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('#sh2 .rp-pop[data-kind="ft"][data-part="main"] [aria-pressed="true"]')].map(b=>b.dataset.font)),['mono']);
await click('.rp-pr[data-kind="wt"][data-part="main"] [data-v="normal"]');assert.equal((await rp()).weight,'normal');
const size=()=>p.evaluate(()=>[...document.querySelectorAll('#sh2 .rp-pr[data-kind="sz"] output')].map(o=>parseInt(o.textContent.replace('%',''),10))),step=(k,d)=>click('.rp-pr[data-kind="sz"][data-part="'+k+'"] .rp-st[data-h$="|'+d+'"]');
const z0=await size();await step('gloss',1);let z=await size();assert.deepEqual(z,[z0[0],z0[1]+2,z0[2],z0[3],z0[4]],'kelime altı boyutu tek başına değişir');assert.equal((await rp()).glSize,z[1]);
await step('list',-1);z=await size();assert.deepEqual([z[0],z[1],z[3]],[z0[0],z0[1]+2,z0[3]-1]);assert.equal((await rp()).listSize,z[3]);
await step('main',1);z=await size();assert.deepEqual([z[0],z[1],z[3]],[22,z0[1]+2,z0[3]-1],'metin boyutu elle seçilmiş ötekileri değiştirmez');assert.equal((await rp()).size,22);await step('main',-1);assert.equal((await rp()).size,21);
await click('.ra-teal');await click('.ra-blue');assert.equal((await rp()).accent,'blue');assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('#sh2 .reader-accents .on')].map(b=>b.title)),['Mavi']);
await click('.rp-sep input');assert.equal((await rp()).sepTheme,false);await click('.rp-sep input');assert.equal((await rp()).sepTheme,true);
await click('.reader-swatches button[aria-label="Lexora Koyu teması"]');assert.deepEqual(await p.evaluate(()=>[document.documentElement.dataset.theme,readerPrefs().sepTheme]),['dark',false],'uygulama teması');
console.log('PASS appearance tab: five independent fonts, weights and sizes, selected states, accent and themes');
// Okuma
await menu('Okuma');const lab=(t)=>p.locator('#sh2 label.auto',{hasText:t}).locator('input');
const tick=async t=>{const l=lab(t);assert.equal(await l.count(),1,t);await l.evaluate(e=>e.click())};
assert.deepEqual(await p.evaluate(()=>[[...document.querySelectorAll('#sh2 .rp-mode-row [aria-pressed="true"]')].map(b=>b.textContent),[...document.querySelectorAll('#sh2 .rp-track [aria-checked="true"]')].map(b=>b.dataset.v)]),[['Cümle'],['Kelime atlama']]);
await click('button[onclick="readerPrefSet(\'gloss\',\'all\')"]');assert.equal((await rp()).gloss,'all');assert.equal(await p.evaluate(()=>document.querySelector('#sh2 button[onclick="readerPrefSet(\'gloss\',\'all\')"]').className),'on');
await click('.rp-track [data-v="Takip yok"]');assert.equal((await rp()).wordFollow,false);await click('.rp-track [data-v="Akan çizgi"]');{const q=await rp();assert.deepEqual([q.wordFollow,q.wordStyle],[true,'flow'])}
await tick('kendiliğinden kaysın');assert.equal((await rp()).autoFollow,false);await tick('kendiliğinden kaysın');assert.equal((await rp()).autoFollow,true);
await tick('Bitince sıradaki cümleye geç');await tick('Cümleyi tekrarla');assert.deepEqual(await p.evaluate(()=>[D.vAutoSent,D.vloop]),[false,true]);await tick('Bitince sıradaki cümleye geç');await tick('Cümleyi tekrarla');
// çeviri: eksik çeviri istenir; hedef dil değişir
assert.deepEqual(await p.evaluate(()=>{window.TR=[];window._tl=translateLesson;translateLesson=(x,o)=>{TR.push([x.id,o&&o.target||'tr'])};document.querySelector('#sh2 .reader-translate button').click();const a=[D.vtr,document.querySelector('#sh2 .reader-translate button').getAttribute('aria-pressed')];const s=document.querySelector('#sh2 .reader-translate select');s.value='de';s.dispatchEvent(new Event('change',{bubbles:true}));return[...a,D.vtrLang,TR.map(t=>t.join(':'))]}),[true,'true','de',['v1:tr','v1:de']]);
// ses: ders içinden seçilince yazılır ve menü açık kalır
assert.deepEqual(await p.evaluate(()=>{D.rvoice={};const s=document.querySelector('#sh2 .lx-voice-select');s.value='system';s.dispatchEvent(new Event('change',{bubbles:true}));return[D.rvoice.en,!!document.querySelector('#sh2 .reader-prefs .lx-voice-select')]}),['system',true]);
await p.evaluate(()=>[...document.querySelectorAll('#sh2 .rp-mode-row button')].find(b=>b.textContent==='Kaydır').click());assert.deepEqual(await p.evaluate(()=>[D.vlMode,document.querySelectorAll('#sh2 .rp-mode-row [aria-pressed="true"]').length,document.querySelector('#sh2 .rp-mode-row [aria-pressed="true"]').textContent]),['scroll',1,'Kaydır']);
console.log('PASS reading tab: mode, gloss, tracking, sentence playback, translation target and voice keep distinct handlers and selected states');
assert.deepEqual(errs,[]);console.log('PASS settings-controls');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
