const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const D={models:{1:{flds:['Kelime','Resim','Cümle','Türkçe','İngilizce','Etiketler']}},words:{}};
const ctx=vm.createContext({D,lxIcon:String,document:{addEventListener(){}},window:{},addEventListener(){},setTimeout(){},setInterval(){},
 sentsOfW:w=>w.sent||[],esc:String});
vm.runInContext(require('fs').readFileSync(__dirname+'/../langs.js','utf8'),ctx);/* v915: tek dil kaydı */
for(const f of ['lemma.js','ai.js'])vm.runInContext(fs.readFileSync(__dirname+'/../'+f,'utf8'),ctx,{filename:f});
const tags='⭐⭐ Noun · B1 · YDS · Günlük<div class="hint"><span>💡 Hafıza ipucu</span><b>Ev</b>im</div>';
const ex='My <b>home</b> 🏠.<span style="display:none">Benim <b>evim</b>.</span>';
const home={w:'home',s:2,lv:4,ptry:3,noprep:1,sck:1,sgk:1,tr:'ev',en:'house',img:'h.jpg',tags:'Siklik::2_Orta',
 sent:[{s:'My home 🏠.',t:'Benim evim.'}],note:{mid:1,f:['home','<img src="h.jpg">',ex,'ev','house',tags]}};
D.words['en:home']=home;
const scan=(w,files=['h.jpg'])=>ctx.lxCardIssues('en:home',w,new Set(files));
const before=JSON.stringify(home);
assert.equal(scan(home).length,0);
assert.equal(JSON.stringify(home),before);
assert(scan(home,[]).some(([g])=>g==='Görsel'));
for(const [field,group] of [['tr','Türkçe'],['en','İngilizce'],['img','Görsel']]){
 assert(scan({...home,[field]:''}).some(([g])=>g===group));
}
const broken=structuredClone(home);
broken.note.f[2]='My home.';broken.note.f[5]='';broken.tr='X';broken.sent=[];
for(const g of ['Türkçe','İpucu','Kategori','Seviye','Tür','Sıklık','Cümle','Çeviri','Biçim','Tutarsızlık'])assert(scan(broken).some(x=>x[0]===g),g);
const two=structuredClone(home);
const NUM=vm.runInContext('NUM',ctx);const pair=(a,b)=>NUM(0,a)+NUM(1,b);
two.tr='ev / yurt';two.en='house / homeland';two.imgs=['h.jpg','y.jpg'];two.alt=['konut','vatan'];
two.sent.push({s:'Our home.',t:'Yurdumuz.'});
two.note.f.splice(1,4,'<img src="h.jpg"><img src="y.jpg">',pair(ex,'Our <b>home</b> 🌍.<div class="strz">(<b>Yurdumuz</b>.)</div>'),pair('ev','yurt'),pair('house','homeland'));
const issues=scan(two,['h.jpg','y.jpg']);
assert.equal(issues.length,0,JSON.stringify(issues));
two.sent[1].t='';two.en='house';
for(const group of ['İngilizce','Çeviri','Görsel'])assert(scan(two).some(([g,,i])=>g===group&&i===2),group);
assert.equal(scan({w:'homes',of:'en:home'}).length,0);
assert.equal(scan({w:'homes',of:'en:missing'})[0][0],'Bağlantı');
console.log('card-audit OK');
