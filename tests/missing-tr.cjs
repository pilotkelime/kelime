const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const D={models:{7:{flds:['Türkçe']}},words:{
 'en:abode':{w:'abode',s:1,lv:2,img:'home',hint:'x',ptry:2,sck:1,note:{mid:7,f:['']}},
 'en:abolished':{w:'abolished',s:2,tr:'  ',noprep:1},
 'en:abolition':{w:'abolition',s:1,tr:'<br>',note:{mid:7,f:['kaldırma']}},
 'en:aboard':{w:'aboard',s:2,tr:'gemide'},
 'en:skip':{w:'skip',s:3},'en:child':{w:'child',s:1,of:'en:abode'},
 'de:haus':{w:'Haus',s:1}
}};
const ctx=vm.createContext({D,assert,setInterval(){},setTimeout(){},addEventListener(){},lxIcon:String,ALT_MAX:10,norm:String,nk:String,save(){},lang:()=> 'en',memo:(k,f)=>f(),esc:String,cleanM:x=>x||'',senseList:x=>x?[x]:[],document:{addEventListener(){}},window:{},console});
vm.runInContext(require('fs').readFileSync(__dirname+'/../langs.js','utf8'),ctx);/* v915: tek dil kaydı */
for(const f of ['lemma.js','ai.js'])vm.runInContext(fs.readFileSync(__dirname+'/../'+f,'utf8'),ctx,{filename:f});
vm.runInContext(`
FQ.en={m:new Map()};const gaps=trGaps('en'),f={lv:'all',img:'all',src:'all',chk:'notr'};
assert.equal(gaps.length,3);
assert.equal(gaps.every(([,w])=>dictMatch(w,f)),true);
assert.match(bridgePanel(),/Türkçe anlamı yok<\\/span><b>3/);
assert.match(trPrompt(gaps,'en'),/abolished/);
const rs=gaps.map(([key,w],i)=>({key,word:w.w,repairTr:true,tr:['mesken','yürürlükten kaldırıldı','başka'][i]}));
assert.equal(bridgeCore(rs,'de').ok,0);
assert.equal(bridgeCore(jsonObjs(JSON.stringify(rs)),'en').ok,3);
assert.equal(bridgeCore(rs,'en').ok,0);
assert.equal(trGaps('en').length,0);
assert.equal(D.words['en:abolished'].s,2);
assert.equal(D.words['en:abolition'].tr,'kaldırma');
const a=D.words['en:abode'];
assert.equal(a.img,'home');assert.equal(a.lv,2);assert.equal(a.note.f[0],'mesken');
assert.equal(bridgeCore([{word:'abode',tr:'',sentence:'example'}],'en').ok,0);
assert.equal(a.tr,'mesken');
assert.throws(()=>aiApply("en:abode",{tr:"  "}),/Türkçe/);assert.equal(a.tr,"mesken");
`,ctx);
console.log('missing-tr OK');
