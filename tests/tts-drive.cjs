const fs=require('fs'),vm=require('vm'),assert=require('assert'),{webcrypto}=require('crypto');
const src=fs.readFileSync(require('path').join(__dirname,'..','tts.js'),'utf8');
const ls={},ss={},cache=new Map();let fetches=0,stored=null,drive=null,ready=0,saves=0;
const localStorage={getItem:k=>ls[k]??null,setItem:(k,v)=>{ls[k]=String(v)},removeItem:k=>delete ls[k]};
const sessionStorage={getItem:k=>ss[k]??null,setItem:(k,v)=>{ss[k]=String(v)},removeItem:k=>delete ss[k]};
const caches={open:async()=>({match:async k=>cache.get(k.url)||null,put:async()=>{}})};
const ctx={console,crypto:webcrypto,TextEncoder,Blob,Response,Request,URL,AbortController,setTimeout,clearTimeout,localStorage,sessionStorage,caches,
 location:{hash:'',href:'https://pilotkelime.github.io/kelime/',pathname:'/kelime/',search:''},history:{replaceState(){}},addEventListener(){},
 document:{getElementById(){return null}},window:{},D:{texts:[],rvoice:{en:'elevenlabs'}},cur:0,uid:()=> 'lesson1',save:()=>saves++,readerPrefsMenu(){},toast(){},
 lxDriveAudioReady:async()=>{ready++},lxAuStore:async(u,b)=>{stored={u,b}},lxEstCues:x=>{x.cues=[{a:0,b:0,t:x.t}];x.cueEst=1},
 lxDriveSaveLessonAudio:async(x,b)=>{drive={x,b}},
 fetch:async(u,o)=>{fetches++;const body=JSON.parse(o.body);assert(body.text.length<=1050);return new Response(new Blob(['MP3-'+fetches],{type:'audio/mpeg'}),{status:200,headers:{'Content-Type':'audio/mpeg'}})}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(src,ctx);
const text=('This is a sentence with several words. '.repeat(80)+'The end.').trim(),lesson={id:'lesson1',l:'en',n:'Long lesson',t:text};
(async()=>{const progress=[];await ctx.ttsGenerateLesson(lesson,(n,t)=>progress.push([n,t]));
 assert.strictEqual(ctx.ttsConfigured(),true);assert.strictEqual(ctx.ttsConfig().url,'https://lexora-tts.askarhanifi.workers.dev');
 assert(fetches>1);assert.strictEqual(ready,1);assert(stored&&stored.b.size>0);assert(drive&&drive.x===lesson&&drive.b.size===stored.b.size);
 assert(lesson.auLocal===1&&lesson.auTts==='elevenlabs'&&/lesson1-tts-/.test(lesson.au));assert(lesson.cueEst===1);assert(progress.length===fetches);
 const before=fetches;await ctx.ttsGenerateLesson(lesson);assert.strictEqual(fetches,before);assert(saves>=2);
 const localOnly={id:'lesson2',l:'en',n:'Offline Drive',t:'Drive is temporarily unavailable.'};ctx.lxDriveAudioReady=async()=>{throw Error('Google Drive eşitlemesi kurulmadı')};stored=null;drive=null;await ctx.ttsGenerateLesson(localOnly);assert(stored&&stored.b.size>0);assert.equal(localOnly.auLocal,1);assert.equal(localOnly.auDrivePending,1);assert.equal(drive,null);
 console.log('OK ElevenLabs lesson generation and Drive handoff',fetches+' chunks',stored.b.size+' bytes');
})().catch(e=>{console.error(e);process.exit(1)});
