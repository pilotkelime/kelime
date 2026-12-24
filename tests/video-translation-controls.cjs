const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const lib=fs.readFileSync('library.js','utf8'),imp=fs.readFileSync('importer.js','utf8'),css=fs.readFileSync('lexora-theme.css','utf8');
function row(index){return {dataset:{i:String(index)},children:{},querySelector(s){return this.children[s]||null},appendChild(e){this.children[e.className.includes('vps-tr')?'.vps-tr':'.str']=e}}}
const scroll=[row(0),row(1)],page=[row(0),row(1)],pill={classList:{toggle(){}},setAttribute(k,v){this[k]=v},textContent:''};
const document={querySelectorAll(s){return ({'.lx-tr-pill':[pill],'#vls .vs[data-i]':scroll,'#vpage .vps[data-i]':page,'#vsent .vsb button:first-child':[],'#txt .rdtr':[]})[s]||[]},getElementById:()=>null,createElement:tag=>({tag,hidden:false,textContent:'',className:''})};
const x={l:'en',cues:[{t:'First',tr:'Birinci'},{t:'Second',tr:''}]},D={texts:[x],vtr:false};let fetches=0,saves=0;
const c={saveUi:()=>{},D,lessonTranslateButton:()=>'<svg></svg>TR',lessonTranslation:(x,i)=>x.cues[i]?.tr||'',lessonTranslationMissing:x=>x.cues.some(q=>q.t&&!q.tr),lessonTargetLang:()=> 'tr',vlCap:()=>{},tab:'vlesson',cur:0,vlIdx:0,document,save:()=>saves++,translateLesson:()=>fetches++,sentsOf:()=>[]};c.window=c;vm.createContext(c);
vm.runInContext(lib.slice(lib.indexOf('function syncLessonTrDom('),lib.indexOf('window.toggleLessonTr=toggleLessonTr')),c);
c.toggleLessonTr();assert.equal(D.vtr,true);assert.equal(fetches,1,'partially translated cues must request the remaining translation');
assert.equal(page[0].children['.vps-tr'].textContent,'Birinci');assert.equal(page[0].children['.vps-tr'].hidden,false);
x.cues[1].tr='İkinci';c.syncLessonTrDom(x);assert.equal(page[1].children['.vps-tr'].textContent,'İkinci');assert.equal(scroll[1].children['.str'].hidden,false);
c.toggleLessonTr();assert.equal(page[1].children['.vps-tr'].hidden,true);assert.equal(pill['aria-pressed'],'false');assert.equal(fetches,1);
const src=imp.slice(imp.indexOf('const _trActive='),imp.indexOf('function queueLessonTranslations('));
let redraws=0,synced=0;const y={l:'en',cues:[{t:'First',tr:'Birinci'},{t:'Second'}],t:''};const t={D:{texts:[y],vtr:true},cur:0,tab:'vlesson',toTr:async s=>'TR: '+s,syncLessonTrDom:()=>synced++,draw:()=>redraws++,save:()=>{},toast:()=>{}};t.window=t;vm.createContext(t);vm.runInContext(src,t);
(async()=>{await t.translateLesson(y,{manual:true,fromToggle:true});assert.equal(y.cues[1].tr,'TR: Second');assert(synced>0);assert.equal(redraws,0,'video playback must not be reset when translation arrives');
 assert.match(lib,/class="str vps-tr"/);assert.match(css,/body\.vlmode \.vctl\.vlctl\{display:grid/);assert.match(css,/\.vlctl-right \.vl-action-btn\.vcl\{flex:0 0 44px/);
 console.log('PASS: partial translations appear in page and scroll views without interrupting video; controls use two rows')})().catch(e=>{console.error(e);process.exitCode=1});
