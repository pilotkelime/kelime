// R36-R38: gizlenen kutuya konan yeni resim korunur; kelime birleşince resim başka cümlenin altına düşmez; anlam sırası değişince gizli resmin kaydı anlamıyla taşınır. en/de.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),p=await(await b.newContext({serviceWorkers:'block'})).newPage();await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
for(const l of['en','de']){const r=await p.evaluate(l=>{const o={},mk=(w,ex,im,x)=>({w,l,s:1,lv:1,tr:'a',ex,aiSenses:[{ex,tr:'a'}],img:im,imgs:im?[im]:[],gs:im?[0]:[],tags:'Resim::Guncel',...x});
 const k=l+':tek';D.words={[k]:mk('tek','Tek burada duruyor.','eski.png',{rd:[0]})};noteOf(D.words[k]);DV++;lxPicHide();const w=D.words[k];o.gizli=[w.img||'',w.oi[0]];w.img='benim.png';w.imgs=['benim.png'];lxPicHide();o.yeni=[w.img,w.rd===undefined,w.oi===undefined,w.gsh[0]===lxSlotHash(k,w.ex)];lxPicHide();o.kalir=w.img;
 const m=(a,b)=>{mergeW(a,b);return a.img||''};
 o.farkli=m(mk('x','Bir cümle.',''),mk('x','Bambaşka cümle.','q.png'));o.ayni=m(mk('x','Bir cümle.',''),mk('x','Bir cümle.','q.png'));o.kendi=m(mk('x','Bir cümle.','k.png'),mk('x','Bir cümle.','q.png'));return o},l);
assert.deepEqual(r,{gizli:['','eski.png'],yeni:['benim.png',true,true,true],kalir:'benim.png',farkli:'',ayni:'q.png',kendi:'k.png'},l+JSON.stringify(r))}
await b.close();console.log('PASS resim-yollari-v1136')})().catch(e=>{console.error(e);process.exit(1)});
