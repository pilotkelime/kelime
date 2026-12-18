const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs');
const ctx=vm.createContext({crypto:require('node:crypto').webcrypto,TextEncoder,document:{addEventListener(){}},window:{},addEventListener(){},setInterval(){},setTimeout(){},esc:s=>String(s).replaceAll('<','&lt;')});
for(const f of ['ai.js','backup.js'])vm.runInContext(fs.readFileSync(__dirname+'/../'+f,'utf8'),ctx);
const key='de:wort',w={s:1,w:'Wort',tr:'kelime',ex:'Ein Wort.',extr:'Bir kelime.',en:'word',img:'keep',sc:{reps:4},tags:'custom',note:{mid:1,f:['⭐ Noun','other']}};
const d=ctx.D={models:{1:{flds:['Etiketler','Resim']}},words:{[key]:w}};
const row=[key,w.w,w.tr,w.ex,{pos:'Verb',cefr:'A1',hint:'Kısa ipucu',freq:3}];
const parse=(rows,hash)=>ctx.lxParseRepair(new Blob([JSON.stringify({format:'lexora-tags-1',rows,sha256:hash||require('node:crypto').createHash('sha256').update(JSON.stringify(rows)).digest('hex')})]));
(async()=>{
 const [p]=ctx.lxRepairPlan(d,await parse([row]),false);
 assert.equal(p.next.note.f[1],'other');assert.match(p.next.note.f[0],/^⭐ Noun · A1/);
 assert.equal(p.next.hint,'Kısa ipucu');assert.equal(p.next.pos,undefined);
 for(const k of ['img','sc','ex','extr','tr','en','tags'])assert.equal(w[k],p.next[k]);
 d.words[key]=p.next;
 assert.equal(ctx.lxRepairPlan(d,await parse([row]),false).length,0);
 assert.equal(ctx.lxRepairPlan(d,[p.back],true)[0].back.key,key);
 await assert.rejects(parse([row,row]));await assert.rejects(parse([row],'bad'));
 for(const fill of [{hint:'<img>'},{freq:9},{cefr:'C4'},{pos:'<a>'},{en:'rewrite'}])await assert.rejects(parse([[...row.slice(0,4),fill]]));
 d.words[key]={...w,ex:'Changed.'};assert.equal((await parse([row])).length,0);
 d.words[key]={...w,note:undefined,tags:'custom',extr:'Yeni çeviri'};
 const [q]=ctx.lxRepairPlan(d,await parse([row]),false);
 assert.equal(q.next.extr,'Yeni çeviri');assert.equal(q.next.tags,'custom Siklik::3_Cok_sik');
 assert.equal(q.next.pos,'Verb');console.log('Tag import OK')
})().catch(e=>{console.error(e);process.exitCode=1});
