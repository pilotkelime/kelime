const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('ai.js','utf8'),settings=src.slice(src.indexOf('function settingsScreen'),src.indexOf('function aiKeySave'));
let last=-1;
for(const name of [/* v771: Ayarlar mantık sırası */'>Görünüm<','>Dersler<','>Sözlük</h4>','>Hedef ve bildirimler<','>Çalışma modları<','>Kartlar ve istatistik<','>Yapay zekâ</h4>','>Veri ve bakım<','>Veri Merkezi<','>Ders bakımı<','>Hakkında<']){
 const i=settings.indexOf(name);assert(i>last,name);last=i;
}
assert(!settings.includes('lxLessonCheck('+'btn)'));assert(settings.includes('onclick="lxLessonCheck(this)"'));
const plain={l:'en',n:'plain',t:'A long text for duplicate testing.'};
const D={texts:[plain,{...plain},{l:'en',yt:'valid'},{l:'en',auLocal:1,au:'/missing'},{l:'en',auLocal:1,au:'/ok'},{l:'en',au:'https://example.org/test.mp3'},{l:'en',wu:'not a link',cover:'cover'},{l:'de',keys:['x']},...Array.from({length:3250},(_,i)=>({l:'de',t:'Ders '+i,trs:{0:'test'}}))]};
const before=JSON.stringify(D),node=()=>({children:[],append(n){this.children.push(n)},replaceChildren(){this.children=[]},remove(){}});
const out=node(),status={},panel={isConnected:true,open:true,querySelector:s=>s==='[data-results]'?out:status},btn={closest:()=>panel};
let timer,reads=0;const c=vm.createContext({D,URL,location:{href:'https://example.org/'},performance:{now:()=>1},thumbOf:x=>x.cover||x.yt,ytId:x=>x.yt==='valid',lessonTargetLang:()=> 'tr',document:{createElement:node},caches:{has:async()=>true,open:async()=>({keys:async()=>{reads++;return [{url:'https://example.org/ok'}]}})},setTimeout:f=>timer=f,clearTimeout:()=>timer=null});
vm.runInContext(src.slice(src.indexOf('function lxInspectLesson'),src.indexOf('function settingsScreen')),c);
(async()=>{
 assert.equal(reads,0);await c.lxLessonCheck(btn);const j=panel._scan;assert.equal(j.i,64);
 await c.lxLessonCheck(btn);assert(!timer);assert.equal(j.running,false);
 await c.lxLessonCheck(btn);assert.equal(j.i,128);
 while(timer){const f=timer;timer=null;f()}
 assert.equal(reads,1);assert.equal(j.count,3257);assert.equal(j.rows.missing.length,1);assert.equal(j.rows.missing[0].au,'/missing');
 assert.equal(j.rows.text.length,3252);assert.equal(j.rows.duplicate.length,2);assert.equal(j.rows.links.length,1);assert.equal(j.rows.captions.length,1);assert.equal(j.rows.translation.length,2);
 const group=out.children[2];group.open=true;group.ontoggle();assert.equal(group.children.length,22);
 assert.equal(before,JSON.stringify(D));assert.equal(panel._scan,null);
 console.log('PASS: settings order, on-demand local check, 3258 inputs, pause/resume, audio categories, lazy results, no record changes');
})().catch(e=>{console.error(e);process.exitCode=1});
