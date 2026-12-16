const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const now=Date.now(),o={};D.lang='en';D.models={'7':{flds:['Kelime','Resim','Cümle','Türkçe','İngilizce'],qfmt:'{{Resim}}{{Cümle}}{{Kelime}}',afmt:'{{FrontSide}}<hr id=answer>{{Türkçe}}',css:''}};
 const mk=(w,tr)=>({w,l:'en',s:1,lv:1,tr,en:tr,deck:'D',addAt:now,ex:'A '+w+'.',sc:{t:0},note:{mid:7,cid:1,f:[w,'','1. A '+w+'.',tr,tr]}});
 D.words={'en:author':mk('author','yazar'),'en:piece':mk('piece','parça'),'en:tense':mk('tense','gergin'),'en:blank':{w:'blank',l:'en',s:1,tr:'',en:''},'en:ok':mk('ok','tamam')};DV++;
 const S=(tr)=>({tr,en:'x',sentence:'A <b>w</b> 🙂.',sentence_tr:'<b>w</b>',image_prompt:'p'});
 const arr=[{word:'author',add:true,senses:[S('yazar')]},{word:'piece',add:true,senses:[S('parça, dilim, adet')]},{word:'tense',add:true,senses:[S('zaman (dilbilgisi)')]}];
 const res=bridgeCore(arr,'en');o.AP=JSON.parse(JSON.stringify(AP));o.author=D.words['en:author'].tr;o.piece=D.words['en:piece'].tr;o.tense=D.words['en:tense'].tr;
 o.cnt=Object.entries(D.words).filter(([k,w])=>dictMatch(w,{lv:'all',img:'all',src:'all',chk:'notr'})).map(x=>x[0]);
 const f=dfo();Object.assign(f,{chk:'notr'});try{misQueue()}catch(e){o.err=String(e)}
 o.q=D.words['en:blank'].misq;o.q2=D.words['en:ok'].misq;o.pend=pendingWords('en').map(x=>x[0]||x);return o});
console.log(JSON.stringify(r));
assert.equal(r.author,'yazar','tekrar anlam eklenmemeli');assert.equal(r.piece,'parça','tekrar anlam eklenmemeli');assert.equal(r.tense,'gergin / zaman (dilbilgisi)');
assert.deepEqual(r.AP.dup.sort(),['author','piece']);assert.deepEqual(r.cnt,['en:blank'],'Türkçe anlamı eksik filtresi');
assert.ok(r.q,'misq: '+JSON.stringify(r));assert.ok(!r.q2,'anlamı olan kelime kuyruğa girmemeli');assert.ok(JSON.stringify(r.pend).includes('blank'));assert.deepEqual(errs,[]);console.log('OK sense-dup-notr');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
