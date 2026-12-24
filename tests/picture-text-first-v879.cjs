// v879: ÖNCE METİN, SONRA RESİM: metni bitmemiş kart resim paketine girmez (en/de/ru aynı), metni tamamlanınca girer; kırmızı bayraklı eksik kart metin sırasında öne geçer.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await(await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(e.message)});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxGemOut);
const r=await p.evaluate(async()=>{const o={};
 const add=(l,w,x={},extr='Burada '+w+' var.')=>{const k=l+':'+w,ex=l+' cumle '+w+' burada.',f=n=>({Kelime:w,Resim:'','Cümle':l+' cumle <b>'+w+'</b> 🙂 burada.'+(extr?' <span onclick="1">🇹🇷</span><span style="display:none">Burada <b>'+w+'</b> var.</span>':''),'Türkçe':'anlam'+w,'İngilizce':'word','Etiketler':'⭐⭐ Verb · A1 · Genel<div class="hint">💡 Hafıza ipucu <b>'+w+'</b> ipucu</div>'})[n]||'';
  D.words[k]={l,s:1,lv:2,deck:'D',addAt:Date.now(),w,tr:'anlam'+w,en:'word',ex,extr,hint:'<b>'+w+'</b> ipucu',pos:'Verb',cefr:'A1',tags:'Siklik::2 Kategori::Genel Seviye::A1',mau:1,aiSenses:[{ex,tr:extr}],...x};D.words[k].note={mid:'builtin',f:BUILTIN.flds.map(f)};return k};
 D.words={};for(const l of['en','de','ru']){add(l,l+'tam');add(l,l+'ceviri',{},'');add(l,l+'sari',{flag:2});add(l,l+'denetim',{mau:0});add(l,l+'kirmizi',{flag:1},'')}
 DV++;const G=await lxTextGaps();o.gaps=[...G].map(([k,v])=>k+': '+v.join('|'));
 const go_=async l=>(await lxSlotReady(lxSlotList(l).list)).list.map(x=>x[0].split(':')[1].split('@')[0].slice(2)).sort();
 for(const l of['en','de','ru'])o[l]=await go_(l);
 // üç kez denenmiş ama tamamlanamamış kart sonsuza dek beklemez; sarı bayraklı kart bekler
 D.txtOut={...(D.txtOut||{}),tries:{'en:enceviri':[3,lxTextRev(D.words['en:enceviri'])],'en:ensari':[3,lxTextRev(D.words['en:ensari'])]}};o.tried=await go_('en');D.txtOut.tries={};
 // metin tamamlanınca kart sıraya girer
 add('de','deceviri');DV++;o.done=await go_('de');return o});
console.log(JSON.stringify(r));
for(const l of['en','de','ru'])assert.deepEqual(r[l],['denetim','tam'],l);
assert.deepEqual(r.tried,['ceviri','denetim','tam']);assert.deepEqual(r.done,['ceviri','denetim','tam']);assert.deepEqual(er,[]);
console.log('PASS picture-text-first-v879');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
