// v1182 (L45, plan 3. adım): her dersin ve kursun kartında ders anlama oranı: "%40 bilinen · %40 yeni". Sarı (1–4) bilinen sayılmaz; yok sayılan ve yabancı işaretli kelime (K26) hiç sayılmaz. Kütüphane ders kartı, kurs kartı, ana sayfadaki "Çalışmaya devam et" kartı aynı yazıyı taşır; kelime bilinince yazı yenilenir. Bütün dillerde aynı.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch();for(const l of['en','de']){const p=await(await b.newContext({viewport:{width:360,height:800},hasTouch:true,isMobile:true,serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>/allow-same-origin|serviceW/i.test(e.message)||er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const W={en:['apple','tree','house','lamp','chair','window','book'],de:['apfel','baum','haus','lampe','stuhl','fenster','buch']}[l];
const r=await p.evaluate(([l,W])=>{lxLangAdd(l);D.lang=l;D.words={};const st=[2,2,1,3,3];W.slice(0,5).forEach((w,i)=>{D.words[l+':'+w]={w,l,tr:'x',s:st[i],lv:1}});D.words[l+':'+W[4]].fw='fr';
 D.courses=[{id:'c1',l,n:'Kurs bir',lvl:2}];D.texts=[{id:'t1',l,c:'c1',n:'Ders bir',t:W.join(' ')+'. '+W.slice(0,3).join(' ')+'.'}];D.recent=['t1'];delete D.libSort;D.libEdit=false;DV++;save();const s=lessonStats(D.texts[0]),c=courseStats(D.courses[0]);return{s,c}},[l,W]);
assert.deepEqual([r.s.known,r.s.neu,r.s.nwC,r.s.lq,r.s.knC,r.s.u],[40,40,2,1,2,5],'ders: yok sayılan ve yabancı sayılmaz '+JSON.stringify(r.s));
assert.deepEqual([r.c.known,r.c.neu,r.c.knC,r.c.u],[40,40,2,5],'kurs aynı kural');
const want='%40 bilinen · %40 yeni';
// kütüphane: kurs kartı
await p.evaluate(()=>{go('lib');libSet('courses');libShow('c')});const cc=p.locator('.lib-crow[data-cs="c1"]');await cc.scrollIntoViewIfNeeded();await p.waitForFunction(()=>{const e=document.querySelector('.lib-crow[data-cs="c1"]');return e&&!e.hasAttribute('data-cw')});
assert.equal((await cc.locator('.lx-cs-new').textContent()).trim(),want,'kurs kartı');
// kütüphane: ders kartı
await p.evaluate(()=>libShow('l'));const lc=p.locator('.lrow2.lx-lc').first();assert.match(await lc.textContent(),/%40 bilinen · %40 yeni/,'ders kartı');
// kurs ekranındaki ders kartı
await p.evaluate(()=>openC('c1'));assert.match(await p.locator('.lrow2.lx-lc').first().textContent(),/%40 bilinen · %40 yeni/,'kurs ekranı');
// ana sayfa: Çalışmaya devam et
await p.evaluate(()=>go('home'));await p.waitForSelector('.lx-cc');assert.match(await p.locator('.lx-cc').first().textContent(),/%40 bilinen · %40 yeni/,'ana sayfa kartı');
// yazı tek satırda, ekrandan taşmaz, sağdaki bilgiyle çakışmaz
const ov=await p.evaluate(()=>{const e=document.querySelector('.lx-cc .lx-cc-m span');const r=e.getBoundingClientRect();return{h:Math.round(r.height),lh:parseFloat(getComputedStyle(e).lineHeight)||20,sw:document.documentElement.scrollWidth-innerWidth,clip:e.scrollWidth>e.clientWidth+1}});assert.ok(ov.sw<=0&&!ov.clip,'taşma '+JSON.stringify(ov));
await p.evaluate(()=>{go('lib');libSet('courses');libShow('l')});const fit=await p.evaluate(()=>[...document.querySelectorAll('.lx-lc .lx-lc-m')].map(m=>{const a=m.children[0],b=m.children[1];if(!a||!b)return 1;const A=a.getBoundingClientRect(),B=b.getBoundingClientRect();return A.right<=B.left+1&&A.height<30?1:0}));assert.ok(fit.every(Boolean),'satırlar çakışıyor '+fit);
// kelime bilinince yazı yenilenir
await p.evaluate(l=>{D.words[l+':'+(l==='en'?'window':'fenster')]={w:'x',l,tr:'x',s:2};DV++;go('home')},l);await p.waitForSelector('.lx-cc');assert.match(await p.locator('.lx-cc').first().textContent(),/%60 bilinen · %20 yeni/,'yenilendi');
assert.deepEqual(er,[]);await p.close()}
await b.close();console.log('ok')})().catch(e=>{console.error(e);process.exit(1)})
