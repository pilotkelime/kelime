// "Rusça · İlk 10" pilotu (russianPreview/russianSave) uygulamadan kaldırıldı; yerine açılışta YALNIZ o pilotun kartlarını temizleyen russianClearPilot geldi (russian.js başı, index.html boot).
// Veri güvenliği: kullanıcının kendi Rusça kartları, İngilizce kaynak kart ve pilota yalnız benzeyen kartlar silinmez.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8'),src=read('russian.js'),html=read('index.html');
const pilot=(w,k,o)=>({w,s:1,lv:2,tr:'elma',ruPilot:true,deck:'Rusça · İlk 10',sourceKey:'en:'+k,...o});
const words={'en:apple':{w:'apple',s:1,tr:'elma',en:'apple',ex:'I ate an apple.',img:'a.jpg',imgs:['a.jpg','b.jpg'],note:{mid:1,nid:91,f:['apple']}},
 'ru:яблоко':pilot('яблоко','apple'),'ru:дом':pilot('дом','house',{lv:4}),
 'ru:книга':{w:'книга',s:1,lv:3,tr:'kitap',deck:'Rusça · İlk 10'},// aynı destede ama pilot işareti yok
 'ru:вода':pilot('вода','water',{deck:'Rusça'}),// başka desteye taşınmış
 'ru:хлеб':pilot('хлеб','bread',{sourceKey:undefined}),'ru:мир':pilot('мир','x',{sourceKey:'de:welt'}),'ru:кот':pilot('кот','cat',{ruPilot:1}),
 'de:haus':pilot('Haus','house')};
const D={words:JSON.parse(JSON.stringify(words)),lang:'en'},context={D,document:{querySelector:()=>null}};
vm.createContext(context);vm.runInContext(src,context);
const plain=x=>JSON.parse(JSON.stringify(x)),want=plain(words);delete want['ru:яблоко'];delete want['ru:дом'];
assert.equal(vm.runInContext('russianClearPilot()',context),2);assert.deepEqual(plain(D.words),want);
assert.equal(vm.runInContext('russianClearPilot()',context),0,'ikinci açılışta silinecek bir şey yok');assert.deepEqual(plain(D.words),want);
delete D.words;assert.equal(vm.runInContext('russianClearPilot()',context),0,'kelime yokken hata vermez');
assert.doesNotMatch(src,/russianPreview|russianSave|russianDraft/,'eski pilot ekranı geri gelmedi');
assert.match(html,/if\(russianClearPilot\(\)\)save\(\);/,'her açılışta çalışır, yalnız silinen varsa kaydeder');
console.log('PASS: boot removes only the retired Russian pilot cards; own, moved and look-alike cards stay; repeatable');
