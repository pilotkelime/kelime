// v819: internet koparsa ya da eşitleme sürüyorsa düzeltme dosyası "bakıldı" sayılmaz, kendiliğinden yeniden alınır
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));let drop=0,media=0,BODY='';
await p.route(/^https?:\/\/(?!localhost)/,r=>{const u=new URL(r.request().url());if(!/drive\/v3/.test(u.pathname))return r.abort();if(r.request().method()!=='GET')return r.fulfill({json:{id:'INN'}});if(u.searchParams.get('alt')){media++;if(drop>0){drop--;return r.abort()}return r.fulfill({body:BODY})}
 const Q=u.searchParams.get('q')||'';return r.fulfill({json:/'INN' in parents/.test(Q)?{files:[{id:'d1',name:'duzeltme-1.json',size:'9',md5Checksum:'a',mimeType:'application/json'}]}:{files:[]}})});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const C=[['homemaker','ev kadını','a person who manages the home and family','My aunt is a homemaker 🏠 who cooks.'],['adored','hayran kaldı, çok sevdi','loved and admired very much','The girl adored 🥰 her grandfather.']];
BODY=JSON.stringify({format:'lexora-claude-fix-v1',cards:C.map(([w,tr,en,ex])=>({key:'en:'+w,rev:0,trev:0,base:{tr,en,ex},card:{lemma:w,forms:w,pos:'Noun',cefr:'B1',yds:false,freq:2,category:'Günlük',hint:'<b>x</b> ipucu',senses:[{tr,en:'yeni, eş anlam',def:en,sentence:ex.replace(w,'<b>'+w+'</b>'),sentence_tr:'<b>Bu</b> cümle.',image_prompt:'a scene',from:1}]}}))});
const reset=()=>p.evaluate(C=>{window.__lxTakeMs=300;for(const[k,t]of[['lexora-gemouttok','F'],['lexora-gemtok','RO']])localStorage.setItem(k,JSON.stringify({tok:t,exp:Date.now()+36e5}));localStorage.setItem('lexora-gclient','x');localStorage.setItem('lexora-gemdrive-on','1');D.lang='en';D.words={};for(const[w,tr,en,ex]of C)D.words['en:'+w]={w,l:'en',s:1,lv:1,tr,en,ex};D.txtOut={sent:{},seen:{d1:'eski',nd1:'eski'},hold:[],log:'',inn:'INN'};DV++;go('bak')},C);
const en=()=>p.evaluate(()=>['homemaker','adored'].map(w=>D.words['en:'+w].en)),info=()=>p.evaluate(()=>document.getElementById('lxTxtInfo').textContent),ok=['yeni, eş anlam','yeni, eş anlam'];
// 1) bağlantı 6 kez kopar: önce kısa denemeler, sonra kendiliğinden yeniden bakış
await reset();drop=6;await p.evaluate(()=>{window.__r=lxTxt.now()});await p.waitForFunction(()=>D.txtOut.wait,null,{timeout:15000});assert.match(await info(),/İnternet kesildi/);assert.deepEqual(await p.evaluate(()=>D.txtOut.seen.md1),undefined);
await p.waitForFunction(()=>D.words['en:adored'].en==='yeni, eş anlam',null,{timeout:25000});assert.deepEqual(await en(),ok);assert(!/İnternet/.test(await info()),await info());
// 2) eşitleme sürüyor: söyler, bitince alır
await reset();await p.evaluate(()=>{window.__g=lxRepairGuard;window.lxRepairGuard=async()=>{throw Error('Önce eşitlemenin bitmesini bekle.')};return lxTxt.now()});assert.match(await info(),/Eşitleme sürüyor/);assert.notDeepEqual(await en(),ok);await p.evaluate(()=>{window.lxRepairGuard=window.__g});await p.waitForFunction(()=>D.words['en:adored'].en==='yeni, eş anlam',null,{timeout:15000});assert.match(await info(),/2 kart tamamlandı/);
// 3) bir daha basınca yeniden uygulanmaz, söyler
const m=media;await p.evaluate(()=>{document.querySelectorAll('.toast').forEach(t=>t.remove());return lxTxt.now()});assert.equal(media,m);
assert.deepEqual(er,[]);console.log('PASS take-retry-v819');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
