const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('importer.js','utf8'),code=src.slice(src.indexOf('function youtubeVideoId('));
const settings=new Map([['lexora-youtube-caption-key','supadata_test']]);
const c={setInterval:()=>0,URL,Number,String,Error,Array,AbortController,setTimeout,clearTimeout,encodeURIComponent,localStorage:{getItem:k=>settings.get(k)||'',setItem:(k,v)=>settings.set(k,v),removeItem:k=>settings.delete(k)},document:{querySelector:()=>null}};c.window=c;
vm.createContext(c);vm.runInContext(code,c);
assert.equal(c.youtubeVideoId('https://youtu.be/abcdefghijk?t=5'),'abcdefghijk');
assert.equal(c.youtubeVideoId('https://youtube.com/shorts/abcdefghijk'),'abcdefghijk');
assert.equal(c.youtubeVideoId('https://evil.com/watch?v=abcdefghijk'),null);
const result=c.youtubeTranscriptCues([{a:'00:04.5',z:'00:06',t:'two'},{a:0,z:2.5,t:'one'}]);
assert.deepEqual(Array.from(result,x=>x.t),['one','two']);
let requested='';
c.fetch=async (url,options)=>{requested=url;assert.equal(options.headers['x-api-key'],'supadata_test');return{status:200,ok:true,json:async()=>({lang:'en',content:[{offset:1000,duration:2500,text:'First line'},{offset:4000,duration:1500,text:'Second line'}]})}};
const lesson={id:'t1',l:'en',yt:'https://www.youtube.com/watch?v=abcdefghijk'};
let geminiCalls=0,opened=-1;
const ui={lessonYtUrl:{value:'https://youtu.be/abcdefghijk'},lessonYtStatus:{textContent:''},lessonYtImport:{disabled:false},l:{value:'en'},lessonYtName:{value:''}};
Object.assign(c,{document:{querySelector:s=>ui[s.slice(1)]},D:{texts:[lesson]},aiCfg:()=>({key:'gemini-test'}),lang:()=> 'en',youtubeTranscriptGemini:async()=>{geminiCalls++;return{title:'AI',cues:[{a:0,z:2,t:'AI line'}]}},openL:i=>opened=i,uid:()=> 'new',setLast(){},save(){}});
(async()=>{
 await c.importYoutubeLesson();assert.equal(opened,0);assert.equal(requested,'','duplicate must not spend caption credit');
 ui.lessonYtUrl.value='https://youtube.com/shorts/QsHGhZs0RqA';await c.importYoutubeLesson();
 assert.match(requested,/lang=en&mode=native&text=false/);assert.equal(c.D.texts[1].src,'youtube-captions');assert.equal(c.D.texts[1].cues[0].a,1);assert.equal(c.D.texts[1].cues[1].z,5.5);assert.equal(geminiCalls,0);
 ui.lessonYtUrl.value='https://youtu.be/lmnopqrstuv';c.fetch=async()=>({status:206,ok:true,json:async()=>({error:'transcript-unavailable',message:'No captions'})});await c.importYoutubeLesson();assert.equal(c.D.texts[2].src,'youtube-gemini');assert.equal(geminiCalls,1);
 ui.lessonYtUrl.value='https://youtu.be/123456789ab';c.youtubeTranscriptGemini=async()=>{throw Error('unavailable')};await c.importYoutubeLesson();assert.equal(c.D.texts.length,3);assert.match(ui.lessonYtStatus.textContent,/Ders eklenemedi/);
 // A key pasted into the form is saved and used by the same lesson click.
 settings.delete('lexora-youtube-caption-key');ui.ytCapKey={value:'new-caption-key'};
 ui.lessonYtUrl.value='https://youtu.be/123456789ac';
 c.fetch=async(_url,options)=>{assert.equal(options.headers['x-api-key'],'new-caption-key');return{status:200,ok:true,json:async()=>({lang:'en',content:[{offset:0,duration:1500,text:'Saved with pasted key'}]})}};
 await c.importYoutubeLesson();assert.equal(c.D.texts.at(-1).t,'Saved with pasted key');assert.equal(ui.ytCapKey.value,'');assert.equal(settings.get('lexora-youtube-caption-key'),'new-caption-key');
 // Show both provider errors, since a Gemini billing error alone hides the caption failure.
 ui.lessonYtUrl.value='https://youtu.be/123456789ad';c.fetch=async()=>({status:401,ok:false,json:async()=>({message:'Invalid Supadata key'})});
 c.youtubeTranscriptGemini=async()=>{throw Error('Gemini credits depleted')};await c.importYoutubeLesson();
 assert.match(ui.lessonYtStatus.textContent,/Supadata: Invalid Supadata key.*Gemini: Gemini credits depleted/);
 assert.equal(c.D.texts.length,4);
 // The video preview screen uses #yt, while the Add screen uses #lessonYtUrl.
 // Exercise both course choices through the actual course assignment functions.
 const library=fs.readFileSync('library.js','utf8');
 Object.assign(c,{courseOf:id=>c.D.courses.find(x=>x.id===id),$:s=>ui[s.slice(1)],uid:p=>p+'-new'});
 c.D.courses=[{id:'existing-course',l:'en',n:'Derslerim'}];
 vm.runInContext(library.slice(library.indexOf('function pickCourse('),library.indexOf('// sayfalar')),c);
 ui.lessonYtUrl=null;ui.yt={value:'https://youtube.com/shorts/abcdefghij1'};
 ui.cs={value:'existing-course'};ui.cnw={value:'',style:{}};
 c.fetch=async()=>({status:200,ok:true,json:async()=>({lang:'en',content:[{offset:0,duration:1500,text:'Preview line'}]})});
 await c.importYoutubeLesson();assert.equal(c.D.texts.at(-1).c,'existing-course');assert.equal(c.D.texts.at(-1).yt,'https://www.youtube.com/watch?v=abcdefghij1');
 ui.yt.value='https://youtube.com/shorts/abcdefghij2';ui.cs.value='+';ui.cnw.value='Yeni video kursum';
 await c.importYoutubeLesson();assert.equal(c.D.texts.at(-1).c,'c-new');assert.equal(c.D.courses.at(-1).n,'Yeni video kursum');assert.equal(opened,c.D.texts.length-1);
 console.log('PASS caption timings, duplicate guard, pasted key, provider errors, preview save to existing/new course');
})().catch(e=>{console.error(e);process.exitCode=1});
