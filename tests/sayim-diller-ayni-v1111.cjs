// A22, O52, D1 (Pilot 28.12 10:57: "istatistik sayım vb. standart ve her dilde aynı işlesin"): aynı durum bütün dillerde AYNI sayıyı verir. LX_LANG_ALL'daki her dil denenir (yeni dil eklenince buraya cümlesi yazılana kadar test kırılır).
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
// [metin, bilinen, öğrenilen, mavi, ad, kök kartı ve onun biçimi]
const X={en:['My name is Tomas. The small house stands near our river. We saw two houses.',['my','name','is','the','stands','near','our','we','saw','two'],['small'],['river'],'tomas','house'],
 de:['Ich heiße Tomas. Das kleine Kind steht neben unserem Fluss. Wir sahen zwei Kinder.',['ich','heiße','das','steht','neben','unserem','wir','sahen','zwei'],['kleine'],['fluss'],'tomas','kind'],
 ru:['Меня зовут Томас. Этот маленький дом стоит рядом. Там течёт река.',['меня','зовут','этот','дом','стоит','рядом','там','течёт'],['маленький'],['река'],'томас',''],
 es:['Me llamo Tomás. La pequeña casa está cerca del río.',['me','llamo','la','casa','está','cerca','del'],['pequeña'],['río'],'tomás',''],
 el:['Με λένε Τόμας. Το μικρό σπίτι είναι κοντά στο ποτάμι.',['με','λένε','το','σπίτι','είναι','κοντά','στο'],['μικρό'],['ποτάμι'],'τόμας','']};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:412,height:900},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>/YT|allow-same|serviceWorker/.test(e.message)||er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const all=await p.evaluate(()=>LX_LANG_ALL);assert.deepEqual([...all].sort(),Object.keys(X).sort(),'yeni dil: teste cümlesini ekle');const R={};
for(const l of all)for(const v of[0,1]){R[l+v]=await p.evaluate(async([l,v,[t,kn,lq,nw,name,root]])=>{lxLangAdd(l);D.lang=l;D.words={};D.pn={};D.log={};if(l!=='de')await lxCmnLoad(l);await fqLoad(l);const W=(w,x)=>D.words[l+':'+w]={w,l,tr:'x',en:'y',...x};kn.forEach(k=>W(k,{s:2}));lq.forEach(k=>W(k,{s:1,lv:2}));if(root)W(root,{s:2});DV++;
  const S=t.match(/[^.]+\./g).map(s=>s.trim()),x={id:'z'+l+v,l,c:'c',n:'D',t,...(v?{yt:'https://youtu.be/dQw4w9WgXcQ',cues:S.map((q,i)=>({a:i*3,b:i*3+3,t:q}))}:{})};D.courses=[{id:'c',l,n:'K'}];D.texts=[x];const s=lessonStats(x),c=courseStats(D.courses[0]);
  window.__pnX=x;const d=document.createElement('div');d.innerHTML=S.map(q=>tokHtml(q,l)).join(' ');window.__pnX=null;const blue=[...new Set([...d.querySelectorAll('.w.s0')].map(e=>e.textContent.toLowerCase()))];
  const nameBlue=blue.includes(name),o={mavi:s.nwC,sari:s.lq,kurs:[c.nwC,c.lq,c.knC===s.knC],son:lxFinBlueRows(x).length,ekran:blue.length,ad:nameBlue,toplam:s.u===s.nwC+s.lq+s.knC};
  // istatistik: bir mavi kelime bilinen, bir öğrenilen bilinen yapılınca gün sayıları, coin, bilinen toplamı
  lxStatBase();const k0=knownRoots(l),c0=coins(dkey(),l);D.words[l+':'+nw[0]]={w:nw[0],l,s:2,tr:'z'};D.words[l+':'+lq[0]]={...D.words[l+':'+lq[0]],s:2};DV++;lxStatScan();o.gun=['kn','lq','lv'].map(f=>dayVal(dkey(),f,l));o.coin=coins(dkey(),l)-c0;o.bilinen=knownRoots(l)-k0;o.sonra=lessonStats(x).nwC;return{o,blue}},[l,v,X[l]])}
const ref=JSON.stringify(R.en0.o);assert.equal(R.en0.o.mavi,1,ref);assert.equal(R.en0.o.ekran,1);assert.equal(R.en0.o.ad,false);assert.equal(R.en0.o.sonra,0);assert.equal(R.en0.o.bilinen,2);
for(const k in R)assert.equal(JSON.stringify(R[k].o),ref,k+' öteki dillerden farklı: '+JSON.stringify(R[k]));
// seviye basamağı her dilde aynı
const lv=await p.evaluate(async all=>{const o={};for(const l of all){D.lang=l;D.words={};for(let i=0;i<1600;i++)D.words[l+':q'+i]={w:'q'+i,l,s:2,tr:'x'};DV++;tab='lib';libView='home';draw();await new Promise(r=>setTimeout(r,150));o[l]=(document.querySelector('#v').innerText.match(/(Beginner|Intermediate|Advanced) \d[\s\S]{0,40}kelime/)||[''])[0].replace(/\s+/g,' ')}return o},all);
assert.equal(new Set(Object.values(lv)).size,1,JSON.stringify(lv));assert(/Intermediate 1/.test(lv.en),JSON.stringify(lv));
assert.deepEqual(er,[]);await b.close();console.log('PASS sayim-diller-ayni',ref,lv.de)})().catch(e=>{console.error(String(e&&e.stack||e).slice(0,1500));process.exit(1)});
