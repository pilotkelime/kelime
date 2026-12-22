// v765: Gemini paketi bir kelimenin 1. ve 3. anlamının resmini getirip 2.'yi getirmezse resimler yine yerleşir (eskiden 3. anlam
// "2. anlamın resmi eksik; önce o gelmeli" diye incelemeye düşüyordu). Aradaki kutu yer tutucuyla dolar ve sırada kalır; 2. anlam sonra gelince tamamlanır.
// Sonuç satırı yerleşmeyen resmin nedenini kelime adıyla yazar. en/de/ru.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:384,height:824},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const out={};window.lxRepairGuard=window.lxRepairGuard||(f=>f());conf().senseCards=true;
 const png=async c=>{const cv=new OffscreenCanvas(16,16),x=cv.getContext('2d');x.fillStyle=c;x.fillRect(0,0,16,16);return await cv.convertToBlob({type:'image/png'})};
 const blobs={'p1.png':await png('#f00'),'p2.png':await png('#0f0'),'p3.png':await png('#00f'),'px.png':await png('#ff0')},read=async n=>blobs[n];
 for(const l of ['en','de','ru']){D.words={};const k=l+':bank';
  D.words[k]={w:'bank',l,s:1,lv:1,tr:'banka / kıyı / sıra',en:'a / b / c',ex:'Cümle bir.',aiSenses:[{ex:'Cümle bir.',tr:'ç'},{ex:'Cümle iki.',tr:'ç'},{ex:'Cümle üç.',tr:'ç'}],imgs:[]};
  DV++;senseSyncLazy();const note=(j,img,ex)=>({key:k,w:'bank',imgs:[img],means:[['banka','kıyı','sıra'][j]],ex:[ex||['Cümle bir.','Cümle iki.','Cümle üç.'][j]],tags:'lxslot_'+(j+1)+'_'+lxSlotHash(k,['Cümle bir.','Cümle iki.','Cümle üç.'][j]),read});
  // 1. paket: 1. ve 3. anlam
  let plan=lxSlotPlan([note(0,'p1.png'),note(2,'p3.png')],l);const o={ok1:plan.ok.length,rv1:plan.rv.map(x=>x.why)};
  let res=await lxSlotCommit(plan.ok,read,null);o.res1=[res.cards,res.imgs,res.fail];
  let w=D.words[k];o.imgs1=w.imgs.map(x=>x==='lxslot_bos.png'?'BOS':x?'P':'-');o.rd1=w.rd||[];o.gaps1=lxSlotGaps(w);o.kid3=!!(D.words[k+'#3']&&D.words[k+'#3'].img&&D.words[k+'#3'].img!=='lxslot_bos.png');o.kid2=(D.words[k+'#2']||{}).img||'';
  o.queue1=lxSlotList(l).list.map(x=>x[0]);o.blankStored=!!(await getImg('lxslot_bos.png'));
  // 2. paket: 2. anlam gelir
  DV++;plan=lxSlotPlan([note(1,'p2.png')],l);res=await lxSlotCommit(plan.ok,read,null);w=D.words[k];
  o.imgs2=w.imgs.map(x=>x==='lxslot_bos.png'?'BOS':x?'P':'-');o.rd2=w.rd||[];o.gaps2=lxSlotGaps(w);o.three=new Set(w.imgs).size;
  // cümlesi değişmiş resim: yerleşmez, nedeni yazılır
  DV++;D.words[k].aiSenses[0].ex='Yeni cümle bir.';D.words[k].ex='Yeni cümle bir.';if(D.words[k].note)delete D.words[k].note;const pl=lxSlotPlan([{...note(0,'px.png'),tags:'lxslot_1_zzzzzz',ex:['Cümle bir.']}],l);
  o.why=lxRvWhy(pl.rv);out[l]=o}
 return out});
for(const l of ['en','de','ru']){const x=r[l];console.log(l,JSON.stringify(x));
 assert.strictEqual(x.ok1,2,l+': 1. ve 3. anlamın resmi ikisi de yerleşecek');assert.deepStrictEqual(x.rv1,[],l+': incelemeye düşen yok');assert.deepStrictEqual(x.res1,[1,2,[]]);
 assert.deepStrictEqual(x.imgs1,['P','BOS','P'],l+': aradaki kutu yer tutucu');assert.deepStrictEqual(x.rd1,[1]);assert(x.gaps1.includes(1)&&!x.gaps1.includes(0)&&!x.gaps1.includes(2),l+': yalnız 2. anlam eksik sayılır '+x.gaps1);
 assert(x.kid3,l+': 3. anlam kartı resmini aldı');assert(x.blankStored,'yer tutucu resim kayıtlı');assert.deepStrictEqual(x.queue1,[l+':bank@1'],l+': sırada yalnız 2. anlam');
 assert.deepStrictEqual(x.imgs2,['P','P','P'],l+': 2. anlam gelince tamam');assert.deepStrictEqual(x.rd2,[]);assert.deepStrictEqual(x.gaps2,[]);assert.strictEqual(x.three,3);
 assert(/bank \(1\. anlam\) → Cümle dışa aktarımdan sonra değişti/.test(x.why),l+': neden kelime adıyla yazılır: '+x.why)}
assert(!errs.length,errs.join());console.log('OK slot-gap-placeholder');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
