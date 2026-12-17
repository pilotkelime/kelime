const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs');
const ctx=vm.createContext({crypto:require('node:crypto').webcrypto,TextEncoder,document:{addEventListener(){}},window:{},addEventListener(){},setInterval(){},setTimeout(){},esc:s=>String(s).replaceAll('<','&lt;')});
for(const f of ['ai.js','backup.js'])vm.runInContext(fs.readFileSync(__dirname+'/../'+f,'utf8'),ctx);
const w={w:'Haus',s:1,img:'a.png',sc:{due:321},note:{mid:1,f:['Haus','<img src="a.png">','()','','home','⭐']},pos:'Noun',aiSenses:[{img:'house'}]};
const D={models:{1:{flds:['Kelime','Resim','Cümle','Türkçe','İngilizce','Etiketler']}},words:{'de:haus':w}};
const r={key:'de:haus',word:w.w,rev:ctx.lxRevision(w),tr:'ev',en:'house',ss:[['Das Haus 🏡','Ev']],meta:true};
const plan=ctx.lxRepairPlan(D,[r],false),{next,back}=plan[0];
assert.equal(next.tr,'ev');assert.equal(next.note.f[3],'ev');assert.equal(next.note.f[4],'home');assert.equal(next.note.f[1],w.note.f[1]);assert.equal(next.sc,w.sc);assert.equal(next.aiSenses[0].img,'house');
assert.match(next.note.f[2],/<b>Haus<\/b>/);assert.equal(w.note.f[2],'()');
D.words[r.key]=next;assert.equal(ctx.lxRepairPlan(D,[r],false).length,0);
assert.equal(ctx.lxRevision(ctx.lxRepairPlan(D,[structuredClone(back)],true)[0].next),r.rev);
next.tr='edit';assert.equal(ctx.lxRepairPlan(D,[back],true).length,0);
async function parse(rows,sha256=require('node:crypto').createHash('sha256').update(JSON.stringify(rows)).digest('hex')){
 return ctx.lxParseRepair(new Blob([JSON.stringify({rows,sha256,format:'lexora-repair-1'})]))
}
(async()=>{await parse([r]);await assert.rejects(parse([r,r]));await assert.rejects(parse([r],'bad'));await assert.rejects(parse([{...r,img:'a'}]));await assert.rejects(parse([{...r,tr:'<img>'}]));console.log('recovery ok')})().catch(e=>{console.error(e);process.exitCode=1});
