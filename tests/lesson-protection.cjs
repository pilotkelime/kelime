// O32/O76. Use the real reader, Drive import, manual import and undo, without remote accounts.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({args:['--no-sandbox']});
 try{
 for(const theme of ['light','dark']){
 const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block',colorScheme:theme}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 await p.goto('http://localhost:8123/index.html');
 await p.waitForFunction(()=>window.booted&&window.lxHaz);
 const o=await p.evaluate(async theme=>{
 setAppLang('en');await lxCmnLoad('en');document.body.classList.toggle('dark',theme==='dark');
 const S='They sat on the bank by the river.',T='Nehir kenarında oturdular.',x={id:'trial',l:'en',n:'Test',t:S,trs:{0:T}};
 D.words={'en:bank':{w:'bank',l:'en',s:1,lv:1,tr:'banka / kıyı',sl:{0:2,1:1}}};
 D.texts=[x];D.anPrep={};D.ctxSense={};tab='lesson';cur=0;DV++;
 const C=lxCumAnlam,P=C.st(),k=ctxSenseKey('en','bank',S),cx={l:'en',s:S,word:'bank'};
 const level=()=>ctxLv(D.words['en:bank'],T,cx);
 D.ctxSense[k]={a:2,m:1,st:'banka',at:1};
 const it={k,w:'bank',s:S,tr:T,T:['banka','kıyı'],wk:'en:bank'},part={it:[it],nm:[],end:1,len:1};
 const request=batch=>{P.wait[batch]=[Date.now(),1,[x.id],{trial:[1,1,0,0]}];return{batch,format:C.FMT,q:[{k,m:2,tr:'kıyı'}]}};
 const first=request('on1');
 lxQuickLevel('bank',S,'en',4);
 const before=level(),snapshot=JSON.stringify(D.words);
 await C.apply(first);
 const drive=level();
 C.partApply(x,part,first,'el');
 const manual=level(),intact=snapshot===JSON.stringify(D.words);
 const pin=D.ctxSense[k];
 const merged=lxHazMerge('ctxSense',{[k]:pin},{[k]:{a:1,m:2,at:Date.now()+1}})[k];
 delete D.ctxSense[k];delete x.hz;
 const second=request('on2');second.c=[{x:x.id,i:0,k:'s',s:S,o:T,tr:'Nehir kıyısına oturdular.'}];
 await C.apply(second);
 const corrected=x.trs[0],sense=D.ctxSense[k]?.m;
 const dup=await C.apply(second);
 lxQuickLevel('bank',S,'en',3);
 const afterGrade=level();
 document.getElementById('undob')?.remove();C.open();
 const h=P.history[0],fit=document.documentElement.scrollWidth<=innerWidth;
 window.confirm=()=>true;
 return {before,drive,manual,intact,merged:merged.st,corrected,sense,dup:dup.n,afterGrade,fit};
 },theme);
 assert.deepEqual(o,{before:4,drive:4,manual:4,intact:true,merged:'banka',corrected:'Nehir kıyısına oturdular.',sense:2,dup:0,afterGrade:3,fit:true});
 await p.waitForTimeout(650);
 await p.getByText('Hazırlama geçmişi ve geri alma',{exact:true}).click();
 const button=p.getByRole('button',{name:'Son düzeltmeleri geri al'});
 await button.scrollIntoViewIfNeeded();
 const rect=await button.boundingBox();assert(rect.height>=44&&rect.x>=0&&rect.x+rect.width<=391);
 if(process.env.LEX_SHOT)await p.screenshot({path:process.env.LEX_SHOT+theme+'.png'});
 await button.click();
 const u=await p.evaluate(async()=>{
 const x=D.texts[0],s=x.t,k=ctxSenseKey('en','bank',s),P=D.anPrep;
 P.wait.on3=[1,1,[x.id],{trial:[1,1,0,0]}];P.manualAt={trial:2};
 await lxCumAnlam.apply({format:lxCumAnlam.FMT,batch:'on3',q:[],c:[{x:x.id,k:'s',i:0,s,o:x.trs[0],tr:'Eski cevap'}]});
 return [x.trs[0],D.words['en:bank'].sl[1],D.ctxSense[k].st,P.history.length,await lxHaz.local(x),lxCtxAiOn()];
 });
 assert.deepEqual(u,['Nehir kenarında oturdular.',3,'kıyı',0,false,false]);
 assert.deepEqual(errors,[]);await p.close();console.log('PASS',theme);
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
