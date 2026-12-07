const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const words={'en:source':{w:'source',s:1},'ru:existing':{w:'другой',deck:'Rusça · İlk 10'},'ru:imported':{w:'слово',deck:'Rusça · Paket 05G · 35 Kart'}};
for(let i=0;i<10;i++)words['ru:pilot'+i]={w:'пилот'+i,ruPilot:true,deck:'Rusça · İlk 10',sourceKey:'en:source'};
words['ru:lookalike']={w:'другое',ruPilot:true,deck:'Özel',sourceKey:'en:source'};
const D={words};const ctx={D};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'../russian.js'),'utf8'),ctx);
assert.equal(vm.runInContext('russianClearPilot()',ctx),10);
assert.equal(vm.runInContext('russianClearPilot()',ctx),0);
assert.deepEqual(Object.keys(D.words).sort(),['en:source','ru:existing','ru:imported','ru:lookalike']);
console.log('PASS: only the ten marked pilot cards were removed; imported and existing cards remain');
