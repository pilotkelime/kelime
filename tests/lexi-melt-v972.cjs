// v972: Biriken tekrarları erit — yalnız seçilen dil; 'due' yalnız sırası gelenleri, 'all' çalışılmış hepsini yeni kart yapar; geri alınır. Kılavuz A13.
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:412,height:915},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/i.test(e.message))errs.push(e.message)});p.on('dialog',d=>d.accept());
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{D.words={};const now=Date.now(),DAYMS=864e5,ds=dayStart(now);
 const mk=(l,w,o)=>D.words[l+':'+w]={w,l,s:1,lv:1,tr:'x'+w,en:w,pos:'Noun',ex:'a '+w,cfx:1,note:{cid:1},...o};
 mk('de','alt',{lv:4,sc:{t:2,ivl:40,fac:2500,due:ds-3*DAYMS,reps:5,lapses:0,pos:1}});
 mk('de','heute',{lv:3,sc:{t:2,ivl:9,fac:2500,due:ds,reps:3,lapses:0,pos:2}});
 mk('de','spaeter',{lv:4,sc:{t:2,ivl:30,fac:2500,due:ds+10*DAYMS,reps:6,lapses:0,pos:3}});
 mk('de','wieder',{lv:2,sc:{t:3,ivl:1,fac:2100,due:now-1000,reps:4,lapses:1,pos:4}});
 mk('de','lernen',{lv:1,sc:{t:1,ivl:0,fac:0,due:now-1000,reps:1,lapses:0,pos:5}});
 mk('de','kann',{s:2,susp:true,lv:4,sc:{t:2,ivl:90,fac:2500,due:ds-DAYMS,reps:9,lapses:0,pos:6}});
 mk('de','neu',{sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,pos:7}});
 mk('en','old',{lv:4,sc:{t:2,ivl:40,fac:2500,due:ds-3*DAYMS,reps:5,lapses:0,pos:8}});
 D.revlog=D.revlog||[];const rl=D.revlog.length;conf().new.perDay=30;DV++;_nq=null;window.NPV=(window.NPV||0)+1;
 const t=today();t.rl=t.rl||{};t.rl.en=7;const S0=lxMeltSets('de'),g0=counts('@L:de').r;
 lxMeltOpen();const sheet1=[...document.querySelectorAll('.lx-melt button')].map(x=>x.textContent.trim());
 lxMeltOpen('de');const sheet2=[...document.querySelectorAll('.lx-melt button')].map(x=>x.textContent.trim());
 const n=lxMeltRun('de','due');const W=k=>D.words[k],g=k=>({t:W(k).sc.t,lv:W(k).lv,ivl:W(k).sc.ivl});
 const a={n,S0:[S0.due.length,S0.all.length],g0,g1:counts('@L:de').r,alt:g('de:alt'),heute:g('de:heute'),spaeter:g('de:spaeter'),wieder:g('de:wieder'),lernen:g('de:lernen'),kann:{...g('de:kann'),s:W('de:kann').s},en:g('en:old'),per:conf().new.perDay,enDone:today().rl.en,tr:W('de:alt').tr,rl:D.revlog.length===rl,open:!!document.querySelector('.lx-melt'),
  ord:newOrdered(cards('@L:de')).map(x=>x[0])};
 lxAnkiResetUndo();const u={alt:g('de:alt'),wieder:g('de:wieder'),per:conf().new.perDay};
 const n2=lxMeltRun('de','all');const c={n2,alt:g('de:alt'),spaeter:g('de:spaeter'),lernen:g('de:lernen'),kann:g('de:kann'),en:g('en:old')};
 lxAnkiResetUndo();const u2={spaeter:g('de:spaeter'),lernen:g('de:lernen')};
 return{a,u,c,u2,sheet1,sheet2}});
console.log(JSON.stringify(r),errs.join('|'));const {a,u,c,u2}=r;
const ok=a.n===3&&a.S0.join()==='3,5'&&a.g0===2&&a.g1===0&&a.alt.t===0&&a.alt.lv===1&&a.heute.t===0&&a.wieder.t===0&&a.spaeter.t===2&&a.spaeter.lv===4&&a.spaeter.ivl===30&&a.lernen.t===1&&a.kann.t===2&&a.kann.s===2&&a.en.t===2&&a.en.lv===4&&a.per===20&&a.enDone===7&&a.tr==='xalt'&&a.rl&&!a.open
 &&['de:alt','de:heute','de:wieder','de:neu'].every(k=>a.ord.includes(k))&&!a.ord.includes('de:spaeter')
 &&u.alt.t===2&&u.alt.lv===4&&u.alt.ivl===40&&u.wieder.t===3&&u.per===30
 &&c.n2===5&&c.alt.t===0&&c.spaeter.t===0&&c.lernen.t===0&&c.kann.t===2&&c.en.t===2&&u2.spaeter.t===2&&u2.spaeter.ivl===30&&u2.lernen.t===1
 &&r.sheet1.some(t=>/Almanca · sırası gelen 3/.test(t))&&r.sheet1.some(t=>/İngilizce · sırası gelen 1/.test(t))&&r.sheet2.some(t=>/Sırası gelen 3 kartı yeni yap/.test(t))&&r.sheet2.some(t=>/Çalışılmış 5 kartın hepsini/.test(t))&&!errs.length;
console.log(ok?'OK lexi-melt-v972':'FAIL');await b.close();process.exit(ok?0:1)})();
