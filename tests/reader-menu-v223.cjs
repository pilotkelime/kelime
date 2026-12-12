const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const lib=fs.readFileSync('library.js','utf8'),imp=fs.readFileSync('importer.js','utf8'),css=fs.readFileSync('lexora-theme.css','utf8');
assert.match(lib,/reader-prefs-foot/);assert.match(css,/reader-prefs \.reader-content\{flex:1;min-height:0;overflow-y:auto/);assert.match(css,/body\.vl-controls-collapsed\.vlmode \.vctl\.vlctl\{left:auto/);
const x={l:'en',cues:[{t:'Hello',tr:'Merhaba'},{t:'World',tr:'Dünya'}],t:''},D={texts:[x],vtrLang:'de',vtr:true},ctx={D,aiCfg:()=>({}),getJ:async u=>({responseData:{translatedText:'DE: '+new URL(u).searchParams.get('q')}}),save:()=>{},toast:()=>{},tab:'vlesson',cur:0,syncLessonTrDom:()=>{},sentsOf:()=>[],};ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(lib.slice(lib.indexOf('const TRANSLATE_ICON='),lib.indexOf('function rdModeMenu(')),ctx);
assert.equal(ctx.lessonTranslation(x,0,'cues','tr'),'Merhaba');assert.equal(ctx.lessonTranslationMissing(x,'de'),true);
vm.runInContext(imp.slice(imp.indexOf('const _trActive='),imp.indexOf('function queueLessonTranslations(')),ctx);
(async()=>{await ctx.translateLesson(x,{manual:true,target:'de',fromToggle:true});assert.equal(x.translations.de.cues[0],'DE: Hello');assert.equal(x.cues[0].tr,'Merhaba');assert.equal(ctx.lessonTranslationMissing(x,'de'),false);assert.equal(ctx.lessonTranslation(x,1,'cues','de'),'DE: World');console.log('PASS: target language translations preserve Turkish and reader controls collapse')})().catch(e=>{console.error(e);process.exitCode=1});
