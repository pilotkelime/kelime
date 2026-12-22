// feed.js (yüklenme sırası lingqlib.js'ten sonra) global tsOf(d) tanımlar; LingQ zaman damgaları bundan etkilenmemeli.
const fs=require('fs'),vm=require('vm'),assert=require('assert');const R=require('path').join(__dirname,'..')+'/';
const lib=fs.readFileSync(R+'library.js','utf8'),imp=fs.readFileSync(R+'importer.js','utf8'),feed=fs.readFileSync(R+'feed.js','utf8');
const grab=(src,name)=>{const i=src.indexOf('function '+name+'(');assert(i>=0,name);let d=0,j=src.indexOf('{',i);for(;j<src.length;j++){if(src[j]=='{')d++;else if(src[j]=='}'){d--;if(!d)break}}return src.slice(i,j+1)};
const el=()=>({style:{},appendChild(){},querySelector(){return el()},set innerHTML(v){},textContent:''});
const ctx={console,URL,URLSearchParams,setTimeout,clearTimeout,Blob:class{},window:{},location:{search:'',origin:'https://pilotkelime.github.io',pathname:'/kelime/',hostname:'pilotkelime.github.io'},
 document:{createElement:el,head:{appendChild(){}},body:{classList:{add(){},remove(){}},appendChild(){}},getElementById:()=>null},navigator:{},addEventListener(){},D:{texts:[],courses:[]},DV:1,snCache:{},n:0};
ctx.uid=p=>p+(++ctx.n);ctx.save=()=>{ctx.DV++};ctx.queueLessonCovers=()=>{};ctx.toast=()=>{};ctx.draw=()=>{};
vm.createContext(ctx);vm.runInContext(grab(lib,'sentsOf')+'\n'+grab(imp,'packTrs'),ctx);
vm.runInContext('var window=this;'+fs.readFileSync(R+'lingqlib.js','utf8'),ctx);
vm.runInContext(grab(feed,'tsOf'),ctx); // sonra yüklenen feed.js'in tsOf'u
const W=ctx,eq=(a,b,m)=>assert.strictEqual(JSON.stringify(a),JSON.stringify(b),m);
const L={n:'Привет. Как у вас дела?',lqid:233812,pos:0,au:'https://s3.amazonaws.com/media.lingq.com/x.mp3',yt:'',dur:51,lvl:1,done:false,tags:['beginner'],
 sents:[['Привет. Как у вас дела?','Merhaba. Nasılsınız?'],['Добро пожаловать в LingQ.',"LingQ'ya hoş geldiniz."],['Как вас зовут?','Adınız ne?']],ts:[[2.5,5.3],[5.5,7.5],[7.5,10.5]]};
const P=()=>({kind:'kelime-dersleri',v:2,from:'lingq',courses:[{l:'ru',n:'LingQ 101 - Getting Started',lqid:88153,src:'lingq-lib',lvl:1,lessons:[JSON.parse(JSON.stringify(L))]}]});
let r=W.importPackData(P());eq([r.nL,r.nA],[1,1]);const x=W.D.texts[0];
eq(x.cues.map(q=>[q.a,q.b]),[[2.5,5.3],[5.5,7.5],[7.5,10.5]],'gerçek LingQ zamanları');assert(!x.cueEst);assert.strictEqual(x.cues[2].tr,'Adınız ne?');
assert.strictEqual(W.D.courses[0].lvl,1);assert.strictEqual(x.l,'ru');
// eski hatalı aktarımın tahmini zamanları yeniden içe aktarınca düzelir, ilerleme korunur
x.cues.forEach((q,i)=>{q.a=i*17;q.b=(i+1)*17});x.cueEst=51;x.done=true;x.po=4;
r=W.importPackData(P());eq([r.nL,r.nU],[0,1]);eq(x.cues.map(q=>q.a),[2.5,5.5,7.5]);assert(!x.cueEst);assert(x.done&&x.po===4);assert.strictEqual(W.D.texts.length,1);
// sesi kullanıcı dosyasıyla değiştirilmiş (auLocal) ve hizalanmış derse dokunulmaz: o ses LingQ'nun sesi değil
x.cueEst=51;x.cueAl=3;x.auLocal=1;x.cues[0].a=1;r=W.importPackData(P());assert.strictEqual(x.cues[0].a,1);assert.strictEqual(r.nT,0);assert.strictEqual(x.cueAl,3);
// LingQ sesiyle çalan derste hizalama/tahmin izi olsa da LingQ'nun kendi zamanları aynen geri yazılır
delete x.auLocal;x.alStat={m:1,n:3};x.cues.forEach((q,i)=>{q.a=i*9+1;q.b=i*9+8});r=W.importPackData(P());eq([r.nU,r.nT],[1,1]);
eq(x.cues.map(q=>[q.a,q.b]),[[2.5,5.3],[5.5,7.5],[7.5,10.5]],'hizalanmış ders LingQ zamanına döndü');assert(!x.cueEst&&!x.cueAl&&!x.alStat);assert.strictEqual(x.cues[2].tr,'Adınız ne?');assert(x.done&&x.po===4);
// işaret yok ama zamanlar bozuk: yine LingQ zamanı; ikinci aktarım hiçbir şeyi değiştirmez
x.cues[1].a=40;x.cues[1].b=44;r=W.importPackData(P());eq([r.nT,x.cues[1].a,x.cues[1].b],[1,5.5,7.5]);r=W.importPackData(P());eq([r.nU,r.nT],[0,0]);
// cümleleri pakettekinden farklı derse (elle düzenlenmiş) dokunulmaz
x.cues[1].t='Başka bir cümle.';x.cues[1].a=40;r=W.importPackData(P());eq([r.nT,x.cues[1].a],[0,40]);x.cues[1].t='Добро пожаловать в LingQ.';
// gerçek paket verisi (Almanca "Wie heißt du...?", LingQ dersi 30971): 132 sn'lik seste LingQ zamanları 55,42 sn'de biter; tahmini dağılım LingQ zamanına döner
{const ts=[[0,0.81],[0.81,4.86],[4.86,7],[7,9.38]],sn=[['Wie heißt du...?','Adın ne...?'],['Ute: Hallo, guten Tag.','Ute: Merhaba, iyi günler.'],['Ich heiße Ute.','Benim adım Ute.'],['Und wie heißt du?','Peki senin adın ne?']];
 const Q=()=>({kind:'kelime-dersleri',courses:[{l:'de',n:'Anfänger ohne Vorkenntnisse',lqid:1,lessons:[{n:'Wie heißt du...?',lqid:30971,dur:132,au:'https://s3.amazonaws.com/media.lingq.com/w.mp3',sents:sn,ts}]}]});
 W.importPackData(Q());const y=W.D.texts.find(t=>t.lqid===30971);eq(y.cues.map(q=>q.a),[0,0.81,4.86,7]);
 y.cueEst=132;W.lqEstimate(y,132);assert(y.cues[3].a>60,'tahmini dağılım 132 sn\'ye yayılır: '+y.cues[3].a);r=W.importPackData(Q());eq([r.nT,y.cues.map(q=>[q.a,q.b])],[1,ts]);assert(!y.cueEst)}
console.log('OK ts clash');
