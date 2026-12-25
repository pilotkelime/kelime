// v397: known phrase not underlined, known-sense gloss skipped, gloss pill in every vlesson mode, flow underline on word, progress bar clear of coin
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let bad=[];
const T={en:'Please deal with things. Then go home.',de:'Bitte kümmere dich darum. Dann geh nach Hause.',ru:'Пожалуйста делай это. Потом иди домой.'};
const W={en:['deal with','go','things'],de:['kümmere dich','geh','darum'],ru:['делай это','иди','домой']};
for(const L of['en','de','ru']){const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:410,height:850}})).newPage();p.on('pageerror',e=>bad.push(L+' err '+e.message));
await p.route(/translate|wiktionary|youtube|googleapis|ytimg/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const res=await p.evaluate(async([L,txt,w])=>{const out={};
 D.lang=L;D.vtr=true;D.readerPrefs={gloss:'learn',wordStyle:'flow',wordFollow:true};
 D.words[L+':'+w[0]]={w:w[0],l:L,s:2,lv:5,tr:'x'};          // known phrase
 D.words[L+':'+w[1]]={w:w[1],l:L,s:1,lv:5,tr:'tek anlam'};   // lv5 first sense -> no gloss
 D.words[L+':'+w[2]]={w:w[2],l:L,s:1,lv:1,tr:'yeni'};       // lv1 -> gloss
 const cues=[{t:txt,a:0,e:6}];D.texts=[{id:'y1',l:L,n:'T',t:txt,au:'x',yt:'abcdefghijk',cues}];cur=0;tab='vlesson';mode='read';
 for(const m of['sent','scroll','page']){D.vlMode=m;draw();await new Promise(r=>setTimeout(r,500));out['pill_'+m]=!!document.querySelector('.lx-gl-pill');
  const box=document.querySelector(m==='sent'?'#vsent':m==='scroll'?'#vls':'#vpage');
  if(m==='sent'){out.noKnownPhrase=!box.querySelector('.ph-k');
   const g=[...box.querySelectorAll('.w')].filter(e=>e.dataset.gl);out.gl1=g.some(e=>e.textContent.trim().toLowerCase()===w[2]);out.noGl4=!g.some(e=>e.textContent.trim().toLowerCase()===w[1])}}
 D.vlMode='sent';draw();await new Promise(r=>setTimeout(r,400));
 window.yp={getCurrentTime:()=>2,getPlayerState:()=>2};vlIdx=0;vlPenStart();await new Promise(r=>setTimeout(r,700));
 /* v446: kelime başına .vl-flow yerine satır boyunca kayan tek kalem (#vlpen2) */const pens=[...document.querySelectorAll('#vlpen2')],pn=pens[0],vt=document.querySelector('#vsent .vt').getBoundingClientRect(),pb=pn&&pn.getBoundingClientRect();
 out.oneFlow=pens.length===1&&!!pn.closest('#vsent')&&pn.style.display==='block'&&pb.height>0&&pb.top>=vt.top&&pb.top<=vt.bottom&&!document.querySelector('.vl-flow');
 const pr=document.querySelector('.vprog').getBoundingClientRect(),coin=document.querySelector('.rd-coin,.coinring,[class*=coin]');
 out.prog=!coin||pr.right+10<=coin.getBoundingClientRect().left+1;
 return out},[L,T[L],W[L]]);
 for(const k in res)if(res[k]===false)bad.push(L+' '+k+' '+JSON.stringify(res));
 await p.context().close()}
console.log(bad.length?'FAIL\n'+bad.join('\n'):'ok');await b.close();process.exit(bad.length?1:0)})();
