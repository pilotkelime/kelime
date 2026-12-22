// v790: eski verisiyle açık kalmış ikinci pencere, başka pencerede yapılan değişikliğin üzerine yazamaz; güncel veriyle yeniden açılır
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const ctx=await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 await ctx.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 const open=async()=>{const p=await ctx.newPage();await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted,null,{timeout:60000});await p.waitForTimeout(3500);return p};
 const bad=[];
 const A=await open();
 await A.evaluate(async()=>{D.words['de:impfung']={w:'impfung',l:'de',s:1,lv:1,tr:'aşı',ex:'Der Arzt gibt Bonbons.'};save();await flush()});
 const B=await open();// B: eski hâli belleğe aldı
 if(!await B.evaluate(()=>!!D.words['de:impfung']&&!D.words['de:impfung'].extr))bad.push('B başlangıç verisi beklenen gibi değil');
 // A: düzeltme dosyası yolu (restoreKv) ile kartı düzeltir
 await A.evaluate(async()=>{D.words['de:impfung'].extr='Doktor şeker veriyor.';D.words['de:impfung'].hint='impfen';await restoreKv(s=>s.put({...D},'D'))});
 // B: başka bir şeyi değiştirip kaydetmeye çalışır (eski kartı geri yazardı)
 const br=await B.evaluate(async()=>{D.words['de:haus']={w:'haus',l:'de',s:1,lv:1,tr:'ev'};save();await flush();return {stale:!!window._lxStale}});
 if(!br.stale)bad.push('B eskidiğini fark etmedi');
 await B.waitForTimeout(600);
 const disk=await A.evaluate(async()=>{const d=await dataGet();return {extr:d.words['de:impfung'].extr,haus:!!d.words['de:haus']}});
 if(disk.extr!=='Doktor şeker veriyor.')bad.push('düzeltme ezildi: '+JSON.stringify(disk));
 // B kendiliğinden yeniden açılır ve güncel veriyi görür
 await B.waitForFunction(()=>window.booted&&!window._lxStale&&D.words['de:impfung']&&D.words['de:impfung'].extr==='Doktor şeker veriyor.',null,{timeout:30000}).catch(()=>bad.push('B güncel veriyle yeniden açılmadı'));
 // B artık yazabilir, A eskir ve o da kendini yeniler; düzeltme yerinde kalır
 await B.evaluate(async()=>{D.words['de:haus']={w:'haus',l:'de',s:1,lv:1,tr:'ev'};save();await flush()});
 const d2=await B.evaluate(async()=>{const d=await dataGet();return {extr:d.words['de:impfung'].extr,haus:!!d.words['de:haus']}});
 if(d2.extr!=='Doktor şeker veriyor.'||!d2.haus)bad.push('B yeniden açıldıktan sonra kayıt: '+JSON.stringify(d2));
 // tek pencere: art arda kayıtlar sorunsuz
 const C=await (async()=>{await A.close();await B.close();return open()})();
 const one=await C.evaluate(async()=>{for(let i=0;i<5;i++){D.words['de:t'+i]={w:'t'+i,l:'de',s:1,lv:1,tr:'x'};save();await flush()}const d=await dataGet();return {n:[0,1,2,3,4].filter(i=>d.words['de:t'+i]).length,stale:!!window._lxStale}});
 if(one.n!==5||one.stale)bad.push('tek pencere kaydı: '+JSON.stringify(one));
 await b.close();if(bad.length){console.log('FAIL\n'+bad.join('\n'));process.exit(1)}console.log('PASS stale-window-v790')})();
