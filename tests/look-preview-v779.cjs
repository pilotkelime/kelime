// v779: ders ayarları → Görünüm. Örnek dersin dilinde (en/de/ru); kelime listesi yazısı okuma yazısını geçemez (kayıtlı 30, metin 21 → 21);
// altta "Görünümü varsayılana döndür" var ve çalışır; örnek kutusu kendi içeriğini kesmez.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});p.on('console',m=>{if(m.type()==='error'&&/ReferenceError|TypeError/.test(m.text()))errs.push(m.text().slice(0,200))});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),out={};window.confirm=()=>true;
 for(const l of ['en','de','ru']){D.lang=l;D.readerPrefs={size:21,listSize:30,weight:'bold',font:'book'};applyReaderPrefs();
  D.texts.push({id:'pv'+l,l,n:'Ders',t:'Bir cümle burada. '.repeat(60)});openL(D.texts.length-1);await W(400);window.readerPrefTab='theme';readerPrefsMenu();await W(400);
  const c=document.querySelector('#sh2 .reader-content'),pv=c.querySelector('.rp-preview'),s=pv.querySelector('.rp-pv-s'),bw=pv.querySelector('.rp-pv-l b'),last=pv.lastElementChild.getBoundingClientRect(),box=pv.getBoundingClientRect();
  const o={pvLang:pv.dataset.l,sample:s.textContent,word:bw.textContent,sent:parseFloat(getComputedStyle(s).fontSize),list:parseFloat(getComputedStyle(bw).fontSize),bodyVar:document.body.style.getPropertyValue('--list-size'),
   inside:last.bottom<=box.bottom+1,label:[...c.querySelectorAll('summary,small')].map(e=>e.textContent).find(t=>/KELİME LİSTESİ BOYUTU/.test(t))||'',slider:+document.getElementById('rplr').max};
  const rb=c.querySelector('.rp-reset-all');o.reset=!!rb&&rb.textContent;c.scrollTop=c.scrollHeight;await W(150);const q=rb.getBoundingClientRect(),cb=c.getBoundingClientRect();o.resetVisible=q.top>=cb.top&&q.bottom<=cb.bottom+1&&q.width>250&&q.height>=44;
  rb.click();await W(400);o.after=[readerPrefs().size,D.readerPrefs.listSize===undefined,document.body.style.getPropertyValue('--list-size')];document.getElementById('sh2')&&document.getElementById('sh2').remove();go('home');await W(100);out[l]=o}
 return out});
const want={en:['The soothing','soothing'],de:['Die beruhigende','beruhigend'],ru:['Успокаивающая','успокаивающий']};
for(const l of ['en','de','ru']){const x=r[l];console.log(l,JSON.stringify(x));
 assert.strictEqual(x.pvLang,l);assert(x.sample.startsWith(want[l][0])&&x.word===want[l][1],l+': örnek dersin dilinde');
 assert.strictEqual(x.sent,21);assert(x.list<=x.sent,l+': liste yazısı metni geçmez ('+x.list+')');assert.strictEqual(x.bodyVar,'21px');assert(/21px/.test(x.label)&&x.slider===21,l+': etiket ve kaydırıcı gerçek değeri gösterir '+x.label);
 assert(x.inside,l+': örnek kutusu içeriğini kesmiyor');assert(/Görünümü varsayılana döndür/.test(x.reset));assert(x.resetVisible,l+': sıfırlama düğmesi altta, tam genişlikte');
 assert.deepStrictEqual(x.after,[17,true,''],l+': sıfırlayınca standart ayarlar')}
assert(!errs.length,errs.join());console.log('OK look-preview-v779');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
