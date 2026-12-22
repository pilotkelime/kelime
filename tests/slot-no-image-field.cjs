// v747: a Gemini picture for a card whose note type has no "Resim" field (phrase note types, or a deleted type) is placed on the word
// instead of being skipped with "Kartta Resim alanı yok"; the Anki note itself is left unchanged. Normal cards still get the picture in their note.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route(/translate|wiktionary|youtube|googleapis|ytimg|wikipedia|mymemory|cdnjs/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{D.models=D.models||{};D.models.phr={name:'Öbek',flds:['Öbek','Anlam','Cümle'],tmpls:[{name:'K',qfmt:'{{Öbek}}',afmt:'{{Anlam}}'}],css:''};
 const W={'en:come on':{w:'come on',l:'en',s:1,lv:1,tr:'hadi',ex:'Come on, let us go.',note:{mid:'phr',f:['come on','hadi','Come on, let us go.']}},
  'en:keep up with':{w:'keep up with',l:'en',s:1,lv:1,tr:'ayak uydurmak',ex:'I keep up with the news.',note:{mid:'gone999',f:['x']}},
  'en:house':{w:'house',l:'en',s:1,lv:1,tr:'ev',ex:'A big house.'}};
 noteOf(W['en:house']);W['en:house'].note={mid:noteOf(W['en:house']).mid,f:noteOf(W['en:house']).f};
 const png=Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='),c=>c.charCodeAt(0));
 const out={};for(const k of Object.keys(W)){const staged=new Map();try{const res=await lxSlotApply(W,k,[{j:0,img:'g.png',read:async()=>new Blob([png],{type:'image/png'})}],null,staged);out[k]={ok:res.changed,img:(res.upd||W[k]).img||'',note:JSON.stringify((res.upd||W[k]).note)}}catch(e){out[k]={err:String(e.message||e)}}}
 return out});
console.log(JSON.stringify(r),errs);
for(const k of ['en:come on','en:keep up with','en:house'])assert(!r[k].err,k+' not skipped: '+r[k].err);
assert.strictEqual(r['en:come on'].note,JSON.stringify({mid:'phr',f:['come on','hadi','Come on, let us go.']}),'phrase note left unchanged');
assert(/lxpic_/.test(r['en:house'].note),'normal card: picture also in the Anki note');assert(!errs.length,errs.join());console.log('OK');await b.close()})();
