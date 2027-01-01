// v307: magazine feed entries + YouTube search parsing/UI (network stubbed).
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
const yt={contents:{twoColumn:{results:[{videoRenderer:{videoId:'AAAAAAAAAAA',title:{runs:[{text:'Climate talk'}]},ownerText:{runs:[{text:'TED'}]},lengthText:{simpleText:'12:30'},publishedTimeText:{simpleText:'1 year ago'},viewCountText:{simpleText:'1M views'}}},{videoRenderer:{videoId:'BBBBBBBBBBB',title:{runs:[{text:'Live stream'}]}}},{videoRenderer:{videoId:'CCCCCCCCCCC',title:{runs:[{text:'Second'}]},ownerText:{runs:[{text:'Ch'}]},lengthText:{simpleText:'3:10'}}}]}}};
const html='<html><script>var ytInitialData = '+JSON.stringify(yt)+';</script></html>';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',colorScheme:'dark'});const p=await ctx.newPage();
await p.route('**/feeds/mags.json**',r=>r.fulfill({json:{items:[{title:'Black holes spin',desc:'Astronomers found',link:'https://www.scientificamerican.com/article/x/',date:'Sat, 12 Dec 2026 10:00:00 GMT',img:'',src:'sciam',name:'Scientific American'},{title:'Bad src',desc:'x',link:'https://e.com/a',src:'nope'}]}}));
await p.route('**youtube.com/results**',r=>r.fulfill({status:200,contentType:'text/html',headers:{'access-control-allow-origin':'*'},body:html}));
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
await p.evaluate(async()=>{D.lang='en';D.fdLev={en:'all'};/* L60: seviye süzgeci kapalı */D.courses=[];D.texts=[];save();tab='lib';libView='feed';draw();await new Promise(r=>setTimeout(r,1200));draw()});
await p.waitForTimeout(600);
const a=await p.evaluate(()=>({chips:[...document.querySelectorAll('.fdchips button')].map(b=>b.textContent.trim()),search:!!document.querySelector('.fdsearch input')}));console.log(JSON.stringify(a));
assert(a.search&&a.chips.some(c=>/Scientific American/.test(c))&&!a.chips.some(c=>/nope/.test(c)),JSON.stringify(a));
await p.fill('.fdsearch input','climate');await p.click('.fdsearch button[type=submit]');await p.waitForTimeout(800);
const r=await p.evaluate(()=>({h:document.querySelector('.fdsrh b')?.textContent,cards:[...document.querySelectorAll('.fdsrh ~ .fdc .fdb')].slice(0,3).map(x=>x.textContent.slice(0,60))}));console.log(JSON.stringify(r));
assert(/climate/.test(r.h)&&/Climate talk/.test(r.cards[0])&&/Second/.test(r.cards[1])&&!/Second|Climate/.test(r.cards[2]),JSON.stringify(r));
await p.screenshot({path:'/tmp/t/feed307.png'});
await p.click('.fdsrh button');const c=await p.evaluate(()=>!document.querySelector('.fdsrh'));assert(c);
console.log('OK');await b.close()})();
