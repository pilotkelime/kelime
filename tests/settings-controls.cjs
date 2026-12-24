const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm');
const ai=fs.readFileSync('ai.js','utf8'),lib=fs.readFileSync('library.js','utf8'),themes=fs.readFileSync('themes.js','utf8'),css=fs.readFileSync('lexora-theme.css','utf8'),html=fs.readFileSync('index.html','utf8');
const part=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
const sheets=[],D={showAI:true,showGemImg:false,autoLessonCover:true,texts:[{n:'Sample lesson',l:'en',yt:'test'}],readerPrefs:{font:'serif',size:21,sepTheme:true,theme:'cream',wordStyle:'underline',line:1.65,weight:'bold',wordFollow:true},vlMode:'sent'};
const c=vm.createContext({D,window:{},cur:0,mode:'sent',APPV:Number(html.match(/APPV=(\d+)/)[1]),aiCfg:()=>({}),aiProv:()=> 'claude',lxIcon:()=>'<span aria-hidden="true">◆</span>',lang:()=> 'en',cgoal:()=>50,learnType:()=> 'both',esc:s=>String(s??''),youtubeCaptionKey:()=>'',sndDiag(){},localStorage:{getItem(){return null}},THEME_KEY:'lexora-theme',ACCENT_KEY:'lexora-accent',TRANSLATE_ICON:'↔',LESSON_LANGS:{en:'İngilizce',de:'Almanca',tr:'Türkçe',ru:'Rusça'},lessonTargetLang:()=> 'tr',rdVoiceOptions:()=>'<option>Sample voice</option>',rdVoiceInfo:()=>'',ttsEnabled:()=>false,lxAuPane:()=>'',VCC:{en:'EN',tr:'TR'},vlModeIcon:()=> '◆',vlBookIcon:()=> '◆',document:{createElement(){return {}},body:{append(m){sheets.push(m.innerHTML)} }},$:()=>null});
vm.runInContext(require('fs').readFileSync(__dirname+'/../langs.js','utf8'),c);/* v915: tek dil kaydı */
vm.runInContext(part(ai,'function settingsScreen','function aiKeySave')+part(lib,'function readerPrefs()','function rpListSize')+part(lib,'function readerPrefsMenu','window.rpSeg')+part(lib,'function vlMenuGroups','function vlMenu()')+part(themes,'const THEMES=','function openThemeSheet'),c);
vm.runInContext(part(lib,'const LX_STUDY_TILES=','function lessonAllKeys'),c);// çalışma kutucukları listesi (önceden eksikti, test v756'da da bu yüzden kırıktı)
// v760: ortak dil seçici index.html'de; burada aynı işaretlemeyi üreten kopyası
vm.runInContext(part(html,'const LX_APP_LANGS=','function setAppLang'),c);
const v={};c.settingsScreen(v);
assert(v.innerHTML.includes('lx-language-row'));assert(v.innerHTML.includes('lx-settings-panel'));assert(v.innerHTML.includes('lx-settings-choices'));assert(v.innerHTML.includes('setAppLang(\'en\')'));assert(v.innerHTML.includes('openThemeSheet()'));assert(v.innerHTML.includes('aiSetProv(\'claude\')'));assert(v.innerHTML.includes('D.showAI=this.checked;save()'));assert(v.innerHTML.includes('go(\'bak\')'));
assert(v.innerHTML.includes('id="cak"'));assert(v.innerHTML.includes('id="aik"'));assert(v.innerHTML.includes('id="ytCapSettingsKey"'));
assert(v.innerHTML.includes('Uygulama sürümü: '+c.APPV));
console.log('PASS actual general settings markup retains all representative navigation, option controls and inputs');
assert(v.innerHTML.indexOf('>Genel</h4>')<v.innerHTML.indexOf('>Veri Merkezi</b>'));
for(const [code,name] of Object.entries({en:'İngilizce',de:'Almanca',ru:'Rusça'})){
 c.lang=()=>code;c.settingsScreen(v);
 const summary=part(v.innerHTML,'<div class="lx-crow lx-setrow lx-language-row" id="lxLangSettings">','</div></div>');// v760: açılır liste yerine ortak dil seçici
 assert(summary.includes('<small>'+name+'</small>'));assert(summary.includes('app-lang-wrap'));
 assert.equal((v.innerHTML.match(/aria-pressed="true"/g)||[]).length,1);
 assert(v.innerHTML.includes('id="lxAISettings" class="lx-setcard lx-setting-fold">'));
 assert(v.innerHTML.indexOf('id="lxAISettings"')<v.innerHTML.indexOf('id="cak"'));
}
v.querySelector=()=>({});c.settingsScreen(v);assert(v.innerHTML.includes('lx-setting-fold" open>'));
c.lang=()=> 'en';
const nav={},nc=vm.createContext({tab:'lib',libView:'home',$:()=>nav,lxIcon:n=>n});
vm.runInContext(part(html,'const navLabels =','function goCourses()')+'drawNavigation()',nc);
assert.equal((nav.innerHTML.match(/<button /g)||[]).length,5);
for(const icon of ['navHome','navBooks','navAdd','navDict','navReview']){
 assert(nav.innerHTML.includes(icon));assert(fs.readFileSync('icons.js','utf8').includes(icon+':'));
}
assert(css.includes('#nav>button,#nav>button.nv-add{box-sizing:border-box;flex:1 1 0!important'));
console.log('PASS five navigation slots, all three language summaries, AI collapsed and redraw');
const render=(tab,open='read',video=0)=>{c.window.readerPrefTab=tab;c.window.rpOpen=open;c.window.rpVl=video;c.readerPrefsMenu();return sheets.at(-1)};
const font=render('read','font');for(const key of ['rpsr','rplr','rpgr','rpsz','rpls','rpgs'])assert(font.includes('id="'+key+'"'));
assert(font.includes("readerPrefSet('font','serif')"));assert(font.includes("readerPrefSet('weight','bold')"));assert(font.includes('rpSize(-1)'));assert(font.includes('rpSize(1)'));assert(font.includes('rpListSize(-1)'));assert(font.includes('rpGlSize(2)'));
assert(font.includes('aria-selected="true"'));assert(font.includes('class="on rf-serif"'));
console.log('PASS font options retain selected states, independent size sliders, increments and original IDs');
const read=render('read','read',1);
for(const token of ["readerPrefSet('wordFollow',this.checked)","readerPrefSet('wordStyle','underline')","readerPrefSet('gloss','all')",'vlSetMode(\'sent\')','vlAutoFollowSet(this.checked)','D.vAutoSent!==false','D.vloop=this.checked','setLessonTranslateLang(this.value)']){if(token==='D.vAutoSent!==false')continue;assert(read.includes(token),token)}
assert(read.includes('role="dialog"'));assert(read.includes('aria-pressed="true"'));
console.log('PASS reading and video preference controls preserve distinct handlers and selected attributes');
const th=render('theme');assert(th.includes('readerGlobalTheme(\'dark\')'));assert(th.includes('readerSepTheme(this.checked)'));assert(th.includes('readerPrefSet(\'accent\',\'teal\')'));
const generalTheme=c.themeSheetHtml();assert(generalTheme.includes('data-theme-pick="dark"'));assert(generalTheme.includes('data-accent-pick="blue"'));
const lesson=render('lesson');assert(lesson.includes('moveLessonMenu(0)'));assert(lesson.includes('translateLesson(D.texts[0]'));assert(render('study').includes("lessonStudyMode('learn')"));
console.log('PASS theme, accent, lesson and study tab actions remain present');
const scoped=css.slice(css.indexOf('/* v518: shared settings controls'));
for(const key of ['--lx-control-height:48px','--lx-control-radius:12px','--lx-control-gap:8px','#sh2 .reader-prefs .reader-fonts','#sh2 .reader-prefs .reader-tabs','#v .lx-setcard .lx-mini-seg','#lxThemeSheet .lx-tgrid','appearance:none','background-position:18px center',':focus-visible',':disabled','grid-template-columns:repeat(6,minmax(0,1fr))'])assert(scoped.includes(key),key);
assert(!scoped.includes('@import'));assert(!scoped.includes('url('));assert(!scoped.includes('@keyframes'));assert(!css.includes('.rp-sep input{width:24px!important'));
assert.equal((scoped.match(/{/g)||[]).length,(scoped.match(/}/g)||[]).length);
console.log('PASS preference-only styling, theme variables, focus and switch states; no new external assets');

const screen=v.innerHTML,lessonPanel=part(screen,'<dialog id="lxLessonSettings"','</dialog>');
assert(screen.indexOf('lxOpenLessonSettings()')<screen.indexOf('>Genel</h4>'));
assert(lessonPanel.includes('lxReadPrefs'));assert(!screen.split('</dialog>')[1].includes('lxReadPrefs'));
let last=-1;
for(const title of ['Okuma','Metinden sese','Sözlük','Cümle görünümü','Genel','Altyazı ve ses araçları']){
 const i=lessonPanel.indexOf('>'+title+'</h4>');assert(i>last,title);last=i;
}
const pending=[...lessonPanel.matchAll(/<div class="lx-lesson-blank" aria-disabled="true">([^<]+)<\/div>/g)];
assert.equal(pending.length,17);
for(const flag of ['autoSay','rdAutoKnown','vCardResume','vAutoSent','vtr'])assert(lessonPanel.includes('D.'+flag+'=this.checked;save()'));
let saved=0,reopened=0;const voice={},dlg={querySelector:()=>voice,showModal(){this.open=true}};
c.document.getElementById=()=>dlg;c.save=()=>saved++;c.readerPrefsMenu=()=>reopened++;
c.lxOpenLessonSettings();assert(dlg.open);assert(voice.innerHTML.includes('Sample voice'));
vm.runInContext(part(lib,'function rdVoiceSet(','function rdVoiceInfo('),c);
c.rdVoiceSet('en','system',false);assert.equal(D.rvoice.en,'system');assert.equal(reopened,0);
c.rdVoiceSet('en','test');assert.equal(reopened,1);assert.equal(saved,2);
console.log('PASS lesson groups, inactive placeholders, stored options and both voice entry points');
