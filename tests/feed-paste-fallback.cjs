// v348: site metni vermezse "Makaleyi aç" + "Panodan ekle" yedeği (ağ stub'lı).
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});await ctx.grantPermissions(['clipboard-read','clipboard-write']);const p=await ctx.newPage();
await p.route('**/feeds/mags.json**',r=>r.fulfill({json:{items:[{title:'Geminid meteor shower peaks',desc:'x',link:'https://www.livescience.com/space/a',date:'Sun, 13 Dec 2026 11:00:00 GMT',img:'',src:'live',name:'Live Science'}]}}));
await p.route(/livescience|allorigins|corsproxy|codetabs|jina|archive\.org/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
await p.evaluate(async()=>{D.lang='en';D.fdLev={en:'all'};/* L60: seviye süzgeci kapalı */D.courses=[];D.texts=[];save();tab='lib';libView='feed';draw();await new Promise(r=>setTimeout(r,1200));draw()});
/* sahte makalenin tarihi sabit, akış yeniden eskiye 10'ar gösterir: kaynak düğmesiyle süz, gün geçtikçe listeden düşmesin */await p.locator('.fdchips button',{hasText:'Live Science'}).click();
await p.evaluate(()=>{const c=[...document.querySelectorAll('.fdc')].find(x=>/Geminid/.test(x.textContent));c.querySelector('.fdb,.fdt,h3,b')?.click()});
await p.waitForSelector('#fdpv-b a.fdpv-add',{timeout:40000});
const ui=await p.evaluate(()=>({open:!!document.querySelector('#fdpv-b a[href*="livescience"]'),paste:/Panodan ekle/.test(document.getElementById('fdpv-b').textContent)}));console.log(JSON.stringify(ui));assert(ui.open&&ui.paste);
const txt='Geminid meteor shower peaks under moonless skies. '+Array(40).fill('The meteors streak across the sky at night.').join(' ');
await p.evaluate(t=>navigator.clipboard.writeText(t),txt);
await p.click('#fdpv-b button:has-text("Panodan ekle")');await p.waitForTimeout(800);
const r=await p.evaluate(()=>({n:D.texts.length,t:D.texts[0]&&D.texts[0].n,len:D.texts[0]&&D.texts[0].t.length}));console.log(JSON.stringify(r));assert(r.n===1&&/Geminid/.test(r.t)&&r.len>300,JSON.stringify(r));
console.log('OK');await b.close()})();
