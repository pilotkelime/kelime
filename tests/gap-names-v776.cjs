// v776: Kart onarımı → metin eksiği az ise kelimeler ve eksikleri listelenir, dokununca kelime açılır. en/de/ru, 384 px.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),out={};
 D.words['en:gapone']={w:'gapone',s:1,lv:1,tr:'anlam',en:'meaning',ex:'A gapone 🙂 here.'};D.words['de:lücke']={w:'lücke',s:1,lv:1,tr:'boşluk',en:'gap',ex:'Eine Lücke 🙂 hier.'};D.words['ru:пробел']={w:'пробел',s:1,lv:1,tr:'boşluk',en:'gap',ex:'Тут пробел 🙂.'};save();DV++;
 go('repair');await W(900);await lxGapRefresh(true);await W(300);
 const L=[...document.querySelectorAll('#lxGapInfo .lx-gap-list button')];out.rows=L.map(x=>[x.dataset.k,x.querySelector('small').textContent.length>3]);out.fit=L.every(x=>{const q=x.getBoundingClientRect();return q.left>=0&&q.right<=innerWidth&&q.height>=44});
 L.find(x=>x.dataset.k==='de:lücke').click();await W(600);out.opened=/lücke/i.test((document.getElementById('sh')||{}).textContent||'');document.getElementById('sh').innerHTML='';
 for(let i=0;i<40;i++)D.words['en:many'+i]={w:'many'+i,s:1,lv:1,tr:'a',en:'b',ex:'Many'+i+' 🙂.'};save();DV++;await lxGapRefresh(true);await W(300);out.many=document.querySelectorAll('#lxGapInfo .lx-gap-list button').length;
 return out});
console.log(JSON.stringify(r));
assert.deepStrictEqual(r.rows.map(x=>x[0]).sort(),['de:lücke','en:gapone','ru:пробел'],'üç dilde eksik kelimeler adıyla listelenir');assert(r.rows.every(x=>x[1])&&r.fit,'her satırda eksik yazar, ekrana sığar, 44 px');assert(r.opened,'dokununca kelime açılır');assert.strictEqual(r.many,0,'30 dan fazla eksikte liste yok (yalnız sayı)');
assert(!errs.length,errs.join());console.log('OK gap-names-v776');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
