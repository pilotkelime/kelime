// v998 — L20: kütüphanede "Eklediklerim" sekmesi (LingQ'daki My Imports): yalnız kullanıcının kendi eklediği dersler; kütüphane dersi, kopyası, kelime listesi ve My Mistakes girmez.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const SHOT=process.env.SHOT;
(async()=>{const b=await chromium.launch();for(const[W,H,l]of[[412,891,'en'],[360,640,'de'],[390,820,'ru']]){const p=await(await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const r=await p.evaluate(async l=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={},$=s=>document.querySelector(s);setAppLang(l);D.trFixV=2;D.words={};D.libSort='smart';
  D.courses=[{id:'c1',l,n:'Benim kursum'},{id:'c2',l,n:'Kütüphane kursu'},{id:'c3',l,n:'Karışık'},{id:'c4',l,n:'Kelime Listeleri'}];
  D.texts=[{id:'m1',l,c:'c1',n:'Yapıştırdığım metin',t:'One two three.'},{id:'m2',l,c:'c1',n:'Dosyadan',t:'Four five.',src:'file'},{id:'m4',l,c:'c3',n:'Güncelden',t:'News here.',src:'web',wu:'https://x.y/z'},{id:'m5',l,c:'c3',n:'Bekleyen video',yt:'https://youtu.be/dQw4w9WgXcQ',ytPending:1,t:''},{id:'m6',l,c:'c3',n:'Yapay zekâ',t:'Ai text.',src:'ai'},{id:'m3',l,c:'c3',n:'Kendi videom',yt:'https://youtu.be/dQw4w9WgXcQ',t:'A.\nB.',cues:[{a:0,b:2,t:'A.'},{a:2,b:4,t:'B.'}]},
   {id:'k1',l,c:'c2',n:'Kütüphane dersi',t:'Lib one.',src:'lingq',lqid:11},{id:'k2',l,c:'c3',n:'Kütüphane dersi 2',t:'Lib two.',src:'lingq',lqid:12},{id:'k3',l,c:'c3',n:'Kopya',t:'Lib one.',cp:'k1'},
   {id:'w1',l,c:'c4',n:'Liste',t:'a b',keys:['a','b']},{id:'h1',l,c:'c1',n:'My Mistakes',t:'X.',src:'hatalar'}];DV++;
  tab='lib';libF={show:'c',grp:'lv',lv:[],cat:'',st:'',tag:''};libSet('courses');await w(150);
  const tabs=[...document.querySelectorAll('.lib-kinds>button')].map(b=>b.textContent.trim());o.tabs=tabs.join('|');
  [...document.querySelectorAll('.lib-kinds>button')].find(b=>/Eklediklerim/.test(b.textContent)).click();await w(200);
  o.view=libView;o.rows=[...document.querySelectorAll('#v .lgrid .li b, #v .lgrid b')].map(e=>e.textContent.trim()).filter((x,i,a)=>a.indexOf(x)===i);o.on=$('.lib-kinds>button.on').textContent.trim();o.show=libF.show;o.noScroll=document.documentElement.scrollWidth<=innerWidth;
  const seg=[...document.querySelectorAll('.lib-seg button')];o.segL=seg[2].textContent.replace(/\s+/g,' ').trim();seg[1].click();await w(150);o.crs=[...document.querySelectorAll('#v .lgrid .lib-crow b')].map(e=>e.textContent.trim());o.crsMeta=[...document.querySelectorAll('#v .lgrid .lib-crow .lib-meta')].map(e=>e.textContent.replace(/\s+/g,' ').trim());
  libSet('courses');await w(120);o.back=libF.show;libSet('mine');await w(120);o.again=libF.show;
  // boş durum
  D.texts=D.texts.filter(t=>!/^m/.test(t.id));DV++;libSet('courses');libSet('mine');await w(150);o.empty=$('.lib-empty')?.textContent||'';
  return o},l);
 const J=l+JSON.stringify(r);assert.equal(r.tabs,'Playlist|Tümü|Keşfet|Eklediklerim|Video|Sesli|Okuma',J);assert.equal(r.view,'mine',J);assert.equal(r.on,'Eklediklerim',J);assert.equal(r.show,'l',J);
 assert.deepEqual(r.rows.sort(),['Bekleyen video','Dosyadan','Güncelden','Kendi videom','Yapay zekâ','Yapıştırdığım metin'],J);assert(/Dersler 6/.test(r.segL),J);assert(r.noScroll,J);
 assert.deepEqual(r.crs.sort(),['Benim kursum','Karışık'],J);assert(r.crsMeta.some(x=>/4 eklediğin · 6 ders/.test(x)),J);assert.equal(r.back,'c',J);assert.equal(r.again,'l',J);assert(/kendi eklediğin ders yok/.test(r.empty),J);
 assert.deepEqual(er.filter(e=>!/allow-same-origin/.test(e)),[],J);
 if(SHOT&&l==='en'){await p.reload();}
 await p.context().close()}await b.close();console.log('PASS lib-mine-v998')})().catch(e=>{console.error(e);process.exit(1)});
