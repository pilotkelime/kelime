const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(900);
const r=await p.evaluate(()=>{D.words={};D.words['en:hire']={w:'hire',l:'en',s:1,lv:1,tr:'işe almak',en:'employ',ex:'They hire people.'};D.words['en:hiring']={w:'hiring',l:'en',s:1,lv:1,tr:'işe almak',en:'recruiting',ex:'The company is hiring new pilots.',lem:'en:hire',img:'x.jpg',imgs:['x.jpg']};
 const a=pairsHtml(D.words['en:hiring'],D.words['en:hire'],D.words['en:hire'],'hiring');
 const c=pairsHtml(D.words['en:hire'],D.words['en:hire'],null,'hire');
 const d=pairsHtml({...D.words['en:hiring']},{...D.words['en:hire'],imgs:['y.jpg']},D.words['en:hire'],'hiring');
 return {own:/data-img="x.jpg"/.test(a),none:!/data-img/.test(c),base:/data-img="x.jpg"/.test(d)&&!/data-img="y.jpg"/.test(d),fb:/data-img="y.jpg"/.test(pairsHtml({...D.words['en:hiring'],img:'',imgs:[]},{...D.words['en:hire'],imgs:['y.jpg']},D.words['en:hire'],'hiring'))}});
console.log(JSON.stringify(r),errs.join('|'));const ok=r.own&&r.none&&r.base&&r.fb&&!errs.length;console.log(ok?'OK form-own-image':'FAIL');await b.close();process.exit(ok?0:1)})();
