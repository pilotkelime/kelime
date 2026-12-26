// M14: koyu temalarda (koyu, gece, orman, okyanus) seviye renkleri belirgindir: 1 > 2 > 3 ve en soluk basamak en az .22; açık temada renkler değişmedi.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:412,height:700},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
for(const th of['dark','oled','forest','ocean','light','paper']){const r=await p.evaluate(async th=>{const w=ms=>new Promise(r=>setTimeout(r,ms));localStorage.setItem('lexora-theme',th);applyTheme();setAppLang('en');D.trFixV=2;D.readerPrefs={};applyReaderPrefs();D.courses=[{id:'c',l:'en',n:'K'}];const W={};[['one',1],['two',2],['three',3]].forEach(([x,lv])=>{W['en:'+x]={w:x,l:'en',s:1,lv,tr:'anlam',addAt:1}});D.words=W;D.texts=[{id:'a',l:'en',c:'c',n:'A',t:'Fresh one two three words.'}];D.rdMode0='scroll';openL(0,true);await w(400);
 return[...document.querySelectorAll('#txt .w.s1')].map(e=>getComputedStyle(e).backgroundColor)},th);
 const a=r.map(c=>{const m=c.match(/rgba?\(([^)]+)\)/)[1].split(',').map(Number);return m.length>3?m[3]:1});
 if(th==='light'||th==='paper'){assert.deepStrictEqual(r,['rgb(255, 210, 74)','rgb(255, 225, 138)','rgb(255, 240, 194)'],th+' açık tema değişmemeli: '+r)}
 else{assert(a[0]>=.55&&a[0]>a[1]+.1&&a[1]>a[2]+.1&&a[2]>=.22,th+' basamaklar: '+a)}}
assert.deepStrictEqual(er.filter(e=>!/allow-same/.test(e)),[]);console.log('gece-seviye-renk-v1028 ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)})
