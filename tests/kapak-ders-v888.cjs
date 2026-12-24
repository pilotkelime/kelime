// v888: DERS kapakları LingQ'daki büyük aslından gelir (kapak-ders.txt). 3 yazım biçimi; aslı açılmazsa / listede yoksa eski adres; liste geç inerse ekrandaki yenilenir; kayıt değişmez. en/de/ru/el.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
const B='https://static.lingq.com/media/resources/',Q='contents/images/2024/01/01/',svg=(w,h)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="teal"/></svg>`;
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const p=await(await b.newContext({viewport:{width:412,height:915},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>{const u=r.request().url();if(!u.startsWith(B))return r.abort();if(/d_dd-orig/.test(u))return r.fulfill({status:404});return r.fulfill({contentType:'image/svg+xml',body:/-orig|tam_/.test(u)?svg(1280,720):svg(200,200)})});
let go1;const gate=new Promise(r=>go1=r);await p.route('**/kapak-ders.txt',async r=>{await gate;return r.fulfill({contentType:'text/plain',body:'contents/images/2024/01/01:a_aa.webp,b_bb.webp>b2,c_cc.jpg>>tam_c1.jpg,d_dd.webp\ncontents/images/2024/01/02:x_1.jpg'})});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxKap);
const fs=['a_aa.webp','b_bb.webp','c_cc.jpg','d_dd.webp','e_ee.webp'];
const show=l=>p.evaluate(([l,U])=>{D.lang=l;D.words={};D.courses=[{id:'k'+l,l,n:'Kurs',src:'lingq',lqid:1}];D.texts=U.map((u,i)=>({id:l+i,l,c:'k'+l,n:'Ders '+i,t:'Hello world. Lesson.',cover:u,src:'lingq',lqid:10+i}));DV++;openC('k'+l)},[l,fs.map(f=>B+Q+f)]);
const got=async()=>{await p.waitForTimeout(700);return p.evaluate(n=>[...document.querySelectorAll('.lx-lc img[data-kap]')].filter(i=>i.naturalWidth/* ekranda olmayan tembel kopya sayılmaz */).map(i=>[i.src.slice(n),i.naturalWidth]).sort().filter((x,i,a)=>!i||a[i-1][0]!==x[0]||a[i-1][1]!==x[1]),(B+Q).length)};
const W=[['a_aa-orig.webp',1280],['b_b2-orig.webp',1280],['d_dd.webp',200],['e_ee.webp',200],['tam_c1.jpg',1280]];
await show('en');const s0=await got();assert.deepEqual(s0.map(x=>x[1]),[200,200,200,200,200],'liste inmeden küçük kopya');go1();assert.deepEqual(await got(),W,'liste inince yerinde yenilendi');
for(const l of['en','de','ru','el']){await show(l);assert.deepEqual(await got(),W,l);assert.deepEqual(await p.evaluate(()=>D.texts.map(t=>t.cover)),fs.map(f=>B+Q+f),'kayıt değişmedi')}
assert.deepEqual(er,[]);console.log('PASS kapak-ders');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
