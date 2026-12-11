// Otomatik hazırla: anlamı olan kelimeye yalnız ipucu/etiket ekler, anlamı bozmaz
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{D.lang='en';D.prepAll=undefined;
 D.words['en:knell']={w:'knell',s:1,lv:1,int:0,tr:'ölüm çanı',en:'toll',ex:'The <b>knell</b> rang.'};
 D.words['en:zzz']={w:'zzz',s:1,lv:1,int:0};
 const before=pendingWords('en').map(z=>z[0]).sort();
 aiRaw=async(pr)=>/tagsonly/.test(pr)?JSON.stringify([{word:'knell',tagsonly:true,pos:'Noun',cefr:'C1',yds:true,freq:1,category:'Edebi',hint:'<b>NEL</b> → çan sesi'}]):JSON.stringify([{word:'zzz',lemma:'zzz',pos:'Noun',freq:1,senses:[{tr:'horultu',en:'snore',sentence:'He went <b>zzz</b> 😴.',sentence_tr:'<b>Horultu</b>.'}],hint:'x'}]);
 await bridgeAuto();
 const k=D.words['en:knell'];return{before,tr:k.tr,hint:k.hint,ztr:D.words['en:zzz'].tr,left:pendingWords('en').map(z=>z[0])}});
assert(r.before.includes('en:knell'),JSON.stringify(r));assert.strictEqual(r.tr,'ölüm çanı');assert(r.hint&&/NEL/.test(r.hint),JSON.stringify(r));assert.strictEqual(r.ztr,'horultu');
console.log('OK',JSON.stringify(r),er.filter(e=>!/serviceWorker/.test(e)));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
