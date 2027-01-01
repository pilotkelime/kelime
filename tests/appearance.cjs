const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8');
const src=read('appearance.js'),lib=read('library.js');
let dialog,style,saves=0;
const D={readerPrefs:{size:22,font:'book',listSize:20,glSize:55,wordFollow:false,theme:'cream',sepTheme:true}};
const box={style:{},parentNode:{querySelector:()=>({})},classList:{add(){}},append(){}};
const document={
 createElement:()=>({style:{},querySelector:()=>box,querySelectorAll:()=>[],setAttribute(){},showModal(){},close(){this.onclose()},remove(){dialog=null}}),
 getElementById:()=>dialog,querySelector:()=>null,body:{append(d){dialog=d}},head:{append(s){style=s}}
};
const c=vm.createContext({lxTablet:()=>false,lxRdSize:()=>20,D,tab:'lib',saveUi(){saves++},toast(){},document,lang:()=>'de',lxIcon:()=>'',save(){saves++}});
c.window=c;
vm.runInContext(read('langs.js'),c);// v915: tek dil kaydı
vm.runInContext(lib.slice(lib.indexOf('const LX_MEAN={'),lib.indexOf('// İngilizce alanı',lib.indexOf('const LX_MEAN={'))),c);// v817: sözlük satırının anlam sırası (gerçek yardımcılar)
vm.runInContext(lib.match(/function readerPrefs\(\).*$/m)[0]+'\n'+src.replace('let last=', 'window.api={read,css,write,linked};let last='),c);
c.applyReaderPrefs=()=>c.lxTypeApply(c.readerPrefs());
const click=(dataset,value)=>dialog.onclick({target:{closest:()=>({dataset,value})}});
const slide=(field,value)=>dialog.oninput({target:{dataset:{field},value,parentNode:{querySelector:()=>({})}}});
c.applyReaderPrefs();assert.equal(style,undefined);
const original=JSON.stringify(D);
c.lxTypeOpen('main');assert.match(dialog.innerHTML,/Ana ders metni/);
// v803: Kaydet düğmesi yok; her değişiklik anında uygulanır ve kaydedilir. Hiç dokunmadan kapatmak bir şey değiştirmez.
assert.doesNotMatch(dialog.innerHTML,/data-act="save"/);click({act:'cancel'});assert.equal(dialog,null);assert.equal(JSON.stringify(D),original);assert.equal(saves,0);
c.lxTypeOpen('main');slide('size',31);assert.match(box.style.cssText,/31px/);assert.equal(D.readerPrefs.size,31);assert.equal(saves,1);click({act:'cancel'});assert.equal(D.readerPrefs.size,31,'geri tuşu kaydedileni geri almaz');
c.lxTypeOpen('main');click({act:'reset'});assert.equal(D.readerPrefs.size,20,'varsayılan ayar');assert.equal(saves,2);click({act:'cancel'});
Object.assign(D,JSON.parse(original));c.applyReaderPrefs();saves=0;
c.lxTypeOpen('main');click({choice:'section'},'translation');
assert.match(dialog.innerHTML,/type="checkbox" role="switch" checked/);
dialog.onchange({target:{type:'checkbox',checked:false,dataset:{}}});
slide('size',26);click({choice:'font'},'mono');assert.equal(saves,3);click({act:'cancel'});
assert.match(style.textContent,/rdtr.*monospace.*26px/);
assert.doesNotMatch(style.textContent,/drow|nav|#txt/);
assert.equal(D.readerPrefs.size,22);assert.equal(D.readerPrefs.glSize,55);
assert.equal(D.readerPrefs.listSize,20);assert.equal(D.readerPrefs.wordFollow,false);
c.lxTypeOpen('dict');slide('image',70);slide('tr',16);click({act:'cancel'});
assert.match(style.textContent,/drow.*70px/);assert.match(style.textContent,/lx-en.*16px/);
c.lxTypeOpen('ui');slide('icon',27);click({act:'cancel'});
assert.match(style.textContent,/nav.*27px/);assert.match(style.textContent,/rdtr.*26px/);
const p=c.readerPrefs(),{write,read:pref,css,linked}=c.api;
for(const k of ['main','sentence','translation','list','gloss','caption','word']){
 const o=pref(p,k);write(p,k,{...o,font:'serif',weight:'bold',color:'accent'});
 assert.equal(pref(p,k).font,'serif');
}
assert.equal(p.theme,'cream');assert.equal(p.listSize,20);assert.equal(p.glSize,55);
p.listSize=28;assert.equal(pref(p,'list').size,22);/* v779: liste yazısı metin boyutunu (22) geçemez */p.listSize=18;assert.equal(pref(p,'list').size,18);p.listSize=28;
for(const k of ['list','gloss','translation']){
 write(p,k,null);assert(linked(p,k));
}
assert(!('glSize' in p));assert(!('listSize' in p));
assert.match(css(p),/#vcc div/);assert.match(css(p),/#sh .lqw/);
p.appearance.dict={size:'url(bad)',font:'constructor',image:9999};
assert.doesNotMatch(css(p),/url\(|9999|NaN/);
for(const f of ['sw.js','index.html'])assert(read(f).includes('appearance.js'));
console.log('PASS appearance previews, cancel/save, all scopes, inherited and legacy sizes, CSS bounds and offline wiring');
