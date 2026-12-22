// v777: yeni (mavi) kelimeler yapay zekâ ayarlıysa arka planda kendiliğinden hazırlanır (pencereye bağlı değil). en/de/ru; yapay zekâ çağrısı taklit edilir.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const out={};const c=aiCfg();c.prov='claude';c.cpass='x';aiSave(c);out.ready=aiReady();
 const mk=(k,w,ex)=>{D.words[k]={w,s:1,lv:1,prep:1,tr:'geçici',ex,addAt:Date.now()-60000}};
 mk('en:envelopes','envelopes','I want to buy paper and envelopes.');mk('de:briefumschläge','briefumschläge','Ich möchte Briefpapier und Briefumschläge kaufen.');mk('ru:конверты','конверты','Я хочу купить бумагу и конверты.');
 D.words['en:fresh']={w:'fresh',s:1,lv:1,prep:1,addAt:Date.now()};// yeni dokunulan: pencere hazırlıyor olabilir, 20 sn beklenir
 D.words['en:oldgap']={w:'oldgap',s:1,lv:1,tr:'eski'};// prep işareti yok: eski birikime dokunulmaz
 let calls=0;const real=aiJson;
 aiJson=async()=>{calls++;return{lemma:'',pos:'Noun',cefr:'A2',freq:2,category:'Günlük',hint:'<b>ipucu</b> metni',senses:[{tr:'zarflar',en:'envelopes',sentence:'Ein <b>Wort</b> ✉️ hier.',sentence_tr:'Burada bir <b>kelime</b> var.'}]}};
 D.autoPrep=false;out.off=[await lxAutoPrep(),calls];D.autoPrep=true;
 out.n=await lxAutoPrep();out.calls=calls;
 out.cards=['en:envelopes','de:briefumschläge','ru:конверты'].map(k=>{const w=D.words[k];return [!!w.note,!w.prep,!!w.hint,!!w.extr,lxCardIssues(k,w,null).filter(lxTextIssue).map(i=>i[1]).filter(t=>/çevirisi|ipucu yok|yıldızı|türü eksik|CEFR|Kategori|Anki kartı yok/i.test(t)).length]});
 out.untouched=[!!D.words['en:fresh'].prep&&!D.words['en:fresh'].note,!D.words['en:oldgap'].note];out.q=lxAutoQueue();
 // hata: kota → durur, hata yazılır, kelime başına en çok 2 deneme
 mk('en:quota1','quota1','A quota1 here.');mk('en:quota2','quota2','A quota2 here.');calls=0;aiJson=async()=>{calls++;throw Error('quota exceeded')};
 out.err=[await lxAutoPrep(),calls,window._aiDown>Date.now(),/quota/.test(window.lxAutoLast.err),D.words['en:quota1'].aptry];
 calls=0;out.down=[await lxAutoPrep(),calls];window._aiDown=0;
 aiJson=async()=>{calls++;throw Error('garip yanıt')};await lxAutoPrep();await lxAutoPrep();await lxAutoPrep();out.tries=[D.words['en:quota1'].aptry,D.words['en:quota2'].aptry,lxAutoQueue().length];
 aiJson=real;go('settings');await new Promise(r=>setTimeout(r,300));out.ui=[!!document.querySelector('#v #lxls-autoPrep'),/Bekleyen/.test((document.getElementById('lxAutoInfo')||{}).textContent||'')];return out});
console.log(JSON.stringify(r));
assert(r.ready);assert.deepStrictEqual(r.off,[0,0],'anahtar kapalıyken çağrı yok');assert.strictEqual(r.n,3);assert.strictEqual(r.calls,3,'yalnız bekleyen üç yeni kelime için çağrı');
for(const c of r.cards)assert.deepStrictEqual(c,[true,true,true,true,0],'kart tam hazırlanır (not, ipucu, çeviri, etiketler) '+JSON.stringify(c));
assert.deepStrictEqual(r.untouched,[true,true],'yeni dokunulan ve eski birikim kelimesine dokunulmaz');
assert.deepStrictEqual(r.err,[0,1,true,true,1],'kota hatasında ilk çağrıda durur ve hata yazılır '+JSON.stringify(r.err));assert.deepStrictEqual(r.down,[0,0],'bekleme süresinde çağrı yok');
assert(r.tries[0]===2&&r.tries[1]===2&&r.tries[2]===0,'kelime başına en çok 2 deneme '+JSON.stringify(r.tries));assert.deepStrictEqual(r.ui,[true,true],'Ayarlar → Yapay zekâ: anahtar ve durum satırı');
assert(!errs.length,errs.join());console.log('OK auto-prep-v777');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
