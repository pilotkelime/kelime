// Almanca/İngilizce: çeviri bayrağın/cümlenin arkasında gizli; dokununca yeni satırda açılır (bozuk kayıtlı biçimler dahil)
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},hasTouch:true,serviceWorkers:'block'})).newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(900);let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
const V={strz:'<div>Sie ist <b>elegant</b> 💃.<div class="strz">(Çok <b>şık</b>.)</div></div>',
 gorunur:'<div>Sie ist <b>elegant</b> 💃. <span style="cursor:pointer">🇹🇷</span><span>Çok şık.</span></div>',
 ham:'<div>Sie ist <b>elegant</b> 💃. <span>🇹🇷</span>Çok şık.</div>',
 ozel:'<div>Sie ist <b>elegant</b> 💃.<div class="strz">(Çok <b>şık</b>.)</div></div>',
 duz:'Sie ist <b>elegant</b> 💃. <span>🇹🇷</span> Çok <b>şık</b>.'};
for(const [n,f] of Object.entries(V)){
 const html=await p.evaluate(async([f,n])=>{const m=BUILTIN;D.models={1:{...m,id:1,flds:['Kelime','Resim','Cümle','Türkçe','İngilizce','Etiketler'],tmpls:[{name:'k',qfmt:n==='ozel'?'<div class="cumle">{{Cümle}}</div><div class="word">{{Kelime}}</div>':m.qfmt,afmt:n==='ozel'?'{{FrontSide}}<hr id="answer">{{Türkçe}}':m.afmt}],css:n==='ozel'?'span{display:inline!important}.strz{display:block!important}':m.css}};const w={w:'elegant',l:'de',s:1,lv:1,tr:'zarif',en:'elegant',ex:'Sie ist elegant.',extr:'Çok şık.',note:{mid:1,ord:0,f:['elegant','',f,'zarif','elegant','Adj']}};D.words['de:elegant']=w;return await cardHtml(w,false,true)},[f,n]);
 await p.setContent('<iframe id=f sandbox="allow-scripts" style="width:390px;height:700px"></iframe>');await p.evaluate(h=>{document.getElementById('f').srcdoc=h},html);await p.waitForTimeout(1200);
 const fr=p.frames().find(x=>x!==p.mainFrame());
 const st=()=>fr.evaluate(()=>{const f=[...document.querySelectorAll('body span')].find(s=>s.classList.contains('lxflag'));let t=f.nextElementSibling;while(t&&t.classList.contains('ttsb'))t=t.nextElementSibling;return t?{d:getComputedStyle(t).display,top:t.getBoundingClientRect().top,ftop:f.getBoundingClientRect().top,txt:t.textContent}:null});
 const s0=await st();chk(n+': başta gizli',s0&&s0.d==='none');
 const fl=await fr.evaluateHandle(()=>[...document.querySelectorAll('body span')].find(s=>s.classList.contains('lxflag')));const bb=await fl.asElement().boundingBox();await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2);await p.waitForTimeout(300);
 const s1=await st();chk(n+': dokununca yeni satırda açılır',s1.d==='block'&&s1.top>s1.ftop+10&&/ık/.test(s1.txt));
 chk(n+': cümle sonunda dil bayrağı (🇩🇪), çeviri sonunda 🇹🇷',await fr.evaluate(()=>{const f=document.querySelector('.lxflag'),t=f.nextElementSibling;return f.textContent.trim()==='🇩🇪'&&t.textContent.trim().endsWith('🇹🇷')}));
 await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2);await p.waitForTimeout(300);chk(n+': tekrar kapanır',(await st()).d==='none')}
{const bb2=null}
console.log(ok?'OK de-flag':'FAIL');await b.close();process.exit(ok?0:1)})();
