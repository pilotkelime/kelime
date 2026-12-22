// v751: Claude düzeltme dosyası, dışa aktarımdan sonra yalnız RESMİ ya da SEVİYESİ değişen kartı atlamaz (trev); metni değişen kartı yine atlar.
const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{
 window.confirm=()=>true;const out={};
 const png=async c=>{const cv=new OffscreenCanvas(8,8),x=cv.getContext('2d');x.fillStyle=c;x.fillRect(0,0,8,8);return await cv.convertToBlob({type:'image/png'})};
 await putImgs([['a.png',await png('#f00')],['g.png',await png('#ff0')]]);
 noteOf({w:'x'});D.models.builtin.flds=['Kelime','Resim','Cümle','Türkçe','İngilizce','Etiketler'];
 const mk=(l,w,tr,ex)=>({w,l,s:1,lv:1,tr,en:'x',ex,imgs:['a.png'],img:'a.png',note:{mid:'builtin',f:[w,'<img src="a.png">','<div>'+ex+'</div>',tr,'x','']}});
 D.words={'en:pic':mk('en','pic','resim','A pic.'),'en:lvl':mk('en','lvl','seviye','A lvl.'),'en:txt':mk('en','txt','metin','A txt.'),'de:bild':mk('de','bild','resim','Ein Bild.'),'ru:kot':mk('ru','кот','kedi','Это кот.')};
 const rows=Object.fromEntries(Object.keys(D.words).map(k=>[k,lxClaudeRow(k,D.words[k])]));
 out.hasTrev=Object.values(rows).every(x=>Number.isInteger(x.trev)&&Number.isInteger(x.rev));
 // dışa aktarımdan SONRA: Gemini resmi yerleşir (+ etiket), seviye/durum değişir, bir kartın metni değişir
 const ri=D.models.builtin.flds.indexOf('Resim');
 for(const k of ['en:pic','de:bild','ru:kot']){D.words[k]=lxPhotoPatch(D.words[k],['g.png'],ri);D.words[k].tags='kaynak::gemini'}
 D.words['en:lvl'].s=2;D.words['en:lvl'].lv=3;
 D.words['en:txt'].tr='başka metin';
 const card=(w,tr)=>({lemma:w,pos:'Noun',cefr:'A1',freq:2,category:'Günlük',hint:'<b>'+w+'</b> ipucu',senses:[{tr,en:'thing',sentence:'This is a small <b>'+w+'</b> 🙂 on the table.',sentence_tr:'Bu masadaki küçük bir <b>'+tr+'</b>.',from:1}]});
 const fx=(k,tr,withT=true)=>({key:k,rev:rows[k].rev,...(withT?{trev:rows[k].trev}:{}),card:card(D.words[k].w,tr)});
 out.check={pic:lxClaudeCheck(fx('en:pic','resim')),lvl:lxClaudeCheck(fx('en:lvl','seviye')),de:lxClaudeCheck(fx('de:bild','resim')),ru:lxClaudeCheck(fx('ru:kot','kedi')),
  txt:lxClaudeCheck(fx('en:txt','metin')),oldFile:lxClaudeCheck(fx('en:pic','resim',false))};
 lxClaudeApply('en:pic',card('pic','resim'));
 out.kept=[D.words['en:pic'].imgs,D.words['en:pic'].img,!!D.words['en:pic'].cfx,/g\.png/.test(D.words['en:pic'].note.f[ri])];
 return out});
console.log(JSON.stringify(r,null,1));
assert.ok(r.hasTrev,'dışa aktarım trev taşır');
assert.deepStrictEqual([r.check.pic,r.check.lvl,r.check.de,r.check.ru],['','','',''],'yalnız resim/seviye değişen kart atlanmaz (en/de/ru)');
assert.ok(/değişmiş/.test(r.check.txt),'metni değişen kart atlanır');
assert.ok(/değişmiş/.test(r.check.oldFile),'trev taşımayan eski dosyada eski kural');
assert.deepStrictEqual(r.kept,[['g.png'],'g.png',true,true],'sonradan gelen resim korunur');
assert.deepStrictEqual(errs,[]);
console.log('OK claude-fix-trev');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
