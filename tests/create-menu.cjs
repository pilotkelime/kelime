// Vocabulary import shares Data Center routes, keeping the lesson submenus separate.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=n=>fs.readFileSync(require('node:path').join(__dirname,'..',n),'utf8');
const shell=read('shell.js'),home=read('home.js'),backup=read('backup.js'),index=read('index.html');
const part=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)+a.length));
let modal=null;const routes=[],nav={classList:{add(){},remove(){}}};
const head={},box={},target={},cards=['paste','web','file','ai','yt','vid','anki','lingq','list'].map(n=>({dataset:{addSrc:n},hidden:false}));
const list={hidden:false,querySelectorAll:()=>[],querySelector:()=>box};
const root={querySelector:k=>({'.lx-add-head':head,'.lx-srcwrap':list,'.lx-add-target':target}[k]),querySelectorAll:()=>cards};
const toggle={focus(){}},panel={setAttribute(){},querySelector:()=>toggle};
const c={window:null,document:{getElementById:id=>id==='lxCreate'?modal:null,querySelector:k=>k==='.lx-add'?root:nav,createElement:()=>({querySelector:()=>panel,remove(){modal=null}}),body:{appendChild:e=>modal=e},addEventListener(){}},lxIcon:n=>'<svg data-icon="'+n+'"></svg>',go:t=>routes.push(t),setTimeout:f=>f(),scrollTo(){}};
c.window=c;vm.createContext(c);
vm.runInContext(part(home,'const SEGS =','window.lxUpdateTextStats'),c);
vm.runInContext(part(shell,'/* v231:', '/* v235:'),c);
c.lxOpenCreate();assert(modal);const html=panel.innerHTML;
assert.equal((html.match(/class="lx-crow"/g)||[]).length,6);/* v1066: Metin yapıştır */assert(html.indexOf('Metin yapıştır')<html.indexOf('Ders içe aktar')&&html.includes("lxGoAdd('paste')"));// v1029 (M15): LingQ'dan ders getir kalktı; kütüphane ve güncel satırı var// v789: 'Keşfet' (depo) satırı eklendi; içe aktarma satırı yine en altta
for(const x of ['Ders içe aktar','Yapay zekâ ile ders üret','Kütüphaneden ders ekle','Güncel yazı ve video ekle',"lxGoAdd(null)","lxGoAdd('ai')","lxCloseCreate();go('depo')","libSet('feed')"])assert.ok(html.includes(x),x);assert.ok(!/LingQ/.test(html),'ana menüde LingQ yok');
assert.match(html,/Kelime ve deste içe aktar/);
assert.doesNotMatch(html,/Yedek|eşitleme|Dışa aktar|go\('bak'\)/);
toggle.onclick();assert.match(panel.innerHTML,/lxImportBack/);
toggle.onclick();assert.equal(panel.innerHTML,html);
vm.runInContext(backup.split('\n').find(l=>l.startsWith('function lxDataImport(')),c);
for(const key of ['anki','lingq','list']){
 toggle.onclick();
 const actions=[...panel.innerHTML.matchAll(/onclick="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(actions.length,3);
 const action=actions.find(a=>a.includes("lxDataImport('"+key+"')"));assert(action);
 vm.runInContext(action,c);assert.equal(modal,null);assert.equal(routes.at(-1),'add');
 assert.deepEqual(cards.filter(x=>!x.hidden).map(x=>x.dataset.addSrc),[key]);
 c.lxOpenCreate();
}
c.lxOpenCreate();assert.equal(modal,null);
c.lxGoAdd(null);assert.equal(routes.at(-1),'add');c.lxAddRefresh();
assert.match(box.innerHTML,/data-src="paste"/);assert.match(box.innerHTML,/data-src="file"/);assert.doesNotMatch(box.innerHTML,/data-src="(?:anki|lingq|list)"/);
c.lxAddSeg('stream');assert.match(box.innerHTML,/data-src="yt"/);assert.match(box.innerHTML,/data-src="vid"/);assert.doesNotMatch(box.innerHTML,/data-src="(?:anki|lingq|list)"/);
c.lxAddSeg('vocab');assert.match(box.innerHTML,/data-src="file"/);assert.doesNotMatch(box.innerHTML,/data-src="(?:anki|lingq|list)"/);
for(const key of ['anki','lingq','list','file']){
 c.lxOpenAddSrc(key);assert.equal(list.hidden,true);
 assert.deepEqual(cards.filter(x=>!x.hidden).map(x=>x.dataset.addSrc),[key]);
 assert.match(backup,new RegExp("lxDataImport\\('"+key+"'\\)"));
}
c.lxAddBack();assert.equal(list.hidden,false);assert.doesNotMatch(box.innerHTML,/data-src="(?:anki|lingq|list)"/);
assert.match(index,/pickApkgFromDrive\(\)/);assert.match(index,/lingqCsv\(this\)/);assert.match(index,/importFile\(this\)/);
console.log('PASS: five + menu entries, shared vocabulary routes, lesson-only submenus, preserved direct vocabulary import and file routes.');
