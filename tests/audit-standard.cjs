// v754: denetçi ile düzeltme şablonu tek kural: aiApply/Claude düzeltmesinin yazdığı kart metin listesinde (lxFixRows) görünmez; resim eksikleri metin listesine girmez;
// bağlı biçim kart sayılmaz; tür yanında parantezli not ve 'der/das' kabul; kendi notu olan anlam kartının notu düzeltmeyle yeniden yazılır. en/de/ru.
const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{
 window.confirm=()=>true;window.save=()=>{};const out={};
 noteOf({w:'x'});D.models.builtin.flds=['Kelime','Resim','Cümle','Türkçe','İngilizce','Etiketler'];
 const NUM=(i,x)=>'<div style="margin:6px 0"><b style="opacity:.75">'+(i+1)+'.</b> '+x+'</div>';
 const mk=(l,w,tr)=>({w,l,s:1,lv:1,tr,en:'x',ex:'old',note:{mid:'builtin',f:[w,'','old',tr,'x','']}});
 D.words={'en:bank':mk('en','bank','kıyı / banka'),'de:joghurt':mk('de','Joghurt','yoğurt'),'de:helfen':mk('de','helfen','yardım etmek'),'de:berlin':mk('de','Berlin','Berlin'),'ru:кот':mk('ru','кот','kedi'),
  'en:banks':{w:'banks',l:'en',s:1,lv:1,of:'en:bank',tr:'bankalar',ex:'x'},
  'en:bank#1':{w:'bank',l:'en',s:1,lv:1,of:'en:bank',sn:1,tr:'kıyı',en:'shore',ex:'old kid',sc:{due:7},note:{mid:'builtin',f:['bank','','ESKİ NOT','kıyı','shore','']}},
  'en:bank#2':{w:'bank',l:'en',s:1,lv:1,of:'en:bank',sn:2,tr:'banka',en:'bank',ex:'old kid 2',sc:{due:8}}};
 const S=(tr,en,s,st,from)=>({tr,en,sentence:s,sentence_tr:st,from});
 const C={
  'en:bank':{lemma:'bank',pos:'Noun',cefr:'A2',freq:3,category:'Günlük',hint:'BANK → <b>banka</b>',senses:[S('kıyı','shore','We sat on the river <b>bank</b> 🌊 all afternoon.','Bütün öğleden sonra nehir <b>kıyısında</b> oturduk.',1),S('banka','bank','She went <b>banks</b> 🏦 shopping for a loan.','Kredi için <b>bankaları</b> dolaştı.',2)]},
  'de:joghurt':{lemma:'Joghurt',forms:'der/das Joghurt, -s',pos:'Noun',cefr:'A1',freq:2,category:'Yiyecek',hint:'JOGHURT ≈ <b>yoğurt</b>',senses:[S('yoğurt','yogurt','Zum Frühstück esse ich <b>Joghurt</b> 🥣 mit Obst.','Kahvaltıda meyveli <b>yoğurt</b> yerim.',1)]},
  'de:helfen':{lemma:'helfen',pos:'Verb (+Dat)',cefr:'A1',freq:3,category:'Eylem',hint:'HELFEN ≈ <b>help</b>',senses:[S('yardım etmek','to help','Ich <b>helfe</b> 🤝 meiner Mutter in der Küche.','Mutfakta anneme <b>yardım ediyorum</b>.',1)]},
  'de:berlin':{lemma:'Berlin',pos:'Proper noun',cefr:'A1',freq:3,category:'Coğrafya',hint:'<b>Berlin</b> = başkent',senses:[S('Berlin','Berlin','Ich wohne seit einem Jahr in <b>Berlin</b> 🏙️.','Bir yıldır <b>Berlin</b>\'de oturuyorum.',1)]},
  'ru:кот':{lemma:'кот',pos:'Noun',cefr:'A1',freq:3,category:'Hayvanlar',hint:'КОТ ≈ <b>kedi</b>',senses:[S('kedi','cat','Мой <b>кот</b> 🐈 спит на диване.','<b>Kedim</b> kanepede uyuyor.',1)]}};
 out.check={};for(const k in C){const why=lxClaudeCheck({key:k,rev:lxRevision(D.words[k]),card:C[k]});out.check[k]=why;if(!why)lxClaudeApply(k,JSON.parse(JSON.stringify(C[k])))}
 DV++;
 out.rows={};for(const l of ['en','de','ru'])out.rows[l]=lxFixRows(l).map(r=>r.key+': '+r.issues.map(x=>x[0]+'·'+x[1]).join(', '));
 out.all=lxCardIssues('en:bank',D.words['en:bank'],null).map(x=>x[0]);// resim eksikleri tam denetimde durur
 const kn=D.words['en:bank#1'].note.f;out.kid=[/ESKİ/.test(kn.join('|')),/<b>bank<\/b>/.test(kn[2]),/<b>kıyısında<\/b>/.test(kn[2]),/⭐⭐⭐ Noun · A2 · Günlük/.test(kn[5]),D.words['en:bank#1'].sc.due,!!D.words['en:bank#2'].note];
 out.head=D.words['de:joghurt'].note.f[0];
 return out});
console.log(JSON.stringify(r,null,1));
assert.deepStrictEqual(Object.values(r.check),['','','','',''],'düzeltmeler geçerli');
assert.deepStrictEqual(r.rows,{en:[],de:[],ru:[]},'düzeltilen kartlar metin listesinde yok (resimsiz olsalar da; bağlı biçim de yok)');
assert.ok(r.all.includes('Görsel'),'tam denetim resim eksiğini görmeye devam eder');
assert.deepStrictEqual(r.kid,[false,true,true,true,7,false],'kendi notu olan anlam kartı yeniden yazıldı, zamanlaması durdu; notsuz olana not eklenmedi');
assert.strictEqual(r.head,'der/das Joghurt, -s');
assert.deepStrictEqual(errs,[]);console.log('OK audit-standard');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
