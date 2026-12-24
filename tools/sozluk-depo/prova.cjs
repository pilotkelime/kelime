const {chromium}=require(process.env.PLAYWRIGHT_PATH);const fs=require('fs');const P=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:412,height:915},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,async r=>{const q=r.request(),u=new URL(q.url());if(!/googleapis\.com$/.test(u.host)||!/drive/.test(u.pathname))return r.abort();const H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});
 const js=o=>r.fulfill({status:200,headers:H,contentType:'application/json',body:JSON.stringify(o)}),fid=(u.pathname.split('/files/')[1]||'').split('/')[0],Q=u.searchParams.get('q')||'';
 if(fid==='P')return js(P);if(/lexora-sozluk-/.test(Q))return js({files:[{id:'P',name:process.argv[3],modifiedTime:'m'}]});return js({files:[]})});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxSozluk);
const r=await p.evaluate(async([ws,l])=>{localStorage.setItem('lexora-gclient','t');const T=JSON.stringify({tok:'T',exp:Date.now()+3600e3,at:Date.now()});localStorage.setItem('lexora-gemtok',T);await lxSozluk.wipe();
 const K=w=>l+':'+w.toLowerCase();for(const w of ws)D.words[K(w)]={w,l,s:1,lv:1,prep:1,addAt:Date.now()};DV++;const n=await lxSozluk.sync(true);await new Promise(r=>setTimeout(r,500));
 let gaps=[];try{const G=await lxTextGaps();gaps=[...G.entries()].filter(([k,v])=>ws.some(w=>K(w)===k)&&!(v.length===1&&v[0]===LX_AUD_ISSUE)).map(([k,v])=>k+': '+v.join(' | '))}catch(e){gaps=['GAPERR '+e.message]}
 return{n,ok:ws.filter(w=>D.words[K(w)].depo).length,miss:ws.filter(w=>!D.words[K(w)].depo),gaps,ornek:D.words[K(ws[1])]}},[P.cards.map(c=>c.w),P.l]);
console.log(JSON.stringify({n:r.n,ok:r.ok,miss:r.miss,gaps:r.gaps,er},null,1));console.log(JSON.stringify(r.ornek).slice(0,900));await b.close()})();
