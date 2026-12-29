const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=f=>fs.readFileSync(f,'utf8'),ctx={window:{},document:{readyState:'loading',addEventListener(){}}};
vm.runInNewContext(read('icons.js'),ctx);
const icon=ctx.window.lxIcon;
for(const [alias,name] of Object.entries({navHome:'home',navBooks:'books',navAdd:'plus',navDict:'dictionary',navReview:'review'})){
 assert.equal(icon(alias),icon(name));assert.match(icon(alias),/<path/);
}
assert.notEqual(icon('bookopen'),icon('dictionary'));
for(const file of ['home.js','ai.js','appearance.js','library.js','lemma.js','index.html','shell.js']){
 for(const [,key] of read(file).matchAll(/lxIcon\('([\w]+)'/g))assert(icon(key)!==icon("missing"),file+' '+key);
}
for(const [title,key] of Object.entries({'Sözlük görünümü</b>':'dictionary'/* eski adı 'Sözlük listesi' */,'Ders Ayarları':'bookopen','Günlük hedef':'target','Tekrar ve deste ayarları':'review','Ders bakımı':'tools','Lexi istatistikleri':'chart'/* v946 (kılavuz M8): Anki modu → Lexi modu */})){
 assert(read('ai.js').includes("lxIcon('"+key+"')}</span><span class=\"lx-crow-tx\"><b>"+title));
}
assert(read('library.js').includes("lxIcon('text','solo')} Metin okuyucusunda aç"));/* metin dersi simgesi: 'text' */
assert.notEqual(icon('text'),icon('dictionary'));
assert(read('library.js').includes("lxIcon('dictionary','solo')}<span>Sözlük</span>"));
console.log('PASS shared navigation, settings and reader icons');
