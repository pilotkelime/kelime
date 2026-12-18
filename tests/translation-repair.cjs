const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs');
const ctx=vm.createContext({crypto:require('node:crypto').webcrypto,TextEncoder,document:{addEventListener(){}},window:{},addEventListener(){},setInterval(){},setTimeout(){},esc:s=>String(s).replaceAll('<','&lt;')});
for(const f of ['ai.js','backup.js'])vm.runInContext(fs.readFileSync(__dirname+'/../'+f,'utf8'),ctx);
const d={models:{1:{flds:['Resim','Cümle']}},words:{}};
const old='<div><b>1.</b> One. <span style="display:none">Bir.</span></div>';
const w={w:'two',s:1,img:'pic',sc:{due:2},ex:'One.',extr:'Bir.',note:{mid:1,f:['pic',old+'<div><b>2.</b> <b>Two</b>.</div>']},aiSenses:[{ex:'One.',tr:'Bir.'},{ex:'Two.',img:'prompt'}]};
d.words['en:two']=w;
const r={key:'en:two',word:'two',rev:ctx.lxRevision(w),tx:[['One.','Wrong'],['Two.','İki.']]};
const [{next,back}]=ctx.lxRepairPlan(d,[r],false);
assert.equal(next.extr,'Bir.');assert.equal(next.ex,w.ex);assert.equal(next.img,w.img);assert.equal(next.sc,w.sc);
assert.equal(next.aiSenses[1].img,'prompt');assert.equal(next.aiSenses[1].tr,'İki.');assert.equal(next.note.f[0],'pic');
assert.ok(next.note.f[1].startsWith(old+'<div><b>2.</b> <b>Two</b>.'));assert.ok(next.note.f[1].endsWith('İki.</span></div>'));
assert.equal(ctx.lxRepairPlan(d,[{...r,tx:[['Other.','Başka.']]}],false).length,0);
d.words[r.key]=next;assert.equal(ctx.lxRepairPlan(d,[r],false).length,0);
assert.equal(ctx.lxRevision(ctx.lxRepairPlan(d,[back],true)[0].next),r.rev);
assert.equal(ctx.lxTranslationDelta({ex:'A. / B.'},{key:'en:b',tx:[['B.','İki.'],['A.','Bir.']]},{}).extr,'Bir. / İki.');
assert.match(ctx.lxTranslationDelta({ex:'Haus',note:{mid:1,f:['pic','<div>Haus</div>']}},{key:'de:haus',tx:[['Haus','Ev']]},d.models).note.f[1],/strz/);
async function parse(row){
 const rows=[row],sha256=require('node:crypto').createHash('sha256').update(JSON.stringify(rows)).digest('hex');
 return ctx.lxParseRepair(new Blob([JSON.stringify({rows,sha256,format:'lexora-repair-1'})]))
}
(async()=>{await parse(r);await assert.rejects(parse({...r,tr:'a'}));await assert.rejects(parse({...r,tx:[['Two.','<script>']]}));console.log('Translation, preservation, stale guard, undo and validation OK')})().catch(e=>{console.error(e);process.exitCode=1});
