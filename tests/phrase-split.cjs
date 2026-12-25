// v948 (Pilot, TED dersi "We blow it up and look at the pieces": altında "esmek" yazıyordu): araya kelime giren öbek her okuma yüzeyinde, üç dilde
// tek öbek sayılır; altına öbeğin anlamı yazılır, pencereden kök biçimiyle (blow up) sözlüğe eklenir, eklenince metinde gerçek öbek olur ve kartı kök biçimiyle açılır.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const FX=[
 {l:'en',t:'We blow it up and look at the pieces. The wind can blow.',w:'blow',ph:'blow up',own:'esmek',g:'havaya uçurmak',parts:['blow','it','up'],join:1},
 {l:'en',t:'They blew the old bridge up. A bridge is long.',w:'blew',ph:'blow up',own:'esti',g:'havaya uçurmak',parts:['blew','up'],mid:'bridge'},
 {l:'de',t:'Ich rufe dich morgen an. Ich rufe laut.',w:'rufe',ph:'anrufen',own:'bağırmak',g:'telefon etmek',parts:['rufe','an'],mid:'morgen'},
 {l:'ru',t:'Я благодарю вас за помощь. Я благодарю.',w:'благодарю',ph:'благодарить за',own:'minnet',g:'teşekkür etmek',parts:['благодарю','вас','за'],join:1}];
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let bad=0;
for(const F of FX)for(const S of['read','scroll','sent','vscroll','vpage','vsent']){const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:412,height:915}})).newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.route(/translate|wiktionary|youtube|googleapis|accounts\.google/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 await p.evaluate(([F,S])=>{const L=F.l;D.lang=L;D.words={};for(const w of F.t.toLowerCase().match(/[\p{L}']+/gu))D.words[L+':'+w]={w,l:L,s:2};D.words[L+':'+F.w.toLowerCase()]={w:F.w.toLowerCase(),l:L,s:1,lv:3,tr:F.own};if(F.mid)D.words[L+':'+F.mid]={w:F.mid,l:L,s:1,lv:2,tr:'ara kelime'};D.readerPrefs={gloss:'all'};
  const og=lxGlossGet;window.lxGlossGet=(l,t)=>String(t).toLowerCase()===F.ph?F.g:og(l,t);
  const v=S[0]==='v';D.texts=[v?{id:'x',l:L,n:'T',t:F.t,au:'x',cues:F.t.split(/(?<=\.) /).map((s,i)=>({t:s,a:i,e:i+1}))}:{id:'x',l:L,n:'T',t:F.t,trs:null}];cur=0;if(v){D.vlMode=S==='vscroll'?'scroll':S==='vpage'?'page':'sent';tab='vlesson'}else{tab='lesson';mode=S}draw()},[F,S]);
 await p.waitForTimeout(1300);
 const st=()=>p.evaluate(F=>{const W=[...document.querySelectorAll('#txt .w,#vls .w,#vpage .w,#vsent .w')].filter(e=>e.getClientRects().length),G=W.filter(e=>(e.dataset.phs||'')&&e.dataset.phs.toLowerCase()===F.ph),H=W.filter(e=>e.dataset.ph===F.l+':'+F.ph),A=G.length?G:H,R=A.map(e=>e.getBoundingClientRect()),o=W.slice(W.indexOf(A[0])+1).find(e=>e.textContent===F.w),m=F.mid&&W.find(e=>e.textContent===F.mid);
  return{sug:G.map(e=>e.textContent),ph:H.map(e=>e.textContent),gl:A.map(e=>e.dataset.gl||''),lead:!!A[0]&&A[0].classList.contains('gl-ph'),other:o?o.dataset.gl:null,mid:m?[m.dataset.gl,m.classList.contains('phs')||m.classList.contains('ph')]:null,join:R.every((r,j)=>!j||Math.abs(r.top-R[j-1].top)>9||r.left<=R[j-1].right+.6),ov:document.documentElement.scrollWidth>innerWidth+1}},F);
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),one=r=>r.gl[0]===F.g.slice(0,16)&&r.gl.slice(1).every(x=>!x)&&r.lead&&(r.other===null||r.other===F.own)&&(!F.mid||(r.mid[0]==='ara kelime'&&!r.mid[1]))&&(!F.join||r.join)&&!r.ov;
 const a=await st();let ok=eq(a.sug,F.parts)&&!a.ph.length&&one(a);
 if(process.env.SHOT&&(S==='read'||S==='vscroll'))await p.screenshot({path:process.env.SHOT+'/'+F.l+F.parts.length+S+'.png'});
 const tap=()=>p.evaluate(w=>[...document.querySelectorAll('#txt .w,#vls .w,#vpage .w,#vsent .w')].find(e=>e.textContent===w&&e.getClientRects().length).click(),F.w);
 await tap();await p.waitForTimeout(350);const pk=await p.evaluate(()=>{const r=document.querySelector('#lxpk .lxpk-phs');return r?[r.querySelector('b').textContent,r.querySelector('.lxpk-phm').textContent]:null});ok=ok&&pk&&pk[0]===F.ph&&pk[1]===F.g;
 await p.evaluate(()=>document.querySelector('#lxpk [data-a=phs]')&&document.querySelector('#lxpk [data-a=phs]').click());await p.waitForTimeout(1300);
 const sv=await p.evaluate(([l,ph])=>{const w=D.words[l+':'+ph];return w?{s:w.s,lv:w.lv||1,tr:w.tr,ex:w.ex}:null},[F.l,F.ph]),c=await st(),first=F.t.split(/(?<=\.) /)[0];
 ok=ok&&sv&&sv.s===1&&sv.lv===1&&sv.tr===F.g&&String(sv.ex).includes(first.slice(0,-1))&&eq(c.ph,F.parts)&&!c.sug.length&&one(c);
 // kelime → öbek → öbeğin kartı (kök biçim)
 await tap();await p.waitForTimeout(300);await tap();await p.waitForTimeout(300);const pb=await p.evaluate(()=>[!!document.querySelector('#lxpk .lxpk-phb'),document.querySelectorAll('.lxph-box').length>0]);await tap();await p.waitForTimeout(600);
 const cd=await p.evaluate(()=>{const e=document.querySelector('#sh .lqw');return e?e.textContent:''});ok=ok&&pb[0]&&pb[1]&&cd.toLowerCase()===F.ph&&!err.length;
 console.log((ok?'ok   ':'FAIL ')+F.l+' '+F.parts.join('·')+' '+S+(ok?'':' '+JSON.stringify({a,pk,sv,c,pb,cd,err})));if(!ok)bad++;await p.context().close()}
console.log(bad?'FAIL '+bad:'PASS phrase-split');await b.close();process.exit(bad?1:0)})();
