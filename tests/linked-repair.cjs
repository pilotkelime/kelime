const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs');
const ctx=vm.createContext({Audio:class{},crypto:require('node:crypto').webcrypto,TextEncoder,document:{addEventListener(){}},window:{},addEventListener(){},setInterval(){},setTimeout(){},esc:s=>String(s).replaceAll('<','&lt;')});
vm.runInContext(require('fs').readFileSync(__dirname+'/../langs.js','utf8'),ctx);/* v915: tek dil kaydı */
for(const f of ['ai.js','backup.js','anki.js'])vm.runInContext(fs.readFileSync(__dirname+'/../'+f,'utf8'),ctx);
ctx.senseList=s=>String(s||'').split(' / ');
const p={s:1,w:'test',tr:'sınav / deneme',en:'exam / trial',ex:'First. / Second.',extr:'Bir. / İki.'};
p.aiSenses=[{ex:p.ex,tr:p.extr},{ex:'Custom.',tr:'Özel.'}];
const child={...p,aiSenses:undefined,en:'exam',sn:1,of:'en:test',extr:'Eski.',img:'1.jpg',sc:{reps:7},note:{mid:1,f:['<b>First.</b> / Second. 🇹🇷Eski.','<b>1.</b> sınav<br><b>2.</b> deneme','<img src="1.jpg">']}};
const key='en:test#1',data=ctx.D={models:{1:{flds:['Cümle','Türkçe','Resim']}},words:{'en:test':p,[key]:child}};
const original=structuredClone(data);
const parts=ctx.senseParts(p);
assert.equal(parts[0].ex,'First.');assert.equal(parts[0].extr,'Bir.');assert.equal(parts[1].ex,'Custom.');
const rows=ctx.lxLinkedRows(data),[plan]=ctx.lxRepairPlan(data,rows,false);
assert.equal(rows.length,1);assert.deepEqual(data,original);
const x=plan.next;
assert.equal(x.tr,'sınav');assert.equal(x.ex,'First.');assert.equal(x.extr,'Bir.');
assert.equal(x.sc,child.sc);assert.equal(x.img,child.img);assert.equal(x.note.f[2],child.note.f[2]);
assert.doesNotMatch(x.note.f[0],/Eski|Second/);assert.match(x.note.f[0],/Bir/);
assert.equal(ctx.lxRepairPlan(data,JSON.parse(JSON.stringify(rows)),false).length,0);
data.words[key]=x;assert.equal(ctx.lxLinkedRows(data).length,0);
const [undo]=ctx.lxRepairPlan(data,[structuredClone(plan.back)],true);
assert.equal(ctx.lxRevision(undo.next),ctx.lxRevision(child));
data.words[key]=child;
for(const patch of [{sn:2},{ex:'Custom.'},{en:'trial'},{tr:'Custom / deneme'},{extr:'Different.'}]){
 data.words[key]={...child,...patch};assert.equal(ctx.lxLinkedRows(data).length,0)
}
data.words[key]=child;p.extr='Only one.';assert.equal(ctx.lxLinkedRows(data).length,0);
console.log('Linked preview, split, media, schedule, mismatches, replay and undo OK')
