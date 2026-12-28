// K30: cümleye göre anlam anahtarsız hazırlanır (Drive paketi + elle kopyala/yapıştır); YouTube anahtar notu; dil değişince sözlük araması temiz.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:384,height:800},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>{if(!/YT|ytApi/.test(e.message))er.push(e.message)});await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const o=await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={};setAppLang('en');D.courses=[{id:'c',l:'en',n:'K'},{id:'d',l:'de',n:'D'}];
D.words={'en:bank':{w:'bank',l:'en',s:1,lv:1,tr:'1. banka / 2. kıyı, kenar',addAt:1},'en:ticket':{w:'ticket',l:'en',s:2,tr:'bilet'},'en:river':{w:'river',l:'en',s:1,lv:2,tr:'nehir'}};
const S=['Mr. Brown paid 1.5 million dollars.','We waited on the bank of the river.','I can book a ticket.'],T={0:'Bay Brown 1,5 milyon dolar ödedi.',1:'Orada bekledik.',2:'Bilet ayırtabilirim.'};
D.texts=[{id:'t',l:'en',c:'c',n:'A',t:S.join(' '),trs:T},{id:'v',l:'en',c:'c',n:'V',done:1,yt:'https://youtu.be/abcdefghijk',t:S.join('\n'),cues:S.map((t,i)=>({t,s:i*3,e:i*3+3,tr:T[i]}))},{id:'g',l:'de',c:'d',n:'G',t:'Der Pilot prüfte das Wetter.',trs:{0:'Pilot havayı kontrol etti.'}}];
const sc=i=>lxCumAnlam.scan(D.texts[i],999);o.w=sc(0).map(a=>a.w);o.v=sc(1).map(a=>a.w);o.g=sc(2).map(a=>a.w);o.bank=sc(0).find(a=>a.w==='bank');o.river=sc(0).find(a=>a.w==='river');
o.key=sc(0).every(a=>ctxSenseKey('en',a.w,a.s)===a.k);
// Drive
let up=[],files=[],body={};window.lxDrv.ftok=async()=>'t';window.lxDriveRoTok=async()=>'t';window.lxDrvTx.dirs=async()=>({out:'O',inn:'I'});window.lxDrvTx.outPut=async(t,d,tag,n,bl)=>{up.push([d,tag,n,JSON.parse(await bl.text())])};window.lxDrvTx.api=async(path,t,raw)=>path.startsWith('files?')?{files}:new Blob([JSON.stringify(body)]);
lxCumAnlam.each=0;lxCumAnlam.note(D.texts[0]);lxCumAnlam.note(D.texts[2]);o.sent=await lxCumAnlam.send(false);o.up=up[0].slice(0,3);const P=up[0][3];o.q=P.q.length;o.again=await lxCumAnlam.send(false);o.wait=lxCumAnlam.waiting();
const ans={paid:'ödemek',bank:'kıyı',book:'ayırtmak'};const pin=P.q.find(a=>a.w==='million');D.ctxSense=D.ctxSense||{};D.ctxSense[pin.k]={m:0,tr:'benim',u:1,at:1};
body={format:'lexora-anlam-v1',batch:P.batch,q:[...P.q.map(a=>({k:a.k,m:a.w==='bank'?2:0,st:a.w==='bank'?a.T[1]:undefined,tr:ans[a.w]||(a.w==='waited'?'<b>x</b>|':'deneme')})),{k:'en:uydurma|1',m:0,tr:'yok'}]};
files=[{id:'is',name:'anlam-is-'+P.batch+'.json',md5Checksum:'z'},{id:'f',name:'anlam-'+P.batch+'.json',md5Checksum:'1'}];o.took=await lxCumAnlam.take(false);o.took2=await lxCumAnlam.take(false);const g=(l,w,s)=>D.ctxSense[ctxSenseKey(l,w,s)];
o.r=[g('en','paid',S[0]),g('en','bank',S[1]),g('en','book',S[2])].map(x=>x&&[x.m,x.tr,x.st||'']);o.pin=D.ctxSense[pin.k].tr;o.bad=D.ctxSense['en:uydurma|1'];o.wait2=lxCumAnlam.waiting();o.done=D.txtOut.done;
o.gl=lxCtx('en','bank',D.words['en:bank'],S[1],T[1]).i;
// elle, videolu derste de
D.ctxSense={};D.readerPrefs={gloss:'all'};cur=1;openL(1);await w(400);claudeMenu();o.btn=!!document.getElementById('anlOpen');document.getElementById('anlOpen').click();window.open=()=>null;HTMLAnchorElement.prototype.click=function(){o.url=this.href};
document.querySelector('.anl-row button').click();const M=D.anPrep.man;o.mn=M.it.length;o.txt=lxCumAnlam.manText(D.texts[1],M.it,M.nm,M.tr);o.all=lxCumAnlam.left(D.texts[1]);const ta=document.getElementById('anlTx');ta.value='bozuk';await lxCumAnlam.paste();o.err=document.getElementById('anlMsg').textContent;
ta.value='```\n'+M.it.map((a,i)=>`${i+1} | ${a.w==='bank'?2:0} | ${ans[a.w]||'deneme'}`).join('\n')+'\n```';lxCumAnlam.typed();o.lab=document.getElementById('anlGo').textContent;o.bt=[...document.querySelectorAll('.anl .lx-btn')].map(e=>e.getBoundingClientRect()).every(r=>r.height>=44&&r.right<=384);await lxCumAnlam.paste();o.msg=document.getElementById('anlMsg').textContent;o.left=lxCumAnlam.left(D.texts[1]);document.getElementById('sh2').remove();
// kullanıcı seçimi budamada kalır
D.ctxSense={};for(let i=0;i<9300;i++)D.ctxSense['k'+i]={m:1,at:i,...(i<5?{u:1}:{})};lxCtxTrim();o.trim=[Object.keys(D.ctxSense).length,!!D.ctxSense.k0,!!D.ctxSense.k6];D.ctxSense={};
dq='abc';setAppLang('de');o.dq=dq;dq='abc';setAppLang('de');o.dq2=dq;setAppLang('en');
tab='vid';draw();o.n1=!!document.querySelector('.lx-ytkey');localStorage.setItem('x','1');const k=Object.keys(localStorage);window.youtubeCaptionKey=()=>'k';draw();o.n2=!!document.querySelector('.lx-ytkey');return o});
assert(['paid','bank','book'].every(x=>o.w.includes(x)),JSON.stringify(o.w));assert(!o.w.includes('Brown')&&!o.w.includes('ticket')&&o.river.T.length===1,JSON.stringify(o.w));assert.deepStrictEqual(o.v,o.w,'metin = video');assert(o.g.includes('prüfte'),JSON.stringify(o.g));
assert.deepStrictEqual(o.bank.T,['banka','kıyı, kenar']);assert(o.key);assert.strictEqual(o.sent,2);assert(/^anlam-is-/.test(o.up[2]));assert.strictEqual(o.again,0);assert.strictEqual(o.wait,o.q);
assert(o.took>=3);assert.strictEqual(o.took2,0);assert.deepStrictEqual(o.r,[[0,'ödemek',''],[2,'kıyı','kıyı, kenar'],[0,'ayırtmak','']]);assert.strictEqual(o.pin,'benim');assert(!o.bad);assert.strictEqual(o.wait2,0);assert(o.done.some(x=>/^an/.test(x)));assert.strictEqual(o.gl,1);
assert(o.btn&&/gemini/.test(o.url)&&o.mn===o.all&&/paid \| S1/.test(o.txt),o.url);assert(/okunamadı/.test(o.err));assert.strictEqual(o.lab,'Anlamları yerleştir');assert(o.bt);assert(/yerleşti/.test(o.msg),o.msg);assert.strictEqual(o.left,0);
assert.deepStrictEqual(o.trim,[8500,true,false]);assert.strictEqual(o.dq,'');assert.strictEqual(o.dq2,'abc');assert.deepStrictEqual([o.n1,o.n2],[true,false]);assert.deepStrictEqual(er,[]);console.log('PASS anlam-hazirlik-v1055');
await p.evaluate(()=>{D.ctxSense={};cur=0;openL(0,true);lxCumAnlam.open()});await p.waitForTimeout(300);await p.screenshot({path:process.env.SHOT||'/tmp/anl.png'});await b.close()})().catch(e=>{console.error(e);process.exit(1)})
