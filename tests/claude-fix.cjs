// v550: Claude düzeltme dosyası — anlam sırası, eksik temel anlam, resim/anlam kartı taşıma, atlama kuralları, geri alma
const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
if(process.env.LEXORA_LIBS){const L=process.env.LEXORA_LIBS;await p.route('**/cdnjs.cloudflare.com/**',r=>{const u=r.request().url();const f=/sql-asm/.test(u)?L+'/sql.js/dist/sql-asm.js':/jszip/.test(u)?L+'/jszip/dist/jszip.min.js':null;return f?r.fulfill({path:f,contentType:'application/javascript'}):r.abort()})}
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{
 window.confirm=()=>true;
 const png=async c=>{const cv=new OffscreenCanvas(8,8),x=cv.getContext('2d');x.fillStyle=c;x.fillRect(0,0,8,8);return await cv.convertToBlob({type:'image/png'})};
 await putImgs([['k.png',await png('#00f')],['b.png',await png('#0f0')],['a.png',await png('#f00')],['g.png',await png('#ff0')]]);
 noteOf({w:'x'});const NUMS=a=>a.map((x,i)=>'<div style="margin:6px 0"><b style="opacity:.75">'+(i+1)+'.</b> '+x+'</div>').join('');
 D.lang='en';D.models.builtin.flds=['Kelime','Resim','Cümle','Türkçe','İngilizce','Etiketler'];
 D.words={
  'en:bank':{w:'bank',l:'en',s:1,lv:2,tr:'kıyı / banka',en:'shore / bank',ex:'We sat on the river bank.',tags:'Resim::Guncel',imgs:['k.png','b.png'],img:'k.png',sl:{0:2,1:4},gs:[0,1],
   aiSenses:[{ex:'We sat on the river bank.',tr:'Nehir kıyısında oturduk.'},{ex:'I went to the bank.',tr:'Bankaya gittim.'}],
   note:{mid:'builtin',f:['bank','<img src="k.png"><img src="b.png">',NUMS(['We sat on the river <b>bank</b>.','I went to the <b>bank</b>.']),NUMS(['kıyı','banka']),NUMS(['shore','bank']),'']}},
  'en:bank#1':{w:'bank',l:'en',s:1,lv:2,of:'en:bank',sn:1,tr:'kıyı',sc:{t:2,ivl:7,due:111},img:'k.png',imgs:['k.png']},
  'en:bank#2':{w:'bank',l:'en',s:1,lv:4,of:'en:bank',sn:2,tr:'banka',sc:{t:2,ivl:30,due:222},img:'b.png',imgs:['b.png']},
  'de:arbeiten':{w:'arbeiten',l:'de',s:1,lv:1,tr:'işe yaramak',en:'to function',ex:'Wir müssen heute lange arbeiten.',tags:'Resim::Guncel',imgs:['a.png'],img:'a.png',aiSenses:[{ex:'Wir müssen heute lange arbeiten.'}],
   note:{mid:'builtin',f:['arbeiten','<img src="a.png">','<div>Wir müssen heute lange <b>arbeiten</b>.</div>','işe yaramak','to function','']}},
  'en:old':{w:'old',l:'en',s:1,lv:1,tr:'eski / yaşlı',ex:'x'},
  'en:pic':{w:'pic',l:'en',s:1,lv:1,tr:'',imgs:['a.png'],img:'a.png'},
  'en:two':{w:'two',l:'en',s:1,lv:1,tr:'iki',ex:'two',imgs:['a.png','b.png'],img:'a.png'},
  'en:gone':{w:'gone',l:'en',s:3,tr:'gitmiş',ex:'g'}
 };
 lxSlotWatch('en');lxSlotWatch('de');
 const rev=k=>lxRevision(D.words[k]);
 const S=(tr,en,s,st,from)=>({tr,en,sentence:s,sentence_tr:st,image_prompt:'',from});
 const fix={format:'lexora-claude-fix-v1',cards:[
  {key:'en:bank',rev:rev('en:bank'),card:{lemma:'bank',pos:'Noun / Verb',cefr:'A2',freq:3,category:'Günlük',hint:'BANK = <b>BANK</b>a',senses:[
   S('banka','bank','She opened a savings account at the <b>bank</b> 🏦.','Bankada bir tasarruf hesabı açtı.',2),
   S('kıyı, nehir kenarı','shore, riverside','The children sat on the grassy river <b>bank</b> 🌊.','Çocuklar çimenli nehir kıyısına oturdu.',1),
   S('bankaya yatırmak','deposit','Every Friday he <b>banks</b> his salary at the branch 💰.','Her cuma maaşını şubeye yatırır.',0)]}},
  {key:'de:arbeiten',rev:rev('de:arbeiten'),card:{lemma:'arbeiten',forms:'arbeiten – arbeitet – arbeitete – hat gearbeitet',pos:'Verb',cefr:'A1',freq:3,category:'Günlük',hint:'ARBEIT → <b>ARBA</b>da çalışan işçi',senses:[
   S('çalışmak','to work','Mein Vater <b>arbeitet</b> jeden Tag im Büro am Computer 💼.','Babam her gün ofiste bilgisayarda çalışır.',0),
   S('işe yaramak, çalışır durumda olmak','to function','Die alte Kaffeemaschine <b>arbeitet</b> wieder ohne Probleme ☕.','Eski kahve makinesi yine sorunsuz çalışıyor.',1)]}},
  {key:'en:old',rev:'eski',card:{senses:[S('eski','old','a','b',1),S('yaşlı','old','c','d',2)]}},
  {key:'en:old',rev:rev('en:old'),card:{senses:[S('eski','old','a b c','d e f',1)]}},
  {key:'en:pic',rev:rev('en:pic'),card:{senses:[S('resim','picture','He took a nice <b>pic</b> 📷.','Güzel bir resim çekti.',0)]}},
  {key:'en:two',rev:rev('en:two'),card:{senses:[S('iki','two','I have <b>two</b> cats 🐈.','İki kedim var.',1)]}},
  {key:'en:gone',rev:rev('en:gone'),card:{senses:[S('gitmiş','gone','He is <b>gone</b> 🚶.','Gitti.',1)]}}
 ]};
 const file=new File([JSON.stringify(fix)],'fix.json');
 lxClaudeImport([file]);await new Promise(r=>setTimeout(r,800));
 const dlg=document.querySelector('dialog[open]'),summary=dlg.textContent;
 [...dlg.querySelectorAll('button')].find(b=>/Uygula/.test(b.textContent)).click();
 await new Promise(r=>setTimeout(r,1500));
 const out={summary:summary.slice(0,400),after:document.querySelector('dialog[open]')?.textContent.slice(0,300)};
 const bk=D.words['en:bank'],ar=D.words['de:arbeiten'];
 out.bank={tr:bk.tr,imgs:bk.imgs,rd:bk.rd,sl:bk.sl,gs:bk.gs,gsh:bk.gsh,resim:lxPhotoParts(bk.note.f[1]).imgs,turkce:bk.note.f[3].replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim(),kid1:[bk&&D.words['en:bank#1'].tr,D.words['en:bank#1'].sc.due,D.words['en:bank#1'].img],kid2:[D.words['en:bank#2'].tr,D.words['en:bank#2'].sc.due,D.words['en:bank#2'].img],kid3:!!D.words['en:bank#3']};
 out.ar={tr:ar.tr,imgs:ar.imgs,rd:ar.rd,lv:ar.lv,sl:ar.sl,head:ar.note.f[0].replace(/<[^>]*>/g,' ').trim(),cefr:ar.cefr,etiket:ar.note.f[5].replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').slice(0,80)};
 out.old=D.words['en:old'].tr;out.pic=[D.words['en:pic'].tr,D.words['en:pic'].imgs,D.words['en:pic'].rd];out.two=[D.words['en:two'].imgs];out.gone=D.words['en:gone'].ex;
 out.slotsDe=lxSlotList('de').list.map(([k])=>k);out.slotsEn=lxSlotList('en').list.map(([k])=>k);
 out.blank=!!(await getImg('lxslot_bos.png'));
 // Gemini, arbeiten 1. anlamının resmini getirsin
 const L=lxSlotList('de').list,ent=L.find(([k])=>k==='de:arbeiten@0')[1];
 const n=noteOf(ent),f=n.f.slice();f[n.m.flds.indexOf('Resim')]='<img src="g.png">';
 const keep=D.words;D.words={x:{...ent,deck:'G',note:{mid:n.mid,f}}};const blob=(await buildApkg('G',false,true,()=>{})).blob;D.words=keep;
 const sc=await lxSlotRead(blob,'de'),plan=lxSlotPlan(sc.notes,'de');out.plan=[plan.ok.length,plan.rv.map(x=>x.why)];out.dbg={l:sc.l,notes:sc.notes.map(n=>({key:n.key,w:n.w,imgs:n.imgs,tags:n.tags,ex:n.ex})),outside:plan.outside,noImg:plan.noImg};
 await lxSlotCommit(plan.ok,sc.read);out.arAfter={imgs:D.words['de:arbeiten'].imgs.map(x=>x.slice(0,12)),rd:D.words['de:arbeiten'].rd};
 // geri al
 await lxClaudeUndo();out.undo={bank:D.words['en:bank'].tr,kid1:D.words['en:bank#1'].tr,kid1due:D.words['en:bank#1'].sc.due,ar:D.words['de:arbeiten'].tr};
 out.row=Object.keys(lxClaudeRow('en:bank',D.words['en:bank'])).join(',');
 return out});
console.log(JSON.stringify(r,null,1));
assert.ok(/3 kart düzeltilecek/.test(r.summary)&&/4 atlanacak/.test(r.summary),'özet');
assert.ok(/fazla resim/.test(r.summary)&&/bilinen kelime değil/.test(r.summary),'yeni atlama sebepleri');
assert.deepStrictEqual(r.pic,['resim',['a.png'],[0]],'anlamsız kartın resmi korunur, yeniden çizime');
assert.deepStrictEqual(r.two,[['a.png','b.png']]);assert.strictEqual(r.gone,'g');
assert.ok(/değişmiş/.test(r.summary)&&/düşürülmüş/.test(r.summary),'atlama sebepleri');
assert.strictEqual(r.bank.tr,'banka / kıyı, nehir kenarı / bankaya yatırmak');
assert.deepStrictEqual(r.bank.imgs,['b.png','k.png'],'resimler anlamıyla taşındı');
assert.deepStrictEqual(r.bank.resim,['b.png','k.png'],'Resim alanı da');
assert.deepStrictEqual(r.bank.rd,[0,1],'cümlesi değişen iki resim de yeniden çizime');
assert.deepStrictEqual(r.bank.kid1,['banka',222,'b.png'],'anlam kartı zamanlamasıyla taşındı');
assert.deepStrictEqual(r.bank.kid2,['kıyı, nehir kenarı',111,'k.png']);
assert.deepStrictEqual(r.bank.sl,{0:4,1:2,2:1});
assert.ok(/^1\. banka 2\. kıyı/.test(r.bank.turkce),'kart alanı yeni sırada');
assert.strictEqual(r.ar.tr,'çalışmak / işe yaramak, çalışır durumda olmak');
assert.deepStrictEqual(r.ar.imgs,['lxslot_bos.png','a.png'],'yer tutucu + eski resim 2. anlamda');
assert.deepStrictEqual(r.ar.rd,[0,1]);assert.strictEqual(r.ar.cefr,'A1');
assert.strictEqual(r.old,'eski / yaşlı','atlanan kart değişmedi');
assert.ok(r.slotsDe.includes('de:arbeiten@0')&&r.slotsDe.includes('de:arbeiten@1'),'boş kutu + cümlesi değişen');
assert.ok(r.slotsEn.includes('en:bank@1')&&r.slotsEn.includes('en:bank@2'),'bank: değişen + yeni anlam');
assert.ok(r.blank);assert.deepStrictEqual(r.plan,[1,[]]);
assert.ok(r.arAfter.imgs[0].startsWith('lxpic_')&&r.arAfter.imgs[1]==='a.png'&&JSON.stringify(r.arAfter.rd)==='[1]','Gemini resmi yer tutucunun yerine');
assert.deepStrictEqual(r.undo,{bank:'kıyı / banka',kid1:'kıyı',kid1due:111,ar:'işe yaramak'},'geri alma');
assert.ok(!errs.length,errs.join('|'));
console.log('OK claude-fix');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
