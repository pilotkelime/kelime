// Bölünmüş paketin büyük dosyası atlanır; konu paketinin LingQ kategorisi otomatik kategoriyi geçer.
const fs=require('fs'),vm=require('vm'),assert=require('assert');const R=require('path').join(__dirname,'..')+'/';
const lib=fs.readFileSync(R+'library.js','utf8'),imp=fs.readFileSync(R+'importer.js','utf8');
const grab=(src,name)=>{const i=src.indexOf('function '+name+'(');assert(i>=0,name);let d=0,j=src.indexOf('{',i);for(;j<src.length;j++){if(src[j]=='{')d++;else if(src[j]=='}'){d--;if(!d)break}}return src.slice(i,j+1)};
const ctx={console,URL,setTimeout,clearTimeout,Blob:class{},window:{},location:{search:'',origin:'x',pathname:'/',hostname:'x'},document:{createElement:()=>({style:{}}),head:{appendChild(){}},body:{classList:{add(){},remove(){}},appendChild(){}},getElementById:()=>null},navigator:{},addEventListener(){},D:{texts:[],courses:[]},DV:1,snCache:{},n:0};
ctx.uid=p=>p+(++ctx.n);ctx.save=()=>{};ctx.queueLessonCovers=()=>{};ctx.toast=()=>{};ctx.draw=()=>{};
vm.createContext(ctx);vm.runInContext(grab(lib,'sentsOf')+'\n'+grab(imp,'packTrs')+'\n'+grab(imp,'packPick'),ctx);
vm.runInContext('var window=this;'+fs.readFileSync(R+'lingqlib.js','utf8'),ctx);
const F=n=>({name:n});const names=['lexora-lingq-ingilizce-kitaplar2.json','lexora-lingq-ingilizce-kitaplar2-parca1.json','lexora-lingq-ingilizce-kitaplar2-parca2.json','lexora-lingq-ingilizce-kitaplar.json','lexora-lingq-rusca-orta2.json'];
let r=ctx.packPick(names.map(F));assert.deepStrictEqual(r.skip.map(f=>f.name),['lexora-lingq-ingilizce-kitaplar2.json']);assert.strictEqual(r.use.length,4);
r=ctx.packPick([F('lexora-lingq-ingilizce-kitaplar2.json')]);assert.strictEqual(r.use.length,1,'parça yoksa büyük dosya kalır');
// kategori
const L={n:'L1',lqid:1,au:'https://a/b.mp3',dur:10,sents:[['Hello there.','Merhaba.']],ts:[[0,2]]};
ctx.importPackData({kind:'kelime-dersleri',courses:[{l:'en',n:'C',lqid:9,lvl:3,lessons:[L]}]});const c=ctx.D.courses[0];c.cat='Kültür ve Yaşam';c.catAuto=1;
ctx.importPackData({kind:'kelime-dersleri',courses:[{l:'en',n:'C',lqid:9,lvl:0,cat:'Bilim ve Teknoloji',lessons:[L]}]});
assert.strictEqual(c.cat,'Bilim ve Teknoloji');assert(!c.catAuto);assert.strictEqual(c.lvl,3);assert.strictEqual(ctx.D.texts.length,1);
c.cat='Benim';ctx.importPackData({kind:'kelime-dersleri',courses:[{l:'en',n:'C',lqid:9,cat:'Kitaplar',lessons:[L]}]});assert.strictEqual(c.cat,'Benim','elle verilen kategori kalır');
console.log('OK pack pick');
