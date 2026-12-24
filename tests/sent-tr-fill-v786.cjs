// v786: kelime penceresinde ve çalışma kartında cümle çevirisi, Cümle alanında yoksa anlam listesinden tamamlanır
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const ctx=await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 await ctx.route(/^https?:\/\/(?!localhost)/,r=>r.abort());const p=await ctx.newPage();
 await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted,null,{timeout:60000});
 const r=await p.evaluate(()=>{
  const view=w=>{const e=document.createElement('div');e.innerHTML=pairsHtml(w,w,null,w.w);return [...e.querySelectorAll('.psent')].map(x=>((x.querySelector('.str')||{}).textContent||'').replace(/\s*🇹🇷\s*$/u,'')/* v833: çevirinin sonunda sesli okuma bayrağı var */)};
  // 1) çeviri yalnız anlam listesinde
  const a={w:'übe',l:'de',s:1,lv:1,tr:'çalışırım',en:'practise',ex:'Ich übe 📄 mit englischen Texten.',aiSenses:[{ex:'Ich übe mit englischen Texten.',tr:'İngilizce metinlerle pratik yapıyorum.'}],img:'x.png',imgs:['x.png']};
  // 2) iki anlam, çeviriler anlam listesinde, sözlükte yalnız ilk cümle
  const c={w:'Gruppe',l:'de',s:1,lv:1,tr:'grup / müzik grubu',en:'group / band',ex:'Eine Gruppe steht dort. / Die Gruppe spielt.',aiSenses:[{ex:'Eine Gruppe steht dort.',tr:'Bir grup orada duruyor.'},{ex:'Die Gruppe spielt.',tr:'Grup çalıyor.'}],imgs:['a.png','b.png'],img:'a.png'};
  // 3) çevirisi zaten olan kart değişmez
  const d={w:'Haus',l:'de',s:1,lv:1,tr:'ev',ex:'Das Haus ist groß.',extr:'Ev büyük.'};
  // 4) hiçbir yerde çeviri yoksa uydurulmaz
  const e={w:'Baum',l:'de',s:1,lv:1,tr:'ağaç',ex:'Der Baum ist alt.'};
  const pf=pairField(c)||'';
  return {a:view(a),c:view(c),d:view(d),e:view(e),pf:(pf.match(/🇹🇷/g)||[]).length,src:JSON.stringify(a)}});
 const bad=[];
 if(r.a[0]!=='İngilizce metinlerle pratik yapıyorum.')bad.push('tek anlam: '+JSON.stringify(r.a));
 if(r.c.length!==2||r.c[0]!=='Bir grup orada duruyor.'||r.c[1]!=='Grup çalıyor.')bad.push('iki anlam: '+JSON.stringify(r.c));
 if(r.d[0]!=='Ev büyük.')bad.push('mevcut çeviri: '+JSON.stringify(r.d));
 if(r.e[0]!=='')bad.push('uydurma çeviri: '+JSON.stringify(r.e));
 if(r.pf!==2)bad.push('çalışma kartı çeviri sayısı: '+r.pf);
 await b.close();if(bad.length){console.log('FAIL\n'+bad.join('\n'));process.exit(1)}console.log('PASS sent-tr-fill-v786')})();
