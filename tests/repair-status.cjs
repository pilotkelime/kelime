const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs');
const ctx=vm.createContext({crypto:require('node:crypto').webcrypto,TextEncoder,document:{addEventListener(){}},window:{},addEventListener(){},setInterval(){},setTimeout(){},esc:s=>String(s).replaceAll('<','&lt;')});
for(const f of ['ai.js','backup.js'])vm.runInContext(fs.readFileSync(__dirname+'/../'+f,'utf8'),ctx);
const last={},notice={},history=new Map(),steps=[];
const D=ctx.D={models:{},words:{}};
const input=[],pairs=[];
for(let i=1;i<=2200;i++){
 const id='E'+String(i).padStart(5,'0')+'-1',ex='Example '+i;
 pairs.push([id,ex]);input.push([id,'Çeviri '+i]);
 D.words['en:item'+i]={w:'item'+i,ex,s:1,img:'keep',sc:{due:12}}
}
const file={name:'test.json',text:async()=>JSON.stringify(input)};
let yes=true,fail=false,edit=false;
Object.assign(ctx,{setTimeout:queueMicrotask,clearTimeout,saveT:null,saving:false,noSave:false,save(){},
 restoreRecoveryGet:async k=>history.get(k),
 restoreKv:async cb=>{if(fail)throw Error('disk');cb({put:(v,k)=>history.set(k,v),delete:k=>history.delete(k)})},
 lxRepairDialog:name=>({show:(a,b)=>steps.push([a,b]),ask:async(a,c)=>{
  if(c){D.words['en:item1'].sc={due:14};if(edit)D.words['en:item1'].ex='Edited'}
  return yes
 },close(){}})});
ctx.document.getElementById=k=>k==='lxRepairLast'?last:notice;
ctx.window.lxRepairGuard=f=>f();
(async()=>{
 ctx.fixture=await ctx.lxGHash(pairs);vm.runInContext('lxGChecks[0]=fixture',ctx);
 yes=false;await ctx.lxImportRepair([file]);assert.equal(history.size,0);
 assert.equal(steps.at(-1)[0],'İptal edildi');
 yes=true;fail=true;await ctx.lxImportRepair([file]);assert.equal(steps.at(-1)[0],'Kaydedilmedi');
 assert.equal(D.words['en:item1'].extr,undefined);fail=false;
 edit=true;await ctx.lxImportRepair([file]);assert.match(steps.at(-1)[1],/Önizleme/);assert.equal(history.size,0);
 edit=false;D.words['en:item1'].ex='Example 1';
 await ctx.lxImportRepair([file]);assert.equal(steps.at(-1)[0],'Tamamlandı');
 assert.equal(D.words['en:item1'].extr,'Çeviri 1');assert.equal(D.words['en:item1'].sc.due,14);
 await ctx.lxRepairHistory();assert.match(last.textContent,/test.json/);
 await ctx.lxImportRepair([file]);assert.match(steps.at(-1)[0],/zaten kayıtlı/);
 history.delete('lx-card-repair-receipt-v1');await ctx.lxRepairHistory();assert.match(last.textContent,/Gemini G01/);
 await ctx.lxImportRepair(null);assert.equal(D.words['en:item1'].extr,undefined);
 await ctx.lxImportRepair([{name:'bad.json',text:async()=>'{'}]);assert.match(steps.at(-1)[1],/JSON okunamadı/);
 console.log('Repair receipt, old pack recognition, cancel, duplicate, stale edit, write error, undo OK')
})().catch(e=>{console.error(e);process.exitCode=1});
