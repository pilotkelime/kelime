// + menu must contain lesson creation only; directly linked vocabulary forms stay usable.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=n=>fs.readFileSync(require('node:path').join(__dirname,'..',n),'utf8');
const shell=read('shell.js'),home=read('home.js'),backup=read('backup.js'),index=read('index.html');
const part=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)+a.length));
let modal=null;const routes=[],nav={classList:{add(){},remove(){}}};
const head={},box={},target={},cards=['paste','web','file','ai','yt','vid','anki','lingq','list'].map(n=>({dataset:{addSrc:n},hidden:false}));
const list={hidden:false,querySelectorAll:()=>[],querySelector:()=>box};
const root={querySelector:k=>({'.lx-add-head':head,'.lx-srcwrap':list,'.lx-add-target':target}[k]),querySelectorAll:()=>cards};
const c={window:null,document:{getElementById:id=>id==='lxCreate'?modal:null,querySelector:k=>k==='.lx-add'?root:nav,createElement:()=>({remove(){modal=null}}),body:{appendChild:e=>modal=e},addEventListener(){}},lxIcon:n=>'<svg data-icon="'+n+'"></svg>',go:t=>routes.push(t),setTimeout:f=>f(),scrollTo(){}};
c.window=c;vm.createContext(c);
vm.runInContext(part(home,'const SEGS =','window.lxUpdateTextStats'),c);
vm.runInContext(part(shell,'/* v231:', '/* v235:'),c);
c.lxOpenCreate();assert(modal);const html=modal.innerHTML;
assert.equal((html.match(/class="lx-crow"/g)||[]).length,3);
for(const x of ['Ders içe aktar','Yapay zekâ ile ders üret',"LingQ'dan ders getir","lxGoAdd(null)","lxGoAdd('ai')","go('lqimp')"])assert.ok(html.includes(x),x);
assert.doesNotMatch(html,/Anki|Yedek ve eşitleme|go\('bak'\)/);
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
console.log('PASS: three + menu entries, lesson-only submenus, preserved direct vocabulary import and file routes.');
