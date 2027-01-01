// R44: limit dolunca elle yaptır penceresi. Kopyala → sohbet → yapıştır yolu her dilde aynı; otomasyonun sırası ve paketleri bozulmaz.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxElle&&window.lxTxt);
const wait=()=>p.waitForFunction(()=>lxElle.job());
await p.evaluate(()=>{localStorage.setItem('lexora-gclient','x');window.__c=[];window.lxCopyNow=t=>{__c.push(t);return true};window.__u=[];document.addEventListener('click',e=>{const a=e.target.closest('a[target=_blank]');if(a){e.preventDefault();__u.push(a.href)}},true);
 window.__send=[];lxGemOut.send=(a,f)=>__send.push([a,f]);
 D.words={'en:lamp':{w:'lamp',l:'en',s:1,lv:3,tr:'lamba'},'de:haus':{w:'Haus',l:'de',s:1,lv:1,tr:'ev'},'ru:дом':{w:'дом',l:'ru',s:1,lv:1,tr:'ev'},'en:walls':{w:'walls',l:'en',s:1,of:'en:wall',tr:'duvar'},'en:wall':{w:'wall',l:'en',s:1,lv:1,tr:'duvar',en:'barrier'}};
 D.txtOut={sent:{'en:lamp':[Date.now(),'x','77-0']},pk:{'metin-a.json':'77-0'},seen:{},hold:[],gaps:3};DV++;D.lang='en';go('repair')});
assert.equal(await p.locator('#lxElleOpen').count(),1);await p.click('#lxElleOpen');await wait();await p.waitForTimeout(700);
let J=await p.evaluate(()=>lxElle.job());assert.equal(J.n,4);assert.equal(J.keys[3],'en:lamp','sırada bekleyen kart en sonda: '+J.keys);
await p.click('.lx-elle-b >> text=Claude');const T=await p.evaluate(()=>[__c[0],__u[0]]);assert(/YALNIZ tek bir kod bloğu/.test(T[0])&&!/Metni Tamamlananlar/.test(T[0]),'Drive sözü yok');assert.match(T[1],/claude\.ai/);
// isteğin kendisi yapıştırılırsa uyarır
await p.fill('#lxElleTx',T[0]);await p.click('text=Cevabı yerleştir');assert.match(await p.innerText('#lxElleMsg'),/istek/);
// kod bloklu cevap, sonu kesik: tam gelen kartlar alınır
const mk=(k,w,s,e)=>({key:k,rev:J0[k][0],trev:J0[k][1],card:{lemma:w,forms:k==='de:haus'?'das Haus, Häuser':w,pos:'Noun',cefr:'A1',yds:false,freq:3,category:'Ev',hint:'ip <b>ucu</b>',senses:[{tr:k==='en:lamp'?'lamba':'ev',en:e,def:'a thing',sentence:s,sentence_tr:'Güzel <b>şey</b> burada.',image_prompt:'a small scene',from:1}]}});
const J0=await p.evaluate(()=>Object.fromEntries(['en:lamp','de:haus','ru:дом'].map(k=>[k,[lxRevision(D.words[k]),lxTextRev(D.words[k])]])));
const cards=[mk('en:lamp','lamp','She turned on the small <b>lamp</b> 💡 beside her bed.','light'),mk('de:haus','Haus','Das alte <b>Haus</b> 🏠 steht am Ende der Straße.','house · das Gebäude'),mk('ru:дом','дом','Наш новый <b>дом</b> 🏠 стоит у самой реки.','house · здание')];
await p.fill('#lxElleTx','İşte cevap:\n```json\n'+JSON.stringify({format:'lexora-claude-fix-v1',cards})+'\n```');await p.click('text=Cevabı yerleştir');await p.waitForFunction(()=>/kart tamamlandı/.test(document.getElementById('lxElleMsg').textContent)&&lxElle.job());
let R=await p.evaluate(()=>({m:document.getElementById('lxElleMsg').textContent,ex:['en:lamp','de:haus','ru:дом'].map(k=>D.words[k].ex),s:D.txtOut}));assert.match(R.m,/^3 kart/);assert(R.ex.every(Boolean),JSON.stringify(R));assert.deepEqual([R.s.sent,R.s.pk,R.s.done],[{},{},['tx77_0']],'biten paket sıradan düşer');
// yarım cevap
const cut=await p.evaluate(t=>lxElle.read(t,'cards'),JSON.stringify({cards}).slice(0,-40));assert.equal(cut.list.length,2);assert(cut.part);
// biçim
await p.click('.lx-elle-seg >> text=Biçim');await wait();J=await p.evaluate(()=>lxElle.job());assert.equal(J.n,1);await p.fill('#lxElleTx',JSON.stringify({forms:[{key:'en:walls',sig:J.forms[0][1],tr:'duvarlar',en:'barriers',root_miss:[]}]}));await p.click('text=Cevabı yerleştir');await p.waitForFunction(()=>/biçim denetlendi/.test(document.getElementById('lxElleMsg').textContent));assert.equal(await p.evaluate(()=>D.words['en:walls'].tr),'duvarlar');
await p.evaluate(()=>{for(const k in D.words)delete D.words[k].emv;DV++});
// emoji
await p.click('.lx-elle-seg >> text=Emoji');await wait();J=await p.evaluate(()=>lxElle.job());assert(J.n>=3);const ix=J.rows.findIndex(r=>r[0]==='de:haus')+1;await p.fill('#lxElleTx','```\n{"degisen":[['+ix+',["🏡"]]]}\n```');await p.click('text=Cevabı yerleştir');await p.waitForFunction(()=>/emoji değişti/.test(document.getElementById('lxElleMsg').textContent));assert.match(await p.evaluate(()=>D.words['de:haus'].ex),/🏡/);
// resim: her dilde; yatay resim alınmaz, dikey yerleşir
for(const [l,k] of [['en','en:lamp'],['de','de:haus'],['ru','ru:дом']]){await p.evaluate(l=>{lxElle.close();D.lang=l;go('dict');go('repair');lxElle.open()},l);await p.click('.lx-elle-seg >> text=Resim');await wait();
 if(l==='en'&&process.env.SHOT)await p.screenshot({path:process.env.SHOT});
 for(;;){J=await p.evaluate(()=>lxElle.job());assert(J.slot,l+' '+J.info);if(J.slot.k===k)break;await p.click('text=Bu kartı atla');await wait()}assert.match(J.text,/3:4/);
 await p.evaluate(async l=>{const im=(w,h)=>new Promise(r=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=({en:'#a33',de:'#3a3',ru:'#33a'})[l];x.fillRect(0,0,w,h);c.toBlob(r,'image/png')});await lxElle.pic(await im(900,600));window.__m=document.getElementById('lxElleMsg').textContent;await lxElle.pic(await im(1024,1536))},l);
 assert.match(await p.evaluate(()=>__m),/dikey değil/);const o=await p.evaluate(async k=>{const w=D.words[k],b=await getImg(w.img||w.imgs[0]),i=await createImageBitmap(b);return[i.width,i.height,w.flag||0]},k);assert.deepEqual(o,[864,1152,0],l)}
await p.evaluate(()=>lxElle.close());await p.waitForTimeout(1800);assert((await p.evaluate(()=>__send)).length>0,'resim konunca Gemini listesi yenilenir');
// taşma yok, kapanır; konukta yok
await p.evaluate(()=>lxElle.open());await p.waitForTimeout(300);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await p.click('#lxElle .vx');assert.equal(await p.locator('#lxElle').count(),0);
assert.equal(await p.evaluate(()=>{const g=window.lxGuest;window.lxGuest=()=>true;const h=lxElle.html();window.lxGuest=g;return h}),'');
assert.deepEqual(er,[]);console.log('PASS elle-yap-v1229');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
