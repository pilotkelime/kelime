const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(__dirname+'/../'+f,'utf8');
const models={1:{flds:['Kelime','Resim','Cümle','Türkçe','İngilizce']}};
const home={w:'home',s:1,sc:{reps:4},susp:true,tags:'keep',img:'a.png',imgs:['a.png'],tr:'ev',ex:'My home 🏠.',note:{mid:1,f:['home','<div><img src="a.png"></div>','My home 🏠.','ev','house']}};
const D={words:{'en:home':home,'en:shared':{img:'a.png'}},models,revlog:[{k:'en:home'}]};
const blobs=new Map([['a.png',new Blob(['old'])]]);
let saved;
const ctx=vm.createContext({D,Blob,crypto:require('node:crypto').webcrypto,esc:String,document:{addEventListener(){}},window:{},addEventListener(){},setTimeout(){},setInterval(){},clearTimeout(){},saveT:null,noSave:false,saving:false,save(){},senseList:s=>s?s.split(' / '):[],getImg:async k=>blobs.get(k),putImgs:async a=>a.forEach(([k,v])=>blobs.set(k,v)),restoreKv:async fn=>fn({put:d=>saved=d})});
for(const f of ['ai.js','backup.js'])vm.runInContext(read(f),ctx);
const src=read('anki.js');
vm.runInContext(src.slice(src.indexOf('// A read-only APKG scan.')),ctx);
// Test the planner independently of browser HTML parsing.
ctx.lxPhotoParts=s=>({imgs:[...String(s).matchAll(/src="([^"]+)"/g)].map(m=>m[1]),lines:s?s.split(' / '):[]});
const item={key:'en:home',w:'home',imgs:['a.png'],means:['ev'],ex:['My home.'],rev:ctx.lxRevision(home)};
const check=(w,r)=>ctx.lxPhotoCompare(w,r,models);
Object.assign(item,check(home,item));
assert.equal(item.why,'');
assert.ok(check(home,{...item,ex:['Different.']}).why);
assert.ok(check(home,{...item,means:['aile']}).why);
assert.ok(check(home,{...item,imgs:['1.png','2.png']}).why);
assert.ok(check({...home,aiSenses:[{ex:'Another example.'}]},item).why);
const multi={w:'bank',tr:'kıyı / banka',ex:'River bank',imgs:['1.jpg','2.jpg'],aiSenses:[{ex:'River bank'},{ex:'The bank'}],note:{mid:1,f:['bank','<img src="1.jpg"><img src="2.jpg">','River bank / The bank','kıyı / banka','']}};
const pair={means:['kıyı','banka'],ex:['River bank','The bank'],imgs:['a.jpg','b.jpg']};
assert.equal(check(multi,pair).why,'');assert.ok(check(multi,{...pair,ex:[...pair.ex].reverse()}).why);
for(const [lang,blank] of [['de','<div class="strz">()</div>'],['en','<span>🇹🇷</span><span style="display:none"></span>']]){
 const w=structuredClone(multi),tail='<div><b>2.</b> The bank</div>';
 w.note.f[2]='<div><b>1.</b> '+blank+'</div>'+tail;
 w.aiSenses[0]={img:'prompt'};w.extr='Nehir kıyısı';
 const dup=structuredClone(w);dup.note.f[2]=dup.note.f[2].replace("2.","1.");assert.equal(ctx.lxMissingCaption(dup,models),null);
 const slot=ctx.lxMissingCaption(w,models);assert.ok(slot);
 const fixed=ctx.lxCaptionNext(w,slot,lang);
 assert.ok(fixed.note.f[2].endsWith(tail));assert.ok(fixed.note.f[2].includes('River'));assert.equal(fixed.aiSenses[0].img,'prompt');assert.equal(ctx.lxMissingCaption(fixed,models),null);
 assert.deepEqual(fixed.imgs,w.imgs);assert.equal(fixed.tr,w.tr)
}
(async()=>{
 const scan={read:async()=>new Blob(['new'])};
 await ctx.lxPhotoCommit(scan,[{...item,rev:0}],{});assert.equal(saved,undefined);
 const put=async fn=>fn({put:d=>saved=d});ctx.restoreKv=async()=>{throw Error('quota')};
 await assert.rejects(ctx.lxPhotoCommit(scan,[item],{}),/quota/);assert.equal(D.words[item.key],home);
 ctx.restoreKv=put;
 await ctx.lxPhotoCommit(scan,[item],{});
 const w=saved.words[item.key];assert.match(w.img,/^lxpic_[a-f0-9]{64}\.png$/);assert.ok(w.note.f[1].includes(w.img));
 for(const k of Object.keys(home))if(!['img','imgs','note'].includes(k))assert.deepEqual(w[k],home[k]);
 assert.equal(await blobs.get('a.png').text(),'old');assert.equal(saved.words['en:shared'].img,'a.png');
 assert.equal(saved.models,models);assert.equal(saved.revlog,D.revlog);assert.equal(w.note.f[2],home.note.f[2]);
 assert.ok(read("drive-picker.js").includes("await lxPhotoImport(file,photoLang)}else await apkg1(file)"));
 console.log('photo-only and caption safeguards OK')
})().catch(e=>{console.error(e);process.exitCode=1});
