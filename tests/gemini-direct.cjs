const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs');
const ctx=vm.createContext({crypto:require('node:crypto').webcrypto,TextEncoder,document:{addEventListener(){}},window:{},addEventListener(){},setInterval(){},setTimeout(){},esc:s=>String(s).replaceAll('<','&lt;')});
for(const f of ['ai.js','backup.js'])vm.runInContext(fs.readFileSync(__dirname+'/../'+f,'utf8'),ctx);
(async()=>{
 const D=ctx.D={models:{},words:{}},pairs=[],translations=[];
 for(let i=1;i<=2200;i++){
  const id='E'+String(i).padStart(5,'0')+'-1',ex='Example '+i;
  pairs.push([id,ex]);translations.push([id,'Çeviri '+i]);
  D.words['en:item'+i]={w:'item'+i,ex,s:1,img:'keep',sc:{due:12}}
 }
 ctx.fixture=await ctx.lxGHash(pairs);vm.runInContext('lxGChecks[0]=fixture',ctx);
 const parse=(r,source)=>ctx.lxParseRepair(new Blob([JSON.stringify(r)]),source);
 const txt=new Blob([pairs.map(p=>JSON.stringify(p)).join('\n')]);
 const rows=await parse(translations.slice().reverse());
 assert.equal(rows.length,2200);assert.equal(rows.gemini,'G01');
 assert.equal(rows[0].key,'en:item2200');assert.equal(rows[0].tx[0][1],'Çeviri 2200');
 const [plan]=ctx.lxRepairPlan(D,rows.slice(0,1),false);
 assert.equal(plan.next.img,'keep');assert.equal(plan.next.ex,'Example 2200');assert.equal(plan.next.extr,'Çeviri 2200');
 const part=translations.slice(0,3);
 await assert.rejects(parse(part));await assert.rejects(parse([part[0],part[0]],txt));
 await assert.rejects(parse([['E00001-1','<script>']],txt));await assert.rejects(parse([['E77777-1','Yanlış']],txt));
 assert.equal((await parse([['E00001-1',null]],txt)).length,0);
 D.words['en:item1'].ex='Changed';D.words['en:item2'].extr='Korunacak';
 await assert.rejects(parse(translations));
 const safe=await parse(part,txt);assert.equal(safe.length,1);assert.equal(safe[0].key,'en:item3');
 D.words['en:extra']={s:1,w:'extra',ex:'Example 3'};
 assert.equal((await parse(part,txt)).length,0);
 console.log('Direct Gemini, reordered input, changed sources, duplicates and partial fallback OK')
})().catch(e=>{console.error(e);process.exitCode=1});
