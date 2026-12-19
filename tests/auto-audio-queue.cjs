// Otomatik okuma sırası: emoji/bayrak okunmaz, sesi olmayan dil atlanır, ses motoru bir kez hata verirse yeniden denenir ve uyarı çıkmaz; kart değişince sıra iptal olur ama aynı kartta kesilmez
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const ctx=await b.newContext({serviceWorkers:'block'});
await ctx.addInitScript(()=>{window.__said=[];let failNext=0;window.__failOnce=t=>{failNext=t};
 class U{constructor(t){this.text=t;this.lang='';this.rate=1}}window.SpeechSynthesisUtterance=U;
 const ss={speaking:false,pending:false,_cur:null,getVoices:()=>[{lang:'en-US',name:'E',voiceURI:'E',localService:true,default:true},{lang:'de-DE',name:'G',voiceURI:'G',localService:true}],cancel(){this.speaking=false;this._cur=null},resume(){},
  speak(u){if(failNext&&u.text===failNext){failNext=0;setTimeout(()=>u.onerror&&u.onerror({error:'synthesis-failed'}),50);return}window.__said.push(u.text+'|'+u.lang);this.speaking=true;this._cur=u;setTimeout(()=>{u.onstart&&u.onstart()},10);setTimeout(()=>{if(this._cur===u){this.speaking=false;this._cur=null;u.onend&&u.onend()}},300)}};
 Object.defineProperty(window,'speechSynthesis',{value:ss,configurable:true})});
const p=await ctx.newPage();const toasts=[];await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);await p.evaluate(()=>{const t=window.toast;window.toast=m=>{(window.__toasts=window.__toasts||[]).push(m);t&&t(m)}});
let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
await p.evaluate(()=>{window.__failOnce('Die Kinder basteln Sterne aus Papier.');lxRunQ([{t:'basteln',lang:'de-DE',rate:.9},{t:'Die Kinder basteln ⭐ Sterne aus Papier. 🇩🇪',lang:'de-DE',rate:.9},{t:'el işi yapmak',lang:'tr-TR',rate:1},{t:'to craft',lang:'en-US',rate:1}])});
await p.waitForTimeout(4500);const r=await p.evaluate(()=>({said:window.__said,toasts:window.__toasts||[]}));console.log(JSON.stringify(r));
chk('sıra tamamlandı, emoji/bayrak okunmadı',r.said.length===3&&r.said[1].startsWith('Die Kinder basteln Sterne aus Papier.|'));
chk('Türkçe sesi yok → atlandı',!r.said.some(x=>/el işi/.test(x)));
chk('hata sonrası yeniden denendi, uyarı çıkmadı',!r.toasts.some(t=>/çalınamadı/.test(t)));
chk('İngilizce en sonda okundu',/^to craft\|en/.test(r.said[2]||''));
await p.evaluate(()=>{window.__said=[];lxRunQ([{t:'eins',lang:'de-DE'},{t:'zwei',lang:'de-DE'}]);setTimeout(()=>{lxQTok++},100)});await p.waitForTimeout(1500);
chk('kart değişince kalan okumalar iptal',(await p.evaluate(()=>window.__said)).length<=1);
console.log(ok?'OK auto-audio-queue':'FAIL');await b.close();process.exit(ok?0:1)})();
