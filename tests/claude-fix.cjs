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
  'en:old2':{w:'old2',l:'en',s:1,lv:1,tr:'eski / yaşlı',ex:'x'},
  'en:pic':{w:'pic',l:'en',s:1,lv:1,tr:'',imgs:['a.png'],img:'a.png'},
  'en:two':{w:'two',l:'en',s:1,lv:1,tr:'iki',ex:'two',imgs:['a.png','b.png'],img:'a.png'},
  'en:two2':{w:'two2',l:'en',s:1,lv:1,tr:'iki',ex:'I have two2 cats.',imgs:['a.png','b.png'],img:'a.png',note:{mid:'builtin',f:['two2','<img src="a.png"><img src="b.png">','<div>I have <b>two2</b> cats.</div>','iki','two','']}},
  'en:gone':{w:'gone',l:'en',s:3,tr:'gitmiş',ex:'g'},
  'de:war':{w:'war',l:'de',s:1,lv:1,tr:'idi / savaş',ex:'Das Essen war lecker.',aiSenses:[{ex:'Das Essen war lecker.'},{ex:'Der Krieg dauerte viele Jahre.'}]},
  'de:war#1':{w:'war',l:'de',s:1,of:'de:war',sn:1,tr:'idi',sc:{due:5}},'de:war#2':{w:'war',l:'de',s:1,of:'de:war',sn:2,tr:'savaş',sc:{due:6}}
 };
 lxSlotWatch('en');lxSlotWatch('de');
 const rev=k=>lxRevision(D.words[k]);
 const S=(tr,en,s,st,from)=>({tr,en,sentence:s,sentence_tr:st,image_prompt:'A clear scene of the sentence.'/* boş görsel komutu artık reddedilir (lxClaudeCheck) */,from});
 const fix={format:'lexora-claude-fix-v1',cards:[
  {key:'en:bank',rev:rev('en:bank'),card:{lemma:'bank',pos:'Noun / Verb',cefr:'A2',freq:3,category:'Günlük',hint:'BANK = <b>BANK</b>a',senses:[
   S('banka','bank','She opened a savings account at the <b>bank</b> 🏦.','Bankada bir tasarruf hesabı açtı.',2),
   S('kıyı, nehir kenarı','shore, riverside','The children sat on the grassy river <b>bank</b> 🌊.','Çocuklar çimenli nehir kıyısına oturdu.',1),
   S('bankaya yatırmak','deposit','Every Friday he <b>banks</b> his salary at the branch 💰.','Her cuma maaşını şubeye yatırır.',0)]}},
  {key:'de:arbeiten',rev:rev('de:arbeiten'),card:{lemma:'arbeiten',forms:'arbeiten – arbeitet – arbeitete – hat gearbeitet',pos:'Verb',cefr:'A1',freq:3,category:'Günlük',hint:'ARBEIT → <b>ARBA</b>da çalışan işçi',senses:[
   S('çalışmak','to work','Mein Vater <b>arbeitet</b> jeden Tag im Büro am Computer 💼.','Babam her gün ofiste bilgisayarda çalışır.',0),
   S('işe yaramak, çalışır durumda olmak','to function','Die alte Kaffeemaschine <b>arbeitet</b> wieder ohne Probleme ☕.','Eski kahve makinesi yine sorunsuz çalışıyor.',1)]}},
  {key:'en:old2',rev:'eski'/* aynı anahtar iki kez gelirse ikisi de 'Tekrarlı anahtar' sayılır, bu yüzden ayrı kelime */,card:{senses:[S('eski','old','a','b',1),S('yaşlı','old','c','d',2)]}},
  {key:'en:old',rev:rev('en:old'),card:{senses:[S('eski','old','a b c','d e f',1)]}},
  {key:'en:pic',rev:rev('en:pic'),card:{senses:[S('resim','picture','He took a nice <b>pic</b> 📷.','Güzel bir resim çekti.',0)]}},
  {key:'en:two',rev:rev('en:two'),card:{senses:[S('iki','two','I have <b>two</b> cats 🐈.','İki kedim var.',1)]}},
  {key:'en:two2',rev:rev('en:two2'),card:{extraImgs:true,senses:[S('ikiz','twin','Two <b>two2</b> cats 🐈.','İki.',0),S('iki','two','I have <b>two2</b> cats 🐈.','İki kedim var.',1)]}},
  {key:'en:gone',rev:rev('en:gone'),card:{senses:[S('gitmiş','gone','He is <b>gone</b> 🚶.','Gitti.',1)]}},
  {key:'de:war',rev:rev('de:war'),card:{cefr:'A1',hint:'WAR → VARdı',senses:[S('idi, -dı','was','Das Essen gestern Abend <b>war</b> 🍝 wirklich sehr lecker.','Dün akşamki yemek gerçekten çok lezzetliydi.',1)],drop:[2]}}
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
 out.old=[D.words['en:old'].tr,D.words['en:old2'].tr];out.two2=[D.words['en:two2'].imgs,D.words['en:two2'].rd,lxPhotoParts(D.words['en:two2'].note.f[1]).imgs];out.pic=[D.words['en:pic'].tr,D.words['en:pic'].imgs,D.words['en:pic'].rd];out.two=[D.words['en:two'].imgs];out.gone=D.words['en:gone'].ex;
 out.slotsDe=lxSlotList('de').list.map(([k])=>k);out.slotsEn=lxSlotList('en').list.map(([k])=>k);
 out.blank=!!(await getImg('lxslot_bos.png'));
 // Gemini, arbeiten 1. anlamının resmini getirsin
 const L=lxSlotList('de').list,ent=lxSlotBuild('de',L.find(([k])=>k==='de:arbeiten@0'))[1];/* liste artık hafif; kutunun tek cümleli notu dışa aktarırken kurulur */
 const n=noteOf(ent),f=n.f.slice();f[n.m.flds.indexOf('Resim')]='<img src="g.png">';
 const keep=D.words;D.words={x:{...ent,deck:'G',note:{mid:n.mid,f}}};const blob=(await buildApkg('G',false,true,()=>{})).blob;D.words=keep;
 const sc=await lxSlotRead(blob,'de'),plan=lxSlotPlan(sc.notes,'de');out.plan=[plan.ok.length,plan.rv.map(x=>x.why)];out.dbg={l:sc.l,notes:sc.notes.map(n=>({key:n.key,w:n.w,imgs:n.imgs,tags:n.tags,ex:n.ex})),outside:plan.outside,noImg:plan.noImg};
 await lxSlotCommit(plan.ok,sc.read);out.arAfter={imgs:D.words['de:arbeiten'].imgs.map(x=>x.slice(0,12)),rd:D.words['de:arbeiten'].rd};
 out.war=[D.words['de:war'].tr,!!D.words['de:war#1'],!!D.words['de:war#2'],D.words['de:war#1']&&D.words['de:war#1'].sc.due,!!D.words['de:war'].cfx];
 // tam deste aktarımı düzeltilmiş kartı bozamaz
 if(!document.getElementById('l')){const sel=document.createElement('select');sel.id='l';sel.innerHTML='<option value="en">en</option><option value="de">de</option>';document.body.append(sel)}
 document.getElementById('l').value='en';
 const mk2=async(entries)=>{const keep=D.words;D.words=Object.fromEntries(entries);try{return (await buildApkg('Z',false,true,()=>{})).blob}finally{D.words=keep}};
 const bank=D.words['en:bank'];const hostile={...bank,deck:'Z',tr:'BOZUK',imgs:['g.png'],img:'g.png',note:{...bank.note,f:bank.note.f.map((x,i)=>i===3?'BOZUK':i===1?'<img src="g.png">':x)},tags:'eski'};const imgsBefore=JSON.stringify(D.words['en:bank'].imgs);
 delete hostile.cfx;
 const T=[];const ot=window.toast;window.toast=m=>{T.push(String(m));ot&&ot(m)};
 window.__busy='';const _bb=window.busyBox;window.busyBox=(a,b)=>{const m=_bb(a,b);const o=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(m),'textContent');return new Proxy(m,{set(t,k,v){if(k==='textContent')window.__busy+=' | '+v;t[k]=v;return true},get(t,k){const v=t[k];return typeof v==='function'?v.bind(t):v}})};
 D.words['en:bank'].amod=1;// deste kartı yerelden daha yeni görünsün: aktarım ezmeye çalışacak
 out.imp=await apkg1(new File([await mk2([['en:bank',hostile]])],'normal.apkg'));out.toasts=T.slice();out.busy=window.__busy.slice(-400);out.imgsKept=JSON.stringify(D.words['en:bank'].imgs)===imgsBefore;await new Promise(r=>setTimeout(r,300));
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());
 out.protect=[D.words['en:bank'].tr,D.words['en:bank'].note.f[3].replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()];
 // Gemini paketi tam aktarıma verilirse yalnız resim yoluna gider
 const gem={...hostile,tags:'Resim::Guncel lxslot_1_abcdef'};
 const gf=new File([await mk2([['en:bank',gem]])],'gemini.apkg');out.det=await lxIsImagePack(gf);out.wrapped=!!window.apkg1._lx;
 await apkg1(gf);await new Promise(r=>setTimeout(r,1500));out.dlgs=document.querySelectorAll('dialog').length;
 out.gemDialog=(document.querySelector('dialog[open]')||{}).textContent?.slice(0,60)||'';document.querySelectorAll('dialog[open]').forEach(d=>d.close());
 out.gemSafe=D.words['en:bank'].tr;
 // geri al
 await lxClaudeUndo();out.undo={bank:D.words['en:bank'].tr,kid1:D.words['en:bank#1'].tr,kid1due:D.words['en:bank#1'].sc.due,ar:D.words['de:arbeiten'].tr};
 out.row=Object.keys(lxClaudeRow('en:bank',D.words['en:bank'])).join(',');
 return out});
console.log(JSON.stringify(r,null,1));
assert.deepStrictEqual(r.two2,[['lxslot_bos.png','a.png'],[0,1],['lxslot_bos.png','a.png']],'fazla resim: anlam sayısı kadar, hepsi yeniden çizim');
assert.ok(/5 kart düzeltilecek/.test(r.summary)&&/4 atlanacak/.test(r.summary),'özet');
assert.deepStrictEqual(r.war,['idi, -dı',true,false,5,true],'yanlış anlam kaldırıldı, doğru anlamın kartı kaldı');
assert.strictEqual(r.protect[0],'banka / kıyı, nehir kenarı / bankaya yatırmak','tam aktarım düzeltilmiş kartı bozamadı');assert.ok(!/BOZUK/.test(r.protect[1]));assert.ok(r.toasts.some(t=>/korundu/.test(t)),'koruma gerçekten devreye girdi');assert.ok(r.imgsKept,'resimler korundu');
assert.ok(/Gemini resimleri/.test(r.gemDialog),'Gemini paketi resim yoluna gitti');assert.ok(!/BOZUK/.test(r.gemSafe));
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
assert.deepStrictEqual(r.old,['eski / yaşlı','eski / yaşlı'],'atlanan kartlar değişmedi');
assert.ok(r.slotsDe.includes('de:arbeiten@0')&&r.slotsDe.includes('de:arbeiten@1'),'boş kutu + cümlesi değişen');
assert.ok(r.slotsEn.includes('en:bank@1')&&r.slotsEn.includes('en:bank@2'),'bank: değişen + yeni anlam');
assert.ok(r.blank);assert.deepStrictEqual(r.plan,[1,[]]);
assert.ok(r.arAfter.imgs[0].startsWith('lxpic_')&&r.arAfter.imgs[1]==='a.png'&&JSON.stringify(r.arAfter.rd)==='[1]','Gemini resmi yer tutucunun yerine');
assert.deepStrictEqual(r.undo,{bank:'kıyı / banka',kid1:'kıyı',kid1due:111,ar:'işe yaramak'},'geri alma');
assert.ok(!errs.length,errs.join('|'));
console.log('OK claude-fix');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
