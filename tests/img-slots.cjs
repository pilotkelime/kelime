// v541: Resim kutuları — Gemini .apkg resimleri kendi anlamına yerleşir
const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
// cdnjs kapalı ortamlarda yerel kopya (LEXORA_LIBS=/yol/node_modules)
if(process.env.LEXORA_LIBS){const L=process.env.LEXORA_LIBS;await p.route('**/cdnjs.cloudflare.com/**',r=>{const u=r.request().url();const f=/sql-asm/.test(u)?L+'/sql.js/dist/sql-asm.js':/jszip/.test(u)?L+'/jszip/dist/jszip.min.js':null;return f?r.fulfill({path:f,contentType:'application/javascript'}):r.abort()})}
p.on('pageerror',e=>console.log('PAGEERR',e.message));
const fs0=require('fs'),SQL0='/tmp/sqljs/node_modules/sql.js/dist/sql-asm.js';if(fs0.existsSync(SQL0))await p.route('**/sql.js/**/sql-asm.js',r=>r.fulfill({body:fs0.readFileSync(SQL0),contentType:'application/javascript'}));await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{
 const png=async c=>{const cv=new OffscreenCanvas(8,8),x=cv.getContext('2d');x.fillStyle=c;x.fillRect(0,0,8,8);return await cv.convertToBlob({type:'image/png'})};
 await putImgs([['a.png',await png('#f00')],['b.png',await png('#0f0')],['old1.png',await png('#888')],['g1.png',await png('#00f')],['g2.png',await png('#ff0')],['g3.png',await png('#0ff')],['g4.png',await png('#f0f')]]);
 const now=Date.now();
 const base={l:'en',s:1,lv:2,deck:'D',addAt:now};
 D.words={
  'en:bank':{...base,w:'bank',tr:'banka / kıyı / para yatırmak',ex:'I go to the bank.',tags:'kaynak::gemini',imgs:['a.png','b.png'],img:'a.png',
   aiSenses:[{ex:'I go to the bank.'},{ex:'We sat on the river bank.'},{ex:'I bank my salary every month.'}]},
  'en:light':{...base,w:'light',tr:'ışık / hafif',ex:'Turn on the light.',tags:'',imgs:['old1.png'],img:'old1.png',
   aiSenses:[{ex:'Turn on the light.'},{ex:'This bag is very light.'}]},
  'en:run':{...base,w:'run',tr:'koşmak / işletmek / akmak',ex:'I run every day.',tags:'kaynak::gemini',imgs:['a.png'],img:'a.png',
   aiSenses:[{ex:'I run every day.'},{ex:'She runs a small shop.'},{ex:'The river runs fast.'}]}
 };
 // bank gerçek bir Anki notu taşısın (Resim alanında 2 resim, Cümle alanında 3 numaralı cümle)
 {noteOf(D.words['en:bank']);D.words['en:bank'].note={mid:'builtin',f:['bank','<div><img src="a.png"><img src="b.png"></div>','<b>1.</b> I go to the <b>bank</b>.<br><b>2.</b> We sat on the river <b>bank</b>.<br><b>3.</b> I <b>bank</b> my salary every month.','<b>1.</b> banka<br><b>2.</b> kıyı<br><b>3.</b> para yatırmak','','']}}
 const out={};
 // 1) Dışa aktarım yalnız boş kutular
 const L=lxSlotList('en').list.map(x=>lxSlotBuild('en',x));out.exported=L.map(([k,w])=>k+' '+w.tags.split(' ').pop());
 // Gemini'yi taklit et: dışa aktarılan notlara resim koy, ayrıca eski tip bütün not
 const mk=async(entries)=>{const keep=D.words;D.words=Object.fromEntries(entries);try{return (await buildApkg('G',false,true,()=>{})).blob}finally{D.words=keep}};
 const withImg=(w,names)=>{const n=noteOf(w),f=n.f.slice(),i=n.m.flds.indexOf('Resim');f[i]=names.map(x=>'<img src="'+x+'">').join('');return{...w,deck:'G',note:{mid:n.mid,f}}};
 const bankSlot=L.find(([k])=>k==='en:bank@2')[1];
 // eski tip: light için bütün not, cümleler TERS sırada
 const lw=D.words['en:light'],ln=noteOf(lw),lf=ln.f.slice(),F=ln.m.flds;
 lf[F.indexOf('Türkçe')]='<b>1.</b> hafif<br><b>2.</b> ışık';lf[F.indexOf('Cümle')]='<b>1.</b> This bag is very <b>light</b>.<br><b>2.</b> Turn on the <b>light</b>.';lf[F.indexOf('Resim')]='<img src="g2.png"><img src="g3.png">';
 // run: 3. anlam kutusu geldi ama 2. anlam boş -> inceleme; ayrıca cümlesi değişmiş etiketli not
 const runSlots=L.filter(([k])=>k.startsWith('en:run@'));
 const run3=runSlots.find(([k])=>k==='en:run@2')[1];
 const blob=await mk([['x1',withImg(bankSlot,['g1.png'])],['x2',{...lw,deck:'G',note:{mid:ln.mid,f:lf}}],['x3',withImg(run3,['g4.png'])]]);
 const {notes,read}=await lxSlotRead(blob,'en');
 const plan=lxSlotPlan(notes,'en');
 out.ok=plan.ok.map(i=>i.k+'#'+i.j+' '+i.img);out.rv=plan.rv.map(i=>i.k+'#'+i.j+' '+i.why);
 const res=await lxSlotCommit(plan.ok,read);out.res=res;
 const h=async n=>n?await lxPhotoHash(await getImg(n)):'';
 const hb=async n=>lxPhotoHash(await getImg(n));
 out.bank=D.words['en:bank'].imgs;out.bankKeep=out.bank[0]==='a.png'&&out.bank[1]==='b.png'&&(await h(out.bank[2]))===(await hb('g1.png'));
 const li=D.words['en:light'].imgs;out.light=li;
 out.lightOk=(await h(li[0]))===(await hb('g3.png'))&&(await h(li[1]))===(await hb('g2.png'));
 out.lightTag=D.words['en:light'].tags;out.lightGaps=imgGaps(D.words['en:light']);
 out.bankGaps=imgGaps(D.words['en:bank']);out.bankNote=lxPhotoParts(D.words['en:bank'].note.f[1]).imgs;out.run=D.words['en:run'].imgs;
 // 3) doğum belgesi: yerleşen resim cümlesini hatırlar; cümle değişince yeniden çizime girer
 out.gshBank=JSON.stringify(D.words['en:bank'].gsh||{});
 lxSlotWatch('en');out.gshRun=JSON.stringify(D.words['en:run'].gsh||{});
 out.watch0=lxSlotWatch('en');
 D.words['en:bank'].aiSenses[2].ex='I bank all my savings at the local branch.';
 out.watch1=lxSlotWatch('en');out.bankRd=D.words['en:bank'].rd;out.bankGaps2=imgGaps(D.words['en:bank']);
 out.bankExport=lxSlotList('en').list.some(([k])=>k==='en:bank@2');
 // 4) iki dosya birlikte
 const two=await mk([['m1',withImg(bankSlot,['g1.png'])]]),three=await mk([['m2',withImg(run3,['g4.png'])]]);
 lxSlotImport([two,three],'en');await new Promise(r=>setTimeout(r,2500));
 out.multi=(document.querySelector('dialog[open]')||{}).textContent||'';document.querySelector('dialog[open]')?.close();
 // 2) etiketli not, cümle değişmiş
 const bank2=lxSlotList('en').list;out.after=bank2.map(([k])=>k);
 D.words['en:run'].aiSenses[1].ex='She manages a small shop.';
 const run2=lxSlotBuild('en',lxSlotList('en').list.find(([k])=>k==='en:run@1'))[1];
 D.words['en:run'].aiSenses[1].ex='She runs a small company.';
 const blob2=await mk([['y',withImg(run2,['g1.png'])]]);const s2=await lxSlotRead(blob2,'en');const p2=lxSlotPlan(s2.notes,'en');
 out.changed=p2.rv.map(i=>i.why);out.changedOk=p2.ok.length;
 lxSlotImport(blob2,'en');await new Promise(r=>setTimeout(r,1500));out.dlg=(document.querySelector('dialog[open]')||{}).textContent||'';
document.querySelector('dialog[open]')?.close();
 // 5) v650 kırmızı bayrak: resmi olan anlama bayrak → yeni Gemini resmi doğrudan eskisinin yerine geçer, bayrak kalkar
 D.words['en:light#2']={w:'light',l:'en',of:'en:light',sn:2,s:1,lv:2,tr:'hafif',flag:1};
 const lightBefore=lxSlotInfo(D.words['en:light']).map(s=>s.img);
 const redList=lxSlotList('en',0,'red').list;out.redExport=redList.map(([k])=>k);
 const lr=redList.find(([k])=>k==='en:light@1')||lxSlotList('en').list.find(([k])=>k==='en:light@1');
 if(lr){const rb=await mk([['r1',withImg(lxSlotBuild('en',lr)[1],['old1.png'])]]);const rs=await lxSlotRead(rb,'en');const rp=lxSlotPlan(rs.notes,'en');out.redOk=rp.ok.map(i=>i.k+'#'+(i.j+1));out.redRv=rp.rv.map(i=>i.why);
  await lxSlotCommit(rp.ok,rs.read,{textContent:''});out.lightAfter=lxSlotInfo(D.words['en:light']).map(s=>s.img);out.redFlagAfter=D.words['en:light#2'].flag}
 // 6) ikinci tur: yine hatalı → bayrak lxFlagSet ile tekrar konur, yeniden dışa aktar, yeni resim yine yerleşir
 {const r1=lxSlotInfo(D.words['en:light']).map(s=>s.img);lxSlotList('en',0,'red');lxFlagSet('en:light#2',1);
  const l2=lxSlotList('en',0,'red').list;out.r2Export=l2.map(([k])=>k);const lr2=l2.find(([k])=>k==='en:light@1');
  if(lr2){const b2=await mk([['r2',withImg(lxSlotBuild('en',lr2)[1],['g4.png'])]]);const s2=await lxSlotRead(b2,'en');const p2=lxSlotPlan(s2.notes,'en');out.r2Ok=p2.ok.map(i=>i.k+'#'+(i.j+1));out.r2Rv=p2.rv.map(i=>i.why);
   await lxSlotCommit(p2.ok,s2.read,{textContent:''});const r2=lxSlotInfo(D.words['en:light']).map(s=>s.img);out.r2Changed=r2[1]!==r1[1];out.r2Flag=D.words['en:light#2'].flag}}
 out.lightBefore=lightBefore;
 return out});
console.log(JSON.stringify(r,null,1));
assert.ok(r.redOk&&r.redOk.includes('en:light#2')&&!r.redRv.length,'kırmızı bayraklı anlam: yeni resim incelemesiz yerleşir');
assert.ok(r.lightAfter[1]!==r.lightBefore[1]&&r.redFlagAfter===0,'kırmızı bayraklı anlamın resmi değişti, bayrak kalktı');
assert.deepStrictEqual(r.exported.sort(),['en:bank@2 lxslot_3_'+r.exported.find(x=>x.startsWith('en:bank')).split('lxslot_3_')[1],'en:light@0 '+r.exported.find(x=>x.startsWith('en:light@0')).split(' ')[1],'en:light@1 '+r.exported.find(x=>x.startsWith('en:light@1')).split(' ')[1],'en:run@1 '+r.exported.find(x=>x.startsWith('en:run@1')).split(' ')[1],'en:run@2 '+r.exported.find(x=>x.startsWith('en:run@2')).split(' ')[1]].sort());
assert.ok(r.r2Export.includes('en:light@1')&&r.r2Ok&&r.r2Ok.includes('en:light#2')&&!r.r2Rv.length&&r.r2Changed&&r.r2Flag===0,'ikinci tur kırmızı bayrak da yerleşir');
assert.ok(r.bankKeep,'bank: yalnız 3. kutu dolmalı, eski resimler aynı kalmalı');
assert.deepStrictEqual(r.bankNote,r.bank,'Anki notunun Resim alanı da güncellenmeli');
assert.ok(/"2":/.test(r.gshBank),'yerleşen resmin cümle kaydı');assert.ok(/"0":/.test(r.gshRun),'eski Gemini resmi başlatıldı');assert.strictEqual(r.watch0,0);assert.strictEqual(r.watch1,1);assert.deepStrictEqual(r.bankRd,[2]);assert.ok(r.bankGaps2.includes(2)&&r.bankExport,'cümle değişince yeniden çizime');assert.ok(/2 dosya/.test(r.multi),'çoklu dosya');
assert.ok(r.lightOk,'light: ters sıralı resimler cümleye göre doğru anlama girmeli');
assert.ok(/kaynak::gemini/.test(r.lightTag),'light: tüm kutular Gemini ile dolunca etiket');
assert.deepStrictEqual(r.lightGaps,[]);assert.deepStrictEqual(r.bankGaps,[]);
// v765: 2. anlamın resmi gelmeden 3. anlam yerleşir; aradaki kutu yer tutucu olur (eskiden incelemeye düşerdi)
assert.ok(!r.rv.some(x=>/anlamın resmi eksik/.test(x)),'run: önceki anlam eksik diye incelemeye düşmez');
assert.ok(r.run.length===3&&r.run[0]==='a.png'&&r.run[1]==='lxslot_bos.png'&&/^lxpic_/.test(r.run[2]),'run: 1. resim durur, 2. yer tutucu, 3. yerleşir '+r.run);
assert.ok(r.changed.length===1&&/Cümle/.test(r.changed[0])&&r.changedOk===0,'değişen cümle incelemeye');
assert.ok(/1 inceleme/.test(r.dlg)&&!/Bu anlama koy/.test(r.dlg)&&/yerleştirilmeyecek/.test(r.dlg),'içe aktarma penceresi');console.log('OK img-slots');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
