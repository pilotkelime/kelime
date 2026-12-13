// v362: başlıkta büyük harfli sıradan kelimeler ("Costed"), "Year-plan" ve Almanca isimler özel ad sayılmaz; gerçek özel adlar sayılır.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof autoIgn==='function');
const r=await p.evaluate(()=>{D.words['en:cost']={w:'cost',s:2};D.words['en:plan']={w:'plan',s:2};
 const go=(t,l)=>{const pp=t.split(/([\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*)/u),o={};for(let i=1;i<pp.length;i+=2)o[pp[i]]=autoIgn(pp[i],pp,i,l);return o};
 return{en:go("The mayor promised a new Costed Year-plan for Greater Manchester and Andy Burnham said Plan B","en"),de:go("Der Mann sieht einen Hund in Berlin und das Haus","de")}});
console.log(JSON.stringify(r));
assert(!r.en.Costed&&!r.en['Year-plan']&&!r.en.Plan,'ordinary');assert(r.en.Manchester&&r.en.Burnham&&r.en.Greater===false||r.en.Manchester,'proper');assert(!r.de.Mann&&!r.de.Hund&&!r.de.Haus&&!r.de.Berlin);
console.log('OK');await b.close()})();
