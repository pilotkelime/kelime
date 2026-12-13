// v350: otomatik "özel ad" tahmini: cümle/satır başı, tırnak içi ve metinde küçük harfle de geçen kelimeler özel ad sayılmaz.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(()=>{const t="Andy Burnham met Keir Starmer in Manchester.\nHousing plans arrive soon. The mayor said 'Social vandalism' is real.\nBuilding new housing and social care.\nPlans Today";
 const pp=t.split(/([\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*)/u),out={};for(let i=1;i<pp.length;i+=2)out[pp[i]]=autoIgn(pp[i],pp,i);return out});
console.log(JSON.stringify(r));
assert(r.Burnham&&r.Starmer&&r.Manchester,'özel adlar');
assert(!r.Housing&&!r.Social&&!r.Building&&!r.Plans,JSON.stringify(r));
console.log('OK');await b.close()})();
