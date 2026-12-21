// v711: the small word balloon — flagged meaning rows (🇹🇷 meaning, source-language flag for the definition), "📍 bu cümlede" on the sense used in the sentence,
// other senses numbered, card image thumbnail, small round level buttons; on a multi-sense word they change the level of the sense in THIS sentence.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:412,height:760},deviceScaleFactor:2})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route('**/www.youtube.com/**',r=>r.abort());await p.route('**/api.mymemory.translated.net/**',r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));localStorage.setItem('lexora-vl-col','0');D.vmini=true;D.lang='en';D.vlMode='scroll';D.readerPrefs={...(D.readerPrefs||{}),gloss:'all'};D.courses=[{id:'c1',l:'en',n:'K'}];
 const cv=document.createElement('canvas');cv.width=cv.height=32;cv.getContext('2d').fillRect(0,0,32,32);const blob=await new Promise(r=>cv.toBlob(r,'image/png'));await putImgs([['tst-well',blob]]);
 D.words['en:well']={w:'well',l:'en',s:1,lv:1,tr:'kuyu / iyi, güzel / şey, peki',en:'a deep hole for water / in a good way / used to pause',sl:{0:3,1:1,2:2},img:'tst-well'};
 D.words['en:accusation']={w:'accusation',l:'en',s:1,lv:2,tr:'suçlama, itham',en:'a claim'};
 const C=[['She sings very well.','Çok güzel şarkı söylüyor.'],['That is a very serious accusation.','Bu çok ciddi bir suçlama.']];
 D.texts=[{id:'v1',l:'en',c:'c1',n:'V',t:C.map(c=>c[0]).join(' '),cues:C.map((c,i)=>({a:i*4,b:i*4+4,t:c[0],tr:c[1]})),yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'}];save();openL(0);await W(900);
 const tapW=async w=>{try{lxPeekClose()}catch(_){}const sp=[...document.querySelectorAll('#vls .w')].find(e=>e.textContent.trim().toLowerCase()===w),row=sp.closest('.vs');lxWordTap(sp,document.getElementById('vls'),D.texts[0].cues[+row.dataset.i].t,'en');await W(400);return document.getElementById('lxpk')};
 const out={};let pk=await tapW('well');const cx=e=>{const r=e.getBoundingClientRect();return r.left+r.width/2};
 out.w=pk.querySelector('.lxpk-w').firstChild.textContent;out.main=pk.querySelector('.lxpk-mean b').textContent;out.flags=[...pk.querySelectorAll('.lxpk-flag')].map(e=>e.textContent).join('');out.pin=!!pk.querySelector('.lxpk-pin');out.alts=[...pk.querySelectorAll('.lxpk-row.alt')].map(e=>e.textContent.trim().replace(/\s+/g,' ')).join('|');
 await W(300);out.img=!!(pk.querySelector('.lxpk-img')&&pk.querySelector('.lxpk-img').getAttribute('src'));const bs=[...pk.querySelectorAll('.lxpk-lv button')];out.n=bs.length;out.size=bs.map(e=>Math.round(e.getBoundingClientRect().width)).join(',');
 const pr=pk.getBoundingClientRect();out.center=Math.round(Math.abs((cx(bs[0])+cx(bs[bs.length-1]))/2-(pr.left+pr.width/2)));out.cur=pk.querySelector('.lxpk-lv .cur')?.textContent;out.inside=pr.left>=0&&pr.right<=innerWidth;
 pk.querySelector('.lxpk-lv button[data-sq="4"]').click();await W(400);out.sl=JSON.stringify(D.words['en:well'].sl);out.lv=D.words['en:well'].lv;out.closed=!document.getElementById('lxpk');
 pk=await tapW('accusation');out.simple=pk.querySelectorAll('.lxpk-lv button[data-q]').length;out.simplePin=!!pk.querySelector('.lxpk-pin');out.dict=!!pk.querySelector('.lxpk-dict[data-a=full]');pk.querySelector('.lxpk-lv button[data-q="3"]').click();await W(400);out.accLv=D.words['en:accusation'].lv;return out});
console.log(JSON.stringify(r),errs);
assert.strictEqual(r.w,'well');assert(/güzel|iyi/.test(r.main));assert(r.flags.includes('🇹🇷')&&r.flags.includes('🇬🇧'),'flags');assert(r.pin,'pin');assert(/^1\s?kuyu/.test(r.alts)&&/3\s?şey, peki/.test(r.alts),'other senses numbered: '+r.alts);assert(r.img,'image loaded');
assert.strictEqual(r.n,5);assert(/^36(,36)+$/.test(r.size),'small round buttons '+r.size);assert(r.center<=2,'level row centred');assert.strictEqual(r.cur,'1');assert(r.inside);
assert.strictEqual(r.sl,'{"0":3,"1":4,"2":2}','only the sense in this sentence changes');assert.strictEqual(r.lv,2,'word level = weakest sense');assert(r.closed);
assert.strictEqual(r.simple,5);assert(!r.simplePin&&r.dict);assert.strictEqual(r.accLv,3);assert(!errs.length,errs.join());console.log('OK');await b.close()})();
