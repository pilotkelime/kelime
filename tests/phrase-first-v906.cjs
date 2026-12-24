// v906 (Pilot): sık öbeğin içindeki kelimenin tek başına anlamı yazılmaz; öbeğin TEK anlamı yazılır ("in front of" = önünde, "front" = liderlik değil).
// Öbek dışındaki aynı kelime kendi anlamını korur; ayar kapalıyken de yanlış anlam çıkmaz; "bildim" denen öbekte hiç anlam yazılmaz. Üç dil, altı yüzey.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const FX={en:{t:'They sit in front of computers. The front door is open.',w:'front',ph:'in front of',n:3,g:'önünde',bad:'liderlik'},de:{t:'Das ist zum Beispiel gut. Mein Beispiel war alt.',w:'Beispiel',ph:'zum Beispiel',n:2,g:'örneğin',bad:'numune'},ru:{t:'Он знал, потому что читал. Он видел что угодно.',w:'что',ph:'потому что',n:2,g:'çünkü',bad:'hangi şey'}};
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let bad=0;
for(const L of Object.keys(FX))for(const S of['read','scroll','sent','vscroll','vpage','vsent']){const F=FX[L],p=await(await b.newContext({serviceWorkers:'block',viewport:{width:412,height:915}})).newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.route(/translate|wiktionary|youtube|googleapis|accounts\.google/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 await p.evaluate(([L,S,F])=>{D.lang=L;D.words={};for(const w of F.t.toLowerCase().match(/[\p{L}']+/gu))D.words[L+':'+w]={w,l:L,s:2};const k=F.w.toLowerCase();D.words[L+':'+k]={w:k,l:L,s:1,lv:4,tr:F.bad};D.readerPrefs={gloss:'all'};
  const og=lxGlossGet,oa=lxGlossAsk;window.lxGlossGet=(l,t)=>String(t).toLowerCase()===F.ph.toLowerCase()?F.g:og(l,t);
  const v=S[0]==='v';D.texts=[v?{id:'x',l:L,n:'T',t:F.t,au:'x',cues:F.t.split(/(?<=\.) /).map((s,i)=>({t:s,a:i,e:i+1}))}:{id:'x',l:L,n:'T',t:F.t,trs:null}];cur=0;if(v){D.vlMode=S==='vscroll'?'scroll':S==='vpage'?'page':'sent';tab='vlesson'}else{tab='lesson';mode=S}draw()},[L,S,F]);
 await p.waitForTimeout(1300);
 const st=()=>p.evaluate(F=>{const W=[...document.querySelectorAll('#txt .w,#vls .w,#vpage .w,#vsent .w')].filter(e=>e.getClientRects().length),i=W.findIndex(e=>e.textContent===F.w),G=W.filter(e=>(e.dataset.phs||e.dataset.phq||'').toLowerCase()===F.ph.toLowerCase()),o=W.slice(i+1).find(e=>e.textContent===F.w),c=e=>getComputedStyle(e);
  const R=G.map(e=>e.getBoundingClientRect());return{n:G.length,gl:G.map(e=>e.dataset.gl||''),lead:G[0]&&G[0].classList.contains('gl-ph'),own:W[i].dataset.gl||'',other:o?o.dataset.gl||'':null,fill:G.length&&G.every(e=>e.classList.contains('phs')&&/gradient/.test(c(e).backgroundImage)&&!/repeating/.test(c(e).backgroundImage)&&c(e).borderBottomWidth==='0px'),join:R.every((r,j)=>!j||Math.abs(r.top-R[j-1].top)>9||r.left<=R[j-1].right+.6),ov:document.documentElement.scrollWidth>innerWidth+1}},F);
 const one=r=>r.n===F.n&&r.gl[0]===F.g&&r.gl.slice(1).every(x=>!x)&&r.lead&&(r.other===null||r.other===F.bad)&&!r.ov;
 const a=await st();let ok=one(a)&&a.fill&&a.join;
 await p.evaluate(F=>[...document.querySelectorAll('.w')].find(e=>e.textContent===F.w&&e.getClientRects().length).click(),F);await p.waitForTimeout(350);
 const pk=await p.evaluate(()=>{const k=document.querySelector('#lxpk'),r=k&&k.querySelector('.lxpk-phs'),m=k&&k.querySelector('.lxpk-body');return r?{t:r.querySelector('.lxpk-phm').textContent,first:!m||r.getBoundingClientRect().top<m.getBoundingClientRect().top}:null});ok=ok&&pk&&pk.t===F.g&&pk.first;
 await p.evaluate(()=>{const k=document.querySelector('#lxpk');if(k)k.remove();lxLSet('rp','phSug',false)});await p.waitForTimeout(1200);const off=await st();ok=ok&&one(off)&&!off.fill;
 await p.evaluate(([L,F])=>{D.words[L+':'+F.ph.toLowerCase()]={w:F.ph,l:L,s:2};lxLSet('rp','phSug',true)},[L,F]);await p.waitForTimeout(1200);const kn=await st();ok=ok&&!kn.own&&!kn.fill&&(kn.other===null||kn.other===F.bad)&&!err.length;
 console.log((ok?'ok   ':'FAIL ')+L+' '+S+(ok?'':' '+JSON.stringify({a,pk,off,kn,err})));if(!ok)bad++;await p.context().close()}
console.log(bad?'FAIL':'PASS');await b.close();process.exit(bad?1:0)})();
