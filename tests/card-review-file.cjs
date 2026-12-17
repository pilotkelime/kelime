const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs'),zlib=require('node:zlib');
const read=f=>fs.readFileSync(__dirname+'/../'+f,'utf8');
const ctx=vm.createContext({Blob,Response,CompressionStream,TextEncoder,setTimeout,console,document:{addEventListener(){}},window:{},addEventListener(){},setInterval(){}});
for(const f of ['ai.js','backup.js'])vm.runInContext(read(f),ctx,{filename:f});
(async()=>{
 const w={w:'abode',tr:'mesken',s:1,img:'SECRET.jpg',sc:{history:'SECRET'},aiSenses:[{ex:'An abode',tr:'Bir mesken',img:'cottage'}],note:{mid:2,f:['<b>abode</b>','<img src="data:image/jpeg;base64,SECRET">','<div onclick="SECRET">A home</div>','<script>SECRET</script>']}};
 const d={words:{'en:abode':w,'de:haus':{s:2,w:'Haus'},'ru:дом':{s:3,w:'дом'}},models:{2:{flds:['Kelime','Resim','Cümle','Etiketler']}},texts:['SECRET'],config:'SECRET'};
 const original=JSON.stringify(d);
 for(const gzip of [true,false]){
  const {blob,name}=await ctx.lxReviewFile(d,()=>{},gzip);
  const raw=gzip?zlib.gunzipSync(Buffer.from(await blob.arrayBuffer())).toString():await blob.text();
  assert(!raw.includes('SECRET'));assert.equal(name.endsWith('.gz'),gzip);
  const {cards,count}=JSON.parse(raw);assert.equal(count,3);assert.equal(cards[2].word,'дом');assert.equal(cards[0].rev,ctx.lxRevision(w));assert.equal(cards[0].fields[0][1],'<b>abode</b>');
  assert.equal(JSON.stringify(d),original)
 }
 await assert.rejects(ctx.lxReviewFile({words:{}},()=>{}),/kelime bulunamadı/);
 const words=Object.fromEntries(Array.from({length:42106},(_,i)=>['en:sample'+i,{...w,w:'sample'+i}]));
 let n=0;const file=await ctx.lxReviewFile({words,models:d.models},x=>n=x);
 const data=JSON.parse(zlib.gunzipSync(Buffer.from(await file.blob.arrayBuffer())));
 assert.equal(data.cards.length,42106);assert.equal(data.cards.at(-1).key,'en:sample42105');assert.equal(n,42106);
 console.log('card-review-file OK',n,file.blob.size,'bytes')
})().catch(e=>{console.error(e);process.exitCode=1})
